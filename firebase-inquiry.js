import { initializeApp, getApps, getApp } from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js';
import {
  getFirestore,
  collection,
  doc,
  getDocFromServer,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  limit,
  serverTimestamp,
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js';

const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
};

const OWNER_EMAIL = 'astrasenshi@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let cachedRuntime = null;
let initPromise = null;

function cleanBounded(val, maxLen) {
  return String(val || '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function buildPayloadStrict(raw) {
  if (typeof window !== 'undefined' && window.ByaparsutraInboxLogic) {
    return window.ByaparsutraInboxLogic.buildInquiryPayload(raw);
  }
  const input = raw && typeof raw === 'object' ? raw : {};
  const srcRaw = cleanBounded(input.source || 'contact', 20).toLowerCase();
  const source = ['contact', 'pricing', 'support'].includes(srcRaw) ? srcRaw : 'contact';
  const name = cleanBounded(input.name, 100);
  const email = cleanBounded(input.email, 160).toLowerCase();
  const message = cleanBounded(input.message ?? input.description, 2500);
  if (name.length < 2 || !EMAIL_REGEX.test(email) || message.length < 8) {
    throw new Error('Invalid inquiry payload.');
  }
  return {
    source,
    name,
    business: cleanBounded(input.business, 120),
    email,
    phone: cleanBounded(input.phone, 40),
    subject: cleanBounded(input.subject, 160),
    plan: cleanBounded(input.plan, 30),
    cycle: cleanBounded(input.cycle, 20),
    category: cleanBounded(input.category, 60),
    message,
    status: 'new',
  };
}

function isAuthorizedOwner(user) {
  if (typeof window !== 'undefined' && window.ByaparsutraInboxLogic) {
    return window.ByaparsutraInboxLogic.isAuthorizedOwnerUser(user);
  }
  return Boolean(
    user &&
      user.emailVerified === true &&
      String(user.email || '').trim().toLowerCase() === OWNER_EMAIL
  );
}

function handleFirestoreError(error, operationType, path, authInstance) {
  const user = authInstance ? authInstance.currentUser : null;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: user?.uid || null,
      email: user?.email || null,
      emailVerified: user?.emailVerified ?? null,
      isAnonymous: user?.isAnonymous ?? null,
      tenantId: user?.tenantId || null,
      providerInfo:
        user?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection(db) {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

async function ensureFirebase() {
  if (cachedRuntime) return cachedRuntime;
  if (!initPromise) {
    initPromise = (async () => {
      const response = await fetch('./firebase-applet-config.json', { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`Failed to load Firebase config (${response.status})`);
      }
      const cfg = await response.json();
      const app = getApps().length ? getApp() : initializeApp(cfg);
      const auth = getAuth(app);
      const db = getFirestore(app, cfg.firestoreDatabaseId);
      const googleProvider = new GoogleAuthProvider();
      googleProvider.setCustomParameters({ prompt: 'select_account' });
      testConnection(db);
      cachedRuntime = { app, auth, db, googleProvider };
      return cachedRuntime;
    })();
  }
  return initPromise;
}

async function submitPublicInquiry(rawData) {
  const { auth, db } = await ensureFirebase();
  const clean = buildPayloadStrict(rawData);
  const path = 'inquiries';
  try {
    const docRef = await addDoc(collection(db, path), {
      ...clean,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { ok: true, id: docRef.id };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path, auth);
  }
}

async function signInOwner() {
  const { auth, googleProvider } = await ensureFirebase();
  const cred = await signInWithPopup(auth, googleProvider);
  return cred.user;
}

async function signOutOwner() {
  const { auth } = await ensureFirebase();
  await signOut(auth);
}

async function onOwnerAuthChange(callback) {
  const { auth } = await ensureFirebase();
  return onAuthStateChanged(auth, (user) => {
    callback(user, isAuthorizedOwner(user));
  });
}

async function loadOwnerInquiries() {
  const { auth, db } = await ensureFirebase();
  if (!isAuthorizedOwner(auth.currentUser)) {
    throw new Error('Unauthorized: owner login required.');
  }
  const path = 'inquiries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() || {};
      return {
        id: d.id,
        ...data,
        createdAtMs: data.createdAt?.toMillis ? data.createdAt.toMillis() : null,
        updatedAtMs: data.updatedAt?.toMillis ? data.updatedAt.toMillis() : null,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path, auth);
  }
}

async function updateInquiryStatus(id, nextStatus) {
  const { auth, db } = await ensureFirebase();
  if (!isAuthorizedOwner(auth.currentUser)) {
    throw new Error('Unauthorized: owner login required.');
  }
  const cleanStatus = ['new', 'reviewed', 'resolved'].includes(nextStatus) ? nextStatus : 'reviewed';
  const path = `inquiries/${id}`;
  try {
    await updateDoc(doc(db, 'inquiries', id), {
      status: cleanStatus,
      updatedAt: serverTimestamp(),
    });
    return { ok: true, status: cleanStatus };
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path, auth);
  }
}

async function deleteInquiry(id) {
  const { auth, db } = await ensureFirebase();
  if (!isAuthorizedOwner(auth.currentUser)) {
    throw new Error('Unauthorized: owner login required.');
  }
  const path = `inquiries/${id}`;
  try {
    await deleteDoc(doc(db, 'inquiries', id));
    return { ok: true };
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path, auth);
  }
}

if (typeof window !== 'undefined') {
  window.ByaparsutraInbox = {
    OWNER_EMAIL,
    ensureFirebase,
    submitPublicInquiry,
    signInOwner,
    signOutOwner,
    onOwnerAuthChange,
    loadOwnerInquiries,
    updateInquiryStatus,
    deleteInquiry,
    isAuthorizedOwner,
  };
  ensureFirebase().catch((err) => {
    console.error('Firebase bootstrap warning:', err);
  });
}
