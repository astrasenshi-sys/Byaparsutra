import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const logic = require('../inbox-logic.js');
const inboxUi = require('../inbox.js');

test('buildInquiryPayload validates required fields, normalizes source, and binds every rule field', () => {
  assert.throws(() => {
    logic.buildInquiryPayload({ name: 'A', email: 'bad', message: 'short' });
  });

  const payload = logic.buildInquiryPayload({
    source: 'PRICING',
    name: '  Sita Adhikari ',
    business: 'Sagarmatha Store',
    email: ' Sita@Example.COM ',
    phone: '+977 9800000000',
    plan: 'business',
    cycle: 'yearly',
    message: 'Need barcode POS and udhaar tracking for 2 shops.',
  });

  assert.equal(payload.source, 'pricing');
  assert.equal(payload.name, 'Sita Adhikari');
  assert.equal(payload.email, 'sita@example.com');
  assert.equal(payload.status, 'new');
  assert.equal(payload.subject, '');
  assert.equal(payload.category, '');
  assert.deepEqual(Object.keys(payload).sort(), [
    'business',
    'category',
    'cycle',
    'email',
    'message',
    'name',
    'phone',
    'plan',
    'source',
    'status',
    'subject',
  ]);
});

test('isAuthorizedOwnerUser grants access ONLY to verified astrasenshi@gmail.com account', () => {
  assert.equal(logic.isAuthorizedOwnerUser(null), false);
  assert.equal(
    logic.isAuthorizedOwnerUser({ email: 'astrasenshi@gmail.com', emailVerified: false }),
    false
  );
  assert.equal(
    logic.isAuthorizedOwnerUser({ email: 'other@gmail.com', emailVerified: true }),
    false
  );
  assert.equal(
    logic.isAuthorizedOwnerUser({ email: 'astrasenshi@gmail.com', emailVerified: true }),
    true
  );
  assert.equal(
    logic.isAuthorizedOwnerUser({ email: '  AstraSenshi@Gmail.com ', emailVerified: true }),
    true
  );
});

test('filterInquiries and summarizeInquiries handle sources, statuses, and search queries accurately', () => {
  const sample = [
    { id: '1', source: 'contact', status: 'new', name: 'Ramesh', business: 'Himal Store', email: 'r@example.com', message: 'Demo request' },
    { id: '2', source: 'pricing', status: 'reviewed', name: 'Sita', business: 'Bheri Traders', email: 's@example.com', message: 'Business plan' },
    { id: '3', source: 'support', status: 'resolved', name: 'Hari', business: '', email: 'h@example.com', subject: 'Printer', message: 'Fixed 80mm' },
  ];

  assert.deepEqual(logic.summarizeInquiries(sample), {
    total: 3,
    fresh: 1,
    reviewed: 1,
    resolved: 1,
  });

  assert.equal(logic.filterInquiries(sample, { source: 'pricing' }).length, 1);
  assert.equal(logic.filterInquiries(sample, { status: 'resolved' }).length, 1);
  assert.equal(logic.filterInquiries(sample, { query: 'bheri' }).length, 1);
  assert.equal(logic.filterInquiries(sample, { source: 'contact', query: 'printer' }).length, 0);
});

test('Owner Inbox page is strictly non-indexable and EN/NE translations match all inbox.html keys', () => {
  const html = fs.readFileSync(path.resolve(process.cwd(), 'inbox.html'), 'utf8');
  assert.ok(html.includes('<meta name="robots" content="noindex, nofollow, noarchive" />'));
  assert.equal(html.includes('rel="canonical"'), false);

  const robots = fs.readFileSync(path.resolve(process.cwd(), 'robots.txt'), 'utf8');
  assert.ok(robots.includes('Disallow: /inbox'));
  assert.ok(robots.includes('Disallow: /inbox.html'));

  const sitemap = fs.readFileSync(path.resolve(process.cwd(), 'sitemap.xml'), 'utf8');
  assert.equal(sitemap.includes('/inbox'), false);

  const enKeys = Object.keys(inboxUi.INBOX_TRANSLATIONS.en).sort();
  const neKeys = Object.keys(inboxUi.INBOX_TRANSLATIONS.ne).sort();
  assert.deepEqual(enKeys, neKeys);

  const refs = [
    ...html.matchAll(/data-i18n(?:-placeholder)?="([^"]+)"/g),
  ].map((m) => m[1]);
  assert.ok(refs.length > 20);
  for (const key of new Set(refs)) {
    assert.ok(
      Object.prototype.hasOwnProperty.call(inboxUi.INBOX_TRANSLATIONS.en, key),
      `Missing EN key in inbox.js: ${key}`
    );
    assert.ok(
      Object.prototype.hasOwnProperty.call(inboxUi.INBOX_TRANSLATIONS.ne, key),
      `Missing NE key in inbox.js: ${key}`
    );
  }
});
