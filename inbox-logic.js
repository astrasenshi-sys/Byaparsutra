/**
 * BYAPARSUTRA — Pure Inquiry Payload & Owner Authorization Helpers
 * Shared across browser forms, Owner Inbox UI, and Node unit tests.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.ByaparsutraInboxLogic = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : window, function () {
  const OWNER_EMAIL = "astrasenshi@gmail.com";
  const INQUIRY_SOURCES = ["contact", "pricing", "support"];
  const INQUIRY_STATUSES = ["new", "reviewed", "resolved"];
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function cleanBoundedString(value, maxLength) {
    return String(value || "")
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, " ")
      .trim()
      .slice(0, maxLength);
  }

  /**
   * Builds a strictly validated, bounded inquiry document matching firebase-blueprint.json
   * and firestore.rules (without timestamps, which Firestore serverTimestamp() injects).
   */
  function buildInquiryPayload(raw) {
    const input = raw && typeof raw === "object" ? raw : {};
    const sourceRaw = cleanBoundedString(input.source || "contact", 20).toLowerCase();
    const source = INQUIRY_SOURCES.includes(sourceRaw) ? sourceRaw : "contact";

    const name = cleanBoundedString(input.name, 100);
    const business = cleanBoundedString(input.business, 120);
    const email = cleanBoundedString(input.email, 160).toLowerCase();
    const phone = cleanBoundedString(input.phone, 40);
    const subject = cleanBoundedString(input.subject, 160);
    const plan = cleanBoundedString(input.plan, 30);
    const cycle = cleanBoundedString(input.cycle, 20);
    const category = cleanBoundedString(input.category, 60);
    const message = cleanBoundedString(input.message ?? input.description, 2500);

    if (name.length < 2) {
      throw new Error("Invalid inquiry: name must be at least 2 characters.");
    }
    if (!EMAIL_REGEX.test(email) || email.length < 5) {
      throw new Error("Invalid inquiry: valid email is required.");
    }
    if (message.length < 8) {
      throw new Error("Invalid inquiry: message must be at least 8 characters.");
    }

    return {
      source,
      name,
      business,
      email,
      phone,
      subject,
      plan,
      cycle,
      category,
      message,
      status: "new",
    };
  }

  function isAuthorizedOwnerUser(user) {
    if (!user || user.emailVerified !== true) return false;
    const email = String(user.email || "").trim().toLowerCase();
    return email === OWNER_EMAIL;
  }

  function normalizeInquiryStatus(status) {
    const clean = String(status || "").trim().toLowerCase();
    return INQUIRY_STATUSES.includes(clean) ? clean : "new";
  }

  function filterInquiries(items, { source = "all", status = "all", query = "" } = {}) {
    const list = Array.isArray(items) ? items : [];
    const q = String(query || "").trim().toLowerCase();

    return list.filter((item) => {
      if (source !== "all" && item.source !== source) return false;
      if (status !== "all" && item.status !== status) return false;
      if (!q) return true;
      const haystack = [
        item.name,
        item.business,
        item.email,
        item.phone,
        item.subject,
        item.plan,
        item.category,
        item.message,
      ]
        .map((v) => String(v || "").toLowerCase())
        .join(" ");
      return haystack.includes(q);
    });
  }

  function summarizeInquiries(items) {
    const list = Array.isArray(items) ? items : [];
    const summary = { total: list.length, fresh: 0, reviewed: 0, resolved: 0 };
    for (const item of list) {
      if (item.status === "reviewed") summary.reviewed += 1;
      else if (item.status === "resolved") summary.resolved += 1;
      else summary.fresh += 1;
    }
    return summary;
  }

  return {
    OWNER_EMAIL,
    INQUIRY_SOURCES,
    INQUIRY_STATUSES,
    cleanBoundedString,
    buildInquiryPayload,
    isAuthorizedOwnerUser,
    normalizeInquiryStatus,
    filterInquiries,
    summarizeInquiries,
  };
});
