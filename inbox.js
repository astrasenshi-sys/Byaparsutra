/**
 * BYAPARSUTRA — Owner Inbox UI Controller (EN / NE + Light / Dark)
 */

(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (root && typeof document !== "undefined") {
    root.ByaparsutraInboxUI = api;
    api.initBrowser();
  }
})(typeof globalThis !== "undefined" ? globalThis : window, function () {
  const INBOX_TRANSLATIONS = {
    en: {
      skip_link: "Skip to main content",
      brand_ne_name: "व्यापारसूत्र",
      nav_home: "Home",
      nav_pricing: "Pricing",
      nav_support: "Support",
      nav_inbox: "Owner Inbox",
      nav_login: "Login",
      lang_toggle_btn: "नेपाली",
      lang_toggle_aria: "Switch language to Nepali",
      mobile_lang_btn: "Switch to नेपाली",

      loading_title: "Checking Owner Session...",
      loading_desc: "Verifying encrypted inbox lock status.",

      locked_kicker: "Private Owner Portal",
      locked_title: "BYAPARSUTRA Owner Inbox (Locked)",
      locked_desc:
        "All customer inquiries from the homepage Contact form, Pricing Sales form, and Support Ticket form arrive here automatically. Only the verified owner account can unlock and read them.",
      locked_owner_lbl: "Authorized Owner:",
      btn_unlock_google: "Unlock with Google",
      btn_unlocking: "Opening Google Sign-In...",
      locked_note:
        "No customer messages are downloaded or exposed before owner verification succeeds.",

      denied_kicker: "Access Restricted",
      denied_title: "Unauthorized Google Account",
      denied_desc:
        "Only the verified owner account (astrasenshi@gmail.com) is permitted to unlock and read BYAPARSUTRA customer messages.",
      denied_signed_in_lbl: "Signed in as:",
      btn_signout_switch: "Sign Out & Switch Account",

      unlocked_kicker: "Owner Verified",
      unlocked_title: "Customer Inquiry Inbox",
      unlocked_signed_as: "Unlocked as",
      btn_refresh: "Refresh",
      btn_refreshing: "Refreshing...",
      btn_lock_signout: "Lock & Sign Out",

      kpi_total: "Total Inquiries",
      kpi_new: "New",
      kpi_reviewed: "Reviewed",
      kpi_resolved: "Resolved",

      src_all: "All",
      src_contact: "Contact",
      src_pricing: "Pricing Sales",
      src_support: "Support Tickets",

      st_all: "All Statuses",
      st_new: "New",
      st_reviewed: "Reviewed",
      st_resolved: "Resolved",
      search_ph: "Search name, business, email, or message...",

      empty_title: "No matching inquiries",
      empty_desc:
        "Customer messages submitted from Contact, Pricing, or Support forms will appear here automatically.",

      btn_mark_reviewed: "Mark Reviewed",
      btn_mark_resolved: "Mark Resolved",
      btn_reopen: "Reopen",
      btn_delete: "Delete",
      btn_confirm_delete: "Confirm Delete?",
      btn_reply_email: "Reply via Email",

      err_signin: "Google Sign-In did not complete. Please allow popups and try again.",
      err_load: "Could not load inquiries right now. Please click Refresh.",
      err_action: "Could not update inquiry status. Please try again.",
      just_now: "Just now",
      plan_lbl: "Plan",
      cycle_lbl: "Cycle",
      subject_lbl: "Subject",
      category_lbl: "Category",

      footer_rights: "All rights reserved.",
      footer_tagline: "व्यापार व्यवस्थापन प्रणाली",
    },
    ne: {
      skip_link: "मुख्य सामग्रीमा जानुहोस्",
      brand_ne_name: "व्यापारसूत्र",
      nav_home: "गृहपृष्ठ",
      nav_pricing: "मूल्य योजना",
      nav_support: "सहयोग",
      nav_inbox: "मालिक इनबक्स",
      nav_login: "लगइन",
      lang_toggle_btn: "English",
      lang_toggle_aria: "Switch language to English",
      mobile_lang_btn: "Switch to English",

      loading_title: "मालिक सत्र जाँच गरिँदै छ...",
      loading_desc: "इनबक्स लक स्थिति प्रमाणित गरिँदै छ।",

      locked_kicker: "निजी मालिक पोर्टल",
      locked_title: "BYAPARSUTRA मालिक इनबक्स (लक गरिएको)",
      locked_desc:
        "गृहपृष्ठको सम्पर्क फारम, मूल्य पृष्ठको सेल्स फारम र सपोर्ट टिकट फारमबाट आएका सबै ग्राहक सन्देशहरू यहाँ सिधै जम्मा हुन्छन्। केवल प्रमाणित मालिक खाताले मात्र अनलक गरेर पढ्न सक्छ।",
      locked_owner_lbl: "अधिकृत मालिक:",
      btn_unlock_google: "Google बाट अनलक गर्नुहोस्",
      btn_unlocking: "Google लगइन खुल्दै छ...",
      locked_note:
        "मालिक प्रमाणित नभएसम्म कुनै पनि ग्राहकको सन्देश डाउनलोड वा देखाइँदैन।",

      denied_kicker: "पहुँच निषेधित",
      denied_title: "अधिकृत नभएको Google खाता",
      denied_desc:
        "केवल प्रमाणित मालिक खाता (astrasenshi@gmail.com) लाई मात्र BYAPARSUTRA का ग्राहक सन्देशहरू खोल्ने र पढ्ने अनुमति छ।",
      denied_signed_in_lbl: "लगइन खाता:",
      btn_signout_switch: "साइन आउट गरी अर्को खाता छान्नुहोस्",

      unlocked_kicker: "मालिक प्रमाणित",
      unlocked_title: "ग्राहक सन्देश इनबक्स",
      unlocked_signed_as: "अनलक गरिएको खाता:",
      btn_refresh: "ताजा पार्नुहोस्",
      btn_refreshing: "लोड हुँदै छ...",
      btn_lock_signout: "लक र साइन आउट",

      kpi_total: "कुल सन्देश",
      kpi_new: "नयाँ",
      kpi_reviewed: "हेरिएको",
      kpi_resolved: "समाधान भएको",

      src_all: "सबै",
      src_contact: "सम्पर्क",
      src_pricing: "सेल्स (Pricing)",
      src_support: "सपोर्ट टिकट",

      st_all: "सबै अवस्था",
      st_new: "नयाँ",
      st_reviewed: "हेरिएको",
      st_resolved: "समाधान भएको",
      search_ph: "नाम, पसल, इमेल वा सन्देश खोज्नुहोस्...",

      empty_title: "कुनै मिल्दो सन्देश भेटिएन",
      empty_desc:
        "सम्पर्क, मूल्य वा सपोर्ट फारमबाट ग्राहकले पठाएका सन्देशहरू यहाँ स्वतः देखिनेछन्।",

      btn_mark_reviewed: "हेरिएको भनी चिनो लगाउनुहोस्",
      btn_mark_resolved: "समाधान भएको चिनो लगाउनुहोस्",
      btn_reopen: "पुनः नयाँ बनाउनुहोस्",
      btn_delete: "हटाउनुहोस्",
      btn_confirm_delete: "पक्का हटाउने?",
      btn_reply_email: "इमेलबाट जवाफ दिनुहोस्",

      err_signin: "Google लगइन पूरा हुन सकेन। कृपया पप-अप अनुमति दिएर पुनः प्रयास गर्नुहोस्।",
      err_load: "अहिले सन्देशहरू लोड गर्न सकिएन। कृपया ताजा पार्नुहोस्।",
      err_action: "सन्देश स्थिति अद्यावधिक गर्न सकिएन। कृपया पुनः प्रयास गर्नुहोस्।",
      just_now: "भर्खरै",
      plan_lbl: "योजना",
      cycle_lbl: "चक्र",
      subject_lbl: "विषय",
      category_lbl: "वर्ग",

      footer_rights: "सर्वाधिकार सुरक्षित।",
      footer_tagline: "व्यापार व्यवस्थापन प्रणाली",
    },
  };

  function getNextTheme(currentTheme) {
    return currentTheme === "dark" ? "light" : "dark";
  }

  function getNextLang(currentLang) {
    return currentLang === "ne" ? "en" : "ne";
  }

  function getInboxTranslation(lang, key) {
    const dict = INBOX_TRANSLATIONS[lang] || INBOX_TRANSLATIONS.en;
    return dict[key] || INBOX_TRANSLATIONS.en[key] || "";
  }

  function formatTimestamp(ms, lang) {
    if (!ms || !Number.isFinite(ms)) {
      return getInboxTranslation(lang, "just_now");
    }
    try {
      return new Intl.DateTimeFormat(lang === "ne" ? "ne-NP" : "en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(ms));
    } catch {
      return new Date(ms).toISOString().slice(0, 16).replace("T", " ");
    }
  }

  function formatInquiryMeta(item, lang) {
    if (!item || typeof item !== "object") return "";
    const parts = [];
    if (item.plan) parts.push(`${getInboxTranslation(lang, "plan_lbl")}: ${item.plan}`);
    if (item.cycle) parts.push(`${getInboxTranslation(lang, "cycle_lbl")}: ${item.cycle}`);
    if (item.category) parts.push(`${getInboxTranslation(lang, "category_lbl")}: ${item.category}`);
    if (item.subject) parts.push(`${getInboxTranslation(lang, "subject_lbl")}: ${item.subject}`);
    return parts.join(" · ");
  }

  function initBrowser() {
    document.addEventListener("DOMContentLoaded", () => {
      const htmlEl = document.documentElement;
      const yearEl = document.getElementById("copyright-year");
      if (yearEl) yearEl.textContent = String(new Date().getFullYear());

      let currentTheme = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
      let currentLang = "en";
      try {
        if (localStorage.getItem("byaparsutra_lang") === "ne") currentLang = "ne";
      } catch {
        // Ignore storage errors
      }

      let activeSource = "all";
      let activeStatus = "all";
      let searchQuery = "";
      let allInquiries = [];
      let pendingDeleteId = null;
      let pendingDeleteTimer = null;

      const loadingView = document.getElementById("inbox-loading-view");
      const lockedView = document.getElementById("inbox-locked-view");
      const deniedView = document.getElementById("inbox-denied-view");
      const unlockedView = document.getElementById("inbox-unlocked-view");
      const authErrorEl = document.getElementById("inbox-auth-error");
      const listErrorEl = document.getElementById("inbox-list-error");
      const deniedEmailEl = document.getElementById("denied-email");
      const ownerIdentityEl = document.getElementById("owner-identity-email");
      const signInBtn = document.getElementById("owner-signin-btn");
      const signOutBtn = document.getElementById("owner-signout-btn");
      const signOutDeniedBtn = document.getElementById("owner-signout-denied-btn");
      const refreshBtn = document.getElementById("inbox-refresh-btn");
      const listEl = document.getElementById("inbox-list");
      const emptyEl = document.getElementById("inbox-empty");
      const statusSelect = document.getElementById("inbox-status-filter");
      const searchInput = document.getElementById("inbox-search-input");
      const sourceTabs = Array.from(document.querySelectorAll("[data-source-filter]"));

      function applyTheme(theme) {
        currentTheme = theme === "dark" ? "dark" : "light";
        htmlEl.setAttribute("data-theme", currentTheme);
        const btn = document.getElementById("theme-toggle");
        if (btn) {
          btn.setAttribute("aria-pressed", String(currentTheme === "dark"));
        }
        try {
          localStorage.setItem("byaparsutra_theme", currentTheme);
        } catch {
          // Ignore storage error
        }
      }

      function applyLanguage(lang) {
        currentLang = lang === "ne" ? "ne" : "en";
        htmlEl.setAttribute("lang", currentLang);
        document.querySelectorAll("[data-i18n]").forEach((el) => {
          const key = el.getAttribute("data-i18n");
          const val = getInboxTranslation(currentLang, key);
          if (val) el.textContent = val;
        });
        document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
          const key = el.getAttribute("data-i18n-placeholder");
          const val = getInboxTranslation(currentLang, key);
          if (val) el.setAttribute("placeholder", val);
        });
        const langLabel = document.getElementById("lang-toggle-label");
        if (langLabel) langLabel.textContent = getInboxTranslation(currentLang, "lang_toggle_btn");
        try {
          localStorage.setItem("byaparsutra_lang", currentLang);
        } catch {
          // Ignore storage error
        }
        if (unlockedView && !unlockedView.hidden) {
          renderInquiries();
        }
      }

      const themeBtn = document.getElementById("theme-toggle");
      if (themeBtn) {
        themeBtn.addEventListener("click", () => applyTheme(getNextTheme(currentTheme)));
      }
      const langBtn = document.getElementById("lang-toggle");
      if (langBtn) {
        langBtn.addEventListener("click", () => applyLanguage(getNextLang(currentLang)));
      }
      const mobileLangBtn = document.getElementById("mobile-lang-toggle");
      if (mobileLangBtn) {
        mobileLangBtn.addEventListener("click", () => applyLanguage(getNextLang(currentLang)));
      }

      const mobileMenuBtn = document.getElementById("mobile-menu-toggle");
      const mobileDrawer = document.getElementById("mobile-drawer");
      if (mobileMenuBtn && mobileDrawer) {
        mobileMenuBtn.addEventListener("click", () => {
          const isOpen = mobileMenuBtn.getAttribute("aria-expanded") === "true";
          mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
          mobileDrawer.hidden = isOpen;
        });
      }

      function showView(viewName) {
        if (loadingView) loadingView.hidden = viewName !== "loading";
        if (lockedView) lockedView.hidden = viewName !== "locked";
        if (deniedView) deniedView.hidden = viewName !== "denied";
        if (unlockedView) unlockedView.hidden = viewName !== "unlocked";
      }

      function getSourceLabel(source) {
        if (source === "pricing") return getInboxTranslation(currentLang, "src_pricing");
        if (source === "support") return getInboxTranslation(currentLang, "src_support");
        return getInboxTranslation(currentLang, "src_contact");
      }

      function getStatusLabel(status) {
        if (status === "reviewed") return getInboxTranslation(currentLang, "st_reviewed");
        if (status === "resolved") return getInboxTranslation(currentLang, "st_resolved");
        return getInboxTranslation(currentLang, "st_new");
      }

      function renderKpis() {
        const logic = window.ByaparsutraInboxLogic;
        const summary = logic
          ? logic.summarizeInquiries(allInquiries)
          : { total: allInquiries.length, fresh: 0, reviewed: 0, resolved: 0 };
        const totalEl = document.getElementById("kpi-total");
        const newEl = document.getElementById("kpi-new");
        const revEl = document.getElementById("kpi-reviewed");
        const resEl = document.getElementById("kpi-resolved");
        if (totalEl) totalEl.textContent = String(summary.total);
        if (newEl) newEl.textContent = String(summary.fresh);
        if (revEl) revEl.textContent = String(summary.reviewed);
        if (resEl) resEl.textContent = String(summary.resolved);
      }

      function renderInquiries() {
        renderKpis();
        if (!listEl || !emptyEl) return;
        const logic = window.ByaparsutraInboxLogic;
        const filtered = logic
          ? logic.filterInquiries(allInquiries, {
              source: activeSource,
              status: activeStatus,
              query: searchQuery,
            })
          : allInquiries;

        listEl.innerHTML = "";
        if (filtered.length === 0) {
          emptyEl.hidden = false;
          return;
        }
        emptyEl.hidden = true;

        filtered.forEach((item) => {
          const card = document.createElement("article");
          card.className = `inquiry-card${item.status === "new" ? " is-new" : ""}`;

          const top = document.createElement("div");
          top.className = "inquiry-card-top";

          const badges = document.createElement("div");
          badges.className = "inquiry-badges";

          const srcBadge = document.createElement("span");
          srcBadge.className = "inquiry-badge";
          srcBadge.textContent = getSourceLabel(item.source);

          const stBadge = document.createElement("span");
          stBadge.className = `inquiry-badge${
            item.status === "new" ? " badge-new" : item.status === "resolved" ? " badge-resolved" : ""
          }`;
          stBadge.textContent = getStatusLabel(item.status);

          badges.appendChild(srcBadge);
          badges.appendChild(stBadge);

          const timeEl = document.createElement("span");
          timeEl.className = "inquiry-time";
          timeEl.textContent = formatTimestamp(item.createdAtMs, currentLang);

          top.appendChild(badges);
          top.appendChild(timeEl);
          card.appendChild(top);

          const senderRow = document.createElement("div");
          senderRow.className = "inquiry-sender-row";

          const nameEl = document.createElement("h2");
          nameEl.className = "inquiry-sender-name";
          nameEl.textContent = item.name || "—";

          const metaParts = [item.business, item.email, item.phone].filter(Boolean);
          const metaEl = document.createElement("span");
          metaEl.className = "inquiry-sender-meta";
          metaEl.textContent = metaParts.join(" · ");

          senderRow.appendChild(nameEl);
          senderRow.appendChild(metaEl);
          card.appendChild(senderRow);

          const extraText = formatInquiryMeta(item, currentLang);
          if (extraText) {
            const extraEl = document.createElement("div");
            extraEl.className = "inquiry-extra-row";
            extraEl.textContent = extraText;
            card.appendChild(extraEl);
          }

          const msgEl = document.createElement("p");
          msgEl.className = "inquiry-message";
          msgEl.textContent = item.message || "";
          card.appendChild(msgEl);

          const actionsRow = document.createElement("div");
          actionsRow.className = "inquiry-actions";

          const actionGroup = document.createElement("div");
          actionGroup.className = "inquiry-action-group";

          if (item.status !== "reviewed") {
            const revBtn = document.createElement("button");
            revBtn.type = "button";
            revBtn.className = "inquiry-btn-sm";
            revBtn.textContent = getInboxTranslation(currentLang, "btn_mark_reviewed");
            revBtn.addEventListener("click", () => handleStatusUpdate(item.id, "reviewed"));
            actionGroup.appendChild(revBtn);
          }

          if (item.status !== "resolved") {
            const resBtn = document.createElement("button");
            resBtn.type = "button";
            resBtn.className = "inquiry-btn-sm";
            resBtn.textContent = getInboxTranslation(currentLang, "btn_mark_resolved");
            resBtn.addEventListener("click", () => handleStatusUpdate(item.id, "resolved"));
            actionGroup.appendChild(resBtn);
          }

          if (item.status !== "new") {
            const reopenBtn = document.createElement("button");
            reopenBtn.type = "button";
            reopenBtn.className = "inquiry-btn-sm";
            reopenBtn.textContent = getInboxTranslation(currentLang, "btn_reopen");
            reopenBtn.addEventListener("click", () => handleStatusUpdate(item.id, "new"));
            actionGroup.appendChild(reopenBtn);
          }

          if (item.email) {
            const replyLink = document.createElement("a");
            replyLink.className = "inquiry-btn-sm";
            const subj = encodeURIComponent(`Re: ${item.subject || "BYAPARSUTRA Inquiry"}`);
            replyLink.href = `mailto:${item.email}?subject=${subj}`;
            replyLink.textContent = getInboxTranslation(currentLang, "btn_reply_email");
            actionGroup.appendChild(replyLink);
          }

          const delBtn = document.createElement("button");
          delBtn.type = "button";
          delBtn.className = "inquiry-btn-sm inquiry-btn-danger";
          const isArmed = pendingDeleteId === item.id;
          delBtn.textContent = getInboxTranslation(
            currentLang,
            isArmed ? "btn_confirm_delete" : "btn_delete"
          );
          delBtn.addEventListener("click", () => handleDeleteClick(item.id));

          actionsRow.appendChild(actionGroup);
          actionsRow.appendChild(delBtn);
          card.appendChild(actionsRow);

          listEl.appendChild(card);
        });
      }

      async function fetchInquiries() {
        if (!window.ByaparsutraInbox) return;
        if (listErrorEl) listErrorEl.hidden = true;
        if (refreshBtn) {
          refreshBtn.disabled = true;
          refreshBtn.textContent = getInboxTranslation(currentLang, "btn_refreshing");
        }
        try {
          allInquiries = await window.ByaparsutraInbox.loadOwnerInquiries();
          renderInquiries();
        } catch (err) {
          console.error("Owner inbox load error:", err);
          if (listErrorEl) {
            listErrorEl.textContent = getInboxTranslation(currentLang, "err_load");
            listErrorEl.hidden = false;
          }
        } finally {
          if (refreshBtn) {
            refreshBtn.disabled = false;
            refreshBtn.textContent = getInboxTranslation(currentLang, "btn_refresh");
          }
        }
      }

      async function handleStatusUpdate(id, nextStatus) {
        if (!window.ByaparsutraInbox) return;
        if (listErrorEl) listErrorEl.hidden = true;
        try {
          await window.ByaparsutraInbox.updateInquiryStatus(id, nextStatus);
          allInquiries = allInquiries.map((item) =>
            item.id === id ? { ...item, status: nextStatus } : item
          );
          renderInquiries();
        } catch (err) {
          console.error("Update inquiry status error:", err);
          if (listErrorEl) {
            listErrorEl.textContent = getInboxTranslation(currentLang, "err_action");
            listErrorEl.hidden = false;
          }
        }
      }

      async function handleDeleteClick(id) {
        if (!window.ByaparsutraInbox) return;
        if (pendingDeleteId !== id) {
          pendingDeleteId = id;
          if (pendingDeleteTimer) clearTimeout(pendingDeleteTimer);
          pendingDeleteTimer = setTimeout(() => {
            pendingDeleteId = null;
            renderInquiries();
          }, 4000);
          renderInquiries();
          return;
        }
        pendingDeleteId = null;
        if (pendingDeleteTimer) clearTimeout(pendingDeleteTimer);
        try {
          await window.ByaparsutraInbox.deleteInquiry(id);
          allInquiries = allInquiries.filter((item) => item.id !== id);
          renderInquiries();
        } catch (err) {
          console.error("Delete inquiry error:", err);
          if (listErrorEl) {
            listErrorEl.textContent = getInboxTranslation(currentLang, "err_action");
            listErrorEl.hidden = false;
          }
        }
      }

      sourceTabs.forEach((btn) => {
        btn.addEventListener("click", () => {
          activeSource = btn.getAttribute("data-source-filter") || "all";
          sourceTabs.forEach((b) => b.classList.toggle("is-active", b === btn));
          renderInquiries();
        });
      });

      if (statusSelect) {
        statusSelect.addEventListener("change", () => {
          activeStatus = statusSelect.value || "all";
          renderInquiries();
        });
      }

      if (searchInput) {
        searchInput.addEventListener("input", () => {
          searchQuery = searchInput.value || "";
          renderInquiries();
        });
      }

      if (refreshBtn) {
        refreshBtn.addEventListener("click", () => {
          fetchInquiries();
        });
      }

      if (signInBtn) {
        signInBtn.addEventListener("click", async () => {
          if (!window.ByaparsutraInbox) return;
          if (authErrorEl) authErrorEl.hidden = true;
          signInBtn.disabled = true;
          signInBtn.textContent = getInboxTranslation(currentLang, "btn_unlocking");
          try {
            await window.ByaparsutraInbox.signInOwner();
          } catch (err) {
            console.error("Owner sign-in error:", err);
            if (authErrorEl) {
              authErrorEl.textContent = getInboxTranslation(currentLang, "err_signin");
              authErrorEl.hidden = false;
            }
          } finally {
            signInBtn.disabled = false;
            signInBtn.textContent = getInboxTranslation(currentLang, "btn_unlock_google");
          }
        });
      }

      async function handleSignOut() {
        if (!window.ByaparsutraInbox) return;
        allInquiries = [];
        if (listEl) listEl.innerHTML = "";
        await window.ByaparsutraInbox.signOutOwner();
      }

      if (signOutBtn) signOutBtn.addEventListener("click", handleSignOut);
      if (signOutDeniedBtn) signOutDeniedBtn.addEventListener("click", handleSignOut);

      applyTheme(currentTheme);
      applyLanguage(currentLang);
      showView("loading");

      function attachAuthListener() {
        if (!window.ByaparsutraInbox || typeof window.ByaparsutraInbox.onOwnerAuthChange !== "function") {
          return false;
        }
        window.ByaparsutraInbox.onOwnerAuthChange((user, authorized) => {
          if (!user) {
            allInquiries = [];
            showView("locked");
          } else if (!authorized) {
            allInquiries = [];
            if (deniedEmailEl) deniedEmailEl.textContent = user.email || "—";
            showView("denied");
          } else {
            if (ownerIdentityEl) ownerIdentityEl.textContent = user.email || "astrasenshi@gmail.com";
            showView("unlocked");
            fetchInquiries();
          }
        }).catch((err) => {
          console.error("Auth listener init error:", err);
          showView("locked");
        });
        return true;
      }

      if (!attachAuthListener()) {
        let attempts = 0;
        const poll = setInterval(() => {
          attempts += 1;
          if (attachAuthListener() || attempts >= 40) {
            clearInterval(poll);
            if (attempts >= 40) showView("locked");
          }
        }, 100);
      }
    });
  }

  return {
    INBOX_TRANSLATIONS,
    getNextTheme,
    getNextLang,
    getInboxTranslation,
    formatTimestamp,
    formatInquiryMeta,
    initBrowser,
  };
});
