/**
 * BYAPARSUTRA (व्यापारसूत्र) — Dedicated Pricing Page Logic
 * Standalone Vanilla JavaScript (no external dependencies).
 */

/* ==========================================================================
   1. CONFIGURATION (Edit prices & contact details before deploying)
   ========================================================================== */

const ERP_LOGIN_URL = "https://app.byaparsutra.cv";

const CONTACT_CONFIG = {
  email: "contact@byaparsutra.qzz.io",
  emailAddressForMailto: "contact@byaparsutra.qzz.io",
  phone: "+977-9707488977",
  phoneHref: "tel:+9779707488977",
  addressEn: "Lekebeshi-4, Surkhet, Nepal",
  addressNe: "लेकबेशी-४, सुर्खेत, नेपाल",
};

const PRICING_CONFIG = {
  starter: {
    monthlyEn: "FREE",
    monthlyNe: "निःशुल्क (FREE)",
    yearlyEn: "FREE",
    yearlyNe: "निःशुल्क (FREE)",
  },
  business: {
    monthlyEn: "Price TBD",
    monthlyNe: "मूल्य TBD",
    yearlyEn: "Price TBD",
    yearlyNe: "मूल्य TBD",
  },
  enterprise: {
    monthlyEn: "Custom Pricing",
    monthlyNe: "आवश्यकता अनुसार",
    yearlyEn: "Custom Pricing",
    yearlyNe: "आवश्यकता अनुसार",
  },
};

/* ==========================================================================
   2. BILINGUAL DICTIONARY (English / नेपाली)
   ========================================================================== */

const PRICING_TRANSLATIONS = {
  en: {
    skip_link: "Skip to main content",
    brand_ne_name: "व्यापारसूत्र",
    nav_home: "Home",
    nav_features: "Features",
    nav_pricing: "Pricing",
    nav_support: "Support",
    nav_about: "About Us",
    nav_contact: "Contact",
    nav_login: "Login",
    lang_toggle_btn: "नेपाली",
    lang_toggle_aria: "Switch language to Nepali",
    mobile_lang_btn: "नेपाली भाषामा हेर्नुहोस्",

    pr_kicker: "BYAPARSUTRA Plans · व्यापारसूत्र",
    pr_title: "Simple, Transparent Pricing",
    pr_title_alt: "तपाईंको व्यवसायका लागि सही योजना",
    pr_subtitle:
      "Choose a plan shaped around your counter size, inventory tracking depth, and multi-branch team. Final commercial subscription rates are being confirmed—explore every tier below.",

    bill_monthly: "Monthly",
    bill_yearly: "Yearly",
    bill_note_monthly:
      "Monthly billing view · Paid tier prices will be announced soon (no hidden charges).",
    bill_note_yearly:
      "Yearly billing view · Annual commercial rates are coming soon (contact sales for details).",

    plan_starter_name: "Starter",
    plan_starter_tag: "For single-counter retail shops",
    price_free: "FREE",
    starter_cycle_monthly: "Starter access · Single shop · Monthly view",
    starter_cycle_yearly: "Starter access · Single shop · Yearly view",
    starter_cycle_note: "Core starter tier · Single shop",
    plan_starter_desc:
      "Essential billing, stock control, and daily reports to digitize everyday shop counter workflows.",
    cta_get_started: "Get Started",
    plan_inc_starter: "Included in Starter",
    sf_1: "Basic POS & Billing",
    sf_2: "Product & Stock Management",
    sf_3: "Basic Reports",
    sf_4: "Single Shop",
    sf_5: "Limited Staff Accounts",

    most_popular: "Most Popular",
    plan_biz_name: "Business",
    plan_biz_tag: "For active electronics, retail & wholesale traders",
    price_tbd: "Price TBD",
    biz_cycle_monthly: "Price Coming Soon · Monthly cycle",
    biz_cycle_yearly: "Price Coming Soon · Yearly cycle",
    plan_biz_desc:
      "Complete inventory, barcode, serial warranty, udhaar ledgers, and planned AI business insights for growing teams.",
    cta_choose_plan: "Choose Plan",
    plan_inc_biz: "Everything in Starter, plus",
    bf_1: "Everything in Starter",
    bf_2: "Advanced Inventory",
    bf_3: "Barcode Management",
    bf_4: "Warranty & Serial Number Tracking",
    bf_5: "Credit / Udhaar Management",
    bf_6: "AI Business Assistant (Planned / Demo)",
    bf_7: "Advanced Reports",
    bf_8: "Multiple Staff Accounts",

    plan_ent_name: "Enterprise",
    plan_ent_tag: "For multi-branch & distributor networks",
    price_custom: "Custom Pricing",
    ent_cycle_monthly: "Tailored quote · Monthly billing option",
    ent_cycle_yearly: "Tailored quote · Yearly billing option",
    plan_ent_desc:
      "Designed for multi-location trading houses, depots, and businesses needing tailored controls and dedicated support.",
    cta_contact_sales: "Contact Sales",
    plan_inc_ent: "Everything in Business, plus",
    ef_1: "Everything in Business",
    ef_2: "Multiple Shops / Branches",
    ef_3: "Advanced Permissions",
    ef_4: "Custom Reports",
    ef_5: "Priority Support",
    ef_6: "Custom Integrations",

    cmp_kicker: "Plan Comparison",
    cmp_title: "Compare features side by side",
    cmp_subtitle:
      "Inspect exact capabilities across Starter, Business, and Enterprise before reaching out for onboarding.",
    cmp_col_feat: "Capability",
    cmp_g1: "Core Billing & Shop Setup",
    cmp_g2: "Inventory & Serial Control",
    cmp_g3: "Finance, AI & Reporting",
    cmp_g4: "Support & Integrations",
    cmp_yes: "Included",
    cmp_shops: "Shop Locations",
    cmp_single_or_add: "Single Shop",
    cmp_staff: "Staff Accounts & Roles",
    cmp_limited: "Limited",
    cmp_basic: "Basic",
    cmp_multi_wh: "Multi-Branch Inventory",
    cmp_ai_row: "AI Business Assistant",
    cmp_ai_planned: "Planned / Demo",
    cmp_rep_row: "Reporting & Analytics",
    cmp_std_sup: "Standard",
    cmp_pri_sup: "Dedicated Priority",

    faq_kicker: "Questions & Answers",
    faq_title: "Frequently Asked Questions",
    faq_subtitle:
      "Clear answers on plan upgrades, onboarding training, multi-shop setup, and data security.",
    faq_q1: "Can I change plans?",
    faq_a1:
      "Yes. Businesses can start on the Starter tier and move up to Business or Enterprise as inventory, barcode, udhaar, or branch requirements grow—without losing existing product or ledger history.",
    faq_q2: "Is training available?",
    faq_a2:
      "Yes. We provide guided onboarding and walkthrough support in both Nepali and English so shop owners, cashiers, and store managers can set up billing, stock, and customer credit comfortably.",
    faq_q3: "Can I use it for multiple shops?",
    faq_a3:
      "Starter supports a single shop counter. For multiple shops, warehouses, branch-level stock transfers, and consolidated owner reporting, choose our Enterprise plan.",
    faq_q4: "Is my data secure?",
    faq_a4:
      "Yes. Role-based access keeps sensitive purchase margins, udhaar ledgers, and branch reports restricted by staff role, and this public website never connects to or exposes private shop records.",

    cs_kicker: "Contact Sales",
    cs_title: "Ready to plan BYAPARSUTRA for your business?",
    cs_subtitle:
      "Final Business pricing is coming soon and Enterprise plans are quoted around your branches and integrations. Send your business details below to request a walkthrough or custom quote.",
    contact_email_lbl: "Email",
    contact_phone_lbl: "Phone",
    contact_office_lbl: "Office Location",

    form_plan_lbl: "Selected Plan",
    opt_starter: "Starter — Free",
    opt_business: "Business — Price TBD (Most Popular)",
    opt_enterprise: "Enterprise — Custom Pricing",
    form_cycle_lbl: "Billing Preference",
    form_name_lbl: "Full Name",
    form_name_ph: "e.g. Ramesh Adhikari",
    form_biz_lbl: "Business Name",
    form_biz_ph: "e.g. Sagarmatha Traders",
    form_email_lbl: "Email Address",
    form_email_ph: "name@business.com",
    form_phone_lbl: "Phone Number",
    form_phone_ph: "+977 98XXXXXXXX",
    form_msg_lbl: "Message",
    sales_msg_ph: "Tell us about your number of shops, staff counters, or workflow needs...",
    sales_static_note:
      "No online payment is processed here — your inquiry is delivered directly to the BYAPARSUTRA Owner Inbox.",
    sales_submit: "Send Sales Inquiry",
    sales_sending: "Sending...",

    err_name_req: "Please enter your full name (at least 2 characters).",
    err_email_req: "Please enter a valid email address.",
    err_phone_fmt: "Please enter a valid phone number (at least 7 digits).",
    err_msg_req: "Please enter a brief message (at least 10 characters).",
    sales_ready_prefix:
      "Sales inquiry validated locally (this static pricing page has no payment gateway or backend server). Open your email app or reach us directly:",
    sales_sent_prefix:
      "Thank you! Your sales inquiry has been delivered directly to the BYAPARSUTRA Owner Inbox. We will follow up shortly.",
    sales_send_error_prefix:
      "Could not save your sales inquiry online right now. Open your email app or reach us directly:",
    form_mailto_cta: "Open in Email App",

    cta_kicker: "आजै सुरु गर्नुहोस् · Get Started Today",
    cta_title: "आजै आफ्नो व्यापारलाई व्यवस्थित बनाउनुहोस्।",
    cta_subtitle: "Take Your Business Management to the Next Level.",
    cta_button: "Login to BYAPARSUTRA",
    cta_back_home: "Back to Homepage",

    footer_desc:
      "व्यापार व्यवस्थापन प्रणाली — Modern, organized ERP software for sales, inventory, billing, and credit management in Nepal.",
    footer_quick: "Quick Links",
    footer_pricing_nav: "Plans & Guides",
    footer_all_plans: "All Subscription Plans",
    footer_compare: "Feature Comparison",
    footer_faq: "Pricing FAQ",
    footer_contact: "Contact",
    footer_owner_inbox: "Owner Inbox (Locked)",
    footer_rights: "All rights reserved.",
    footer_tagline: "व्यापार व्यवस्थापन प्रणाली",
  },

  ne: {
    skip_link: "मुख्य सामग्रीमा जानुहोस्",
    brand_ne_name: "व्यापारसूत्र",
    nav_home: "गृहपृष्ठ",
    nav_features: "सुविधाहरू",
    nav_pricing: "मूल्य योजना",
    nav_support: "सहयोग",
    nav_about: "हाम्रो बारेमा",
    nav_contact: "सम्पर्क",
    nav_login: "लगइन",
    lang_toggle_btn: "English",
    lang_toggle_aria: "Switch language to English",
    mobile_lang_btn: "Switch to English",

    pr_kicker: "BYAPARSUTRA योजनाहरू · व्यापारसूत्र",
    pr_title: "तपाईंको व्यवसायका लागि सही योजना",
    pr_title_alt: "Simple, Transparent Pricing",
    pr_subtitle:
      "तपाईंको पसल काउन्टर, स्टक व्यवस्थापन आवश्यकता र बहु-शाखा टिम अनुसार उपयुक्त योजना छान्नुहोस्। सशुल्क योजनाको अन्तिम मूल्य छिट्टै सार्वजनिक गरिनेछ।",

    bill_monthly: "मासिक (Monthly)",
    bill_yearly: "वार्षिक (Yearly)",
    bill_note_monthly:
      "मासिक दृश्य · सशुल्क योजनाको मूल्य छिट्टै घोषणा गरिनेछ (कुनै लुकेको शुल्क छैन)।",
    bill_note_yearly:
      "वार्षिक दृश्य · वार्षिक व्यावसायिक दर छिट्टै सार्वजनिक गरिनेछ (विवरणका लागि सम्पर्क गर्नुहोस्)।",

    plan_starter_name: "Starter (स्टार्टर)",
    plan_starter_tag: "एकल काउन्टर खुद्रा पसलका लागि",
    price_free: "निःशुल्क (FREE)",
    starter_cycle_monthly: "सुरुवाती पहुँच · एकल पसल · मासिक दृश्य",
    starter_cycle_yearly: "सुरुवाती पहुँच · एकल पसल · वार्षिक दृश्य",
    starter_cycle_note: "आधारभूत योजना · एकल पसल",
    plan_starter_desc:
      "दैनिक काउन्टर बिलिङ, आधारभूत स्टक नियन्त्रण र सामान्य व्यापार प्रतिवेदनका लागि उपयुक्त।",
    cta_get_started: "सुरु गर्नुहोस्",
    plan_inc_starter: "Starter मा समावेश सुविधाहरू",
    sf_1: "आधारभूत पीओएस र बिलिङ (Basic POS)",
    sf_2: "सामान र स्टक व्यवस्थापन",
    sf_3: "आधारभूत प्रतिवेदन (Basic Reports)",
    sf_4: "एकल पसल (Single Shop)",
    sf_5: "सीमित कर्मचारी खाता",

    most_popular: "सर्वाधिक लोकप्रिय",
    plan_biz_name: "Business (बिजनेस)",
    plan_biz_tag: "सक्रिय इलेक्ट्रोनिक्स, खुद्रा र थोक व्यापारीका लागि",
    price_tbd: "मूल्य TBD",
    biz_cycle_monthly: "मूल्य छिट्टै आउँदैछ · मासिक चक्र",
    biz_cycle_yearly: "मूल्य छिट्टै आउँदैछ · वार्षिक चक्र",
    plan_biz_desc:
      "उन्नत स्टक, बारकोड, वारेन्टी सिरियल नम्बर, उधारो खाता र योजनाबद्ध AI व्यापार सहायक सहितको पूर्ण समाधान।",
    cta_choose_plan: "योजना छान्नुहोस्",
    plan_inc_biz: "Starter का सबै सुविधा सहित",
    bf_1: "Starter का सबै सुविधाहरू",
    bf_2: "उन्नत स्टक व्यवस्थापन",
    bf_3: "बारकोड व्यवस्थापन",
    bf_4: "वारेन्टी र सिरियल नम्बर ट्र्याकिङ",
    bf_5: "उधारो र खाता व्यवस्थापन",
    bf_6: "AI व्यापार सहायक (योजनाबद्ध / Demo)",
    bf_7: "उन्नत प्रतिवेदन (Advanced Reports)",
    bf_8: "बहु-कर्मचारी खाताहरू",

    plan_ent_name: "Enterprise (इन्टरप्राइज)",
    plan_ent_tag: "बहु-शाखा र वितरक सञ्जालका लागि",
    price_custom: "आवश्यकता अनुसार (Custom)",
    ent_cycle_monthly: "अनुकूलित कोटेशन · मासिक विकल्प",
    ent_cycle_yearly: "अनुकूलित कोटेशन · वार्षिक विकल्प",
    plan_ent_desc:
      "धेरै शाखा, गोदाम, विशेष अनुमति र समर्पित सहयोग आवश्यक पर्ने व्यावसायिक संस्थाका लागि।",
    cta_contact_sales: "सेल्ससँग सम्पर्क गर्नुहोस्",
    plan_inc_ent: "Business का सबै सुविधा सहित",
    ef_1: "Business का सबै सुविधाहरू",
    ef_2: "धेरै पसल / शाखाहरू (Multiple Branches)",
    ef_3: "उन्नत पहुँच अनुमति (Advanced Permissions)",
    ef_4: "अनुकूलित प्रतिवेदन (Custom Reports)",
    ef_5: "प्राथमिकता सहयोग (Priority Support)",
    ef_6: "कस्टम इन्टिग्रेसन",

    cmp_kicker: "योजना तुलना",
    cmp_title: "सुविधाहरूको विस्तृत तुलना",
    cmp_subtitle:
      "सम्पर्क गर्नुअघि Starter, Business र Enterprise मा उपलब्ध क्षमताहरू स्पष्ट रूपमा तुलना गर्नुहोस्।",
    cmp_col_feat: "सुविधा / क्षमता",
    cmp_g1: "मुख्य बिलिङ र पसल सेटअप",
    cmp_g2: "स्टक र सिरियल नियन्त्रण",
    cmp_g3: "वित्त, AI र प्रतिवेदन",
    cmp_g4: "सहयोग र इन्टिग्रेसन",
    cmp_yes: "समावेश",
    cmp_shops: "पसल स्थान संख्या",
    cmp_single_or_add: "एकल पसल",
    cmp_staff: "कर्मचारी खाता र भूमिका",
    cmp_limited: "सीमित",
    cmp_basic: "आधारभूत",
    cmp_multi_wh: "बहु-शाखा स्टक",
    cmp_ai_row: "AI व्यापार सहायक",
    cmp_ai_planned: "योजनाबद्ध / Demo",
    cmp_rep_row: "प्रतिवेदन र विश्लेषण",
    cmp_std_sup: "सामान्य सहयोग",
    cmp_pri_sup: "समर्पित प्राथमिकता",

    faq_kicker: "प्रश्न र उत्तर",
    faq_title: "बारम्बार सोधिने प्रश्नहरू",
    faq_subtitle:
      "योजना परिवर्तन, तालिम, बहु-शाखा प्रयोग र डेटा सुरक्षासम्बन्धी स्पष्ट जानकारी।",
    faq_q1: "के म योजना परिवर्तन गर्न सक्छु?",
    faq_a1:
      "सक्नुहुन्छ। तपाईं Starter बाट सुरु गरी व्यापार विस्तारसँगै बिना डेटा हानि Business वा Enterprise योजनामा स्तरोन्नति गर्न सक्नुहुन्छ।",
    faq_q2: "के प्रणाली प्रयोगका लागि तालिम उपलब्ध छ?",
    faq_a2:
      "छ। पसल सञ्चालक, क्यासियर र म्यानेजरले बिलिङ, स्टक र उधारो सहजै चलाउन सकून् भनेर नेपाली र अङ्ग्रेजी दुवैमा मार्गदर्शन तथा तालिम उपलब्ध गराइन्छ।",
    faq_q3: "के म धेरै पसलहरूको लागि प्रयोग गर्न सक्छु?",
    faq_a3:
      "Starter ले एकल पसल काउन्टर समेट्छ। धेरै शाखा, गोदाम र एकीकृत सञ्चालक रिपोर्टका लागि Enterprise योजना छान्नुहोस्।",
    faq_q4: "के मेरो व्यापारिक डेटा सुरक्षित छ?",
    faq_a4:
      "छ। भूमिका-आधारित पहुँचले संवेदनशील खरिद दर, उधारो खाता र शाखा रिपोर्ट सुरक्षित राख्छ, र यो सार्वजनिक वेबसाइटले कुनै निजी पसल डेटा देखाउँदैन।",

    cs_kicker: "सेल्स सम्पर्क",
    cs_title: "तपाईंको व्यवसायका लागि BYAPARSUTRA योजना तयार गर्ने हो?",
    cs_subtitle:
      "Business योजनाको अन्तिम मूल्य छिट्टै घोषणा हुनेछ र Enterprise योजना शाखा संख्या अनुसार तय गरिन्छ। डेमो वा कोटेशनका लागि तल विवरण पठाउनुहोस्।",
    contact_email_lbl: "इमेल",
    contact_phone_lbl: "फोन",
    contact_office_lbl: "कार्यालय ठेगाना",

    form_plan_lbl: "छानिएको योजना",
    opt_starter: "Starter — निःशुल्क",
    opt_business: "Business — मूल्य TBD (सर्वाधिक लोकप्रिय)",
    opt_enterprise: "Enterprise — आवश्यकता अनुसार",
    form_cycle_lbl: "भुक्तानी चक्र छनोट",
    form_name_lbl: "पूरा नाम",
    form_name_ph: "उदा. रमेश अधिकारी",
    form_biz_lbl: "व्यापारको नाम",
    form_biz_ph: "उदा. सगरमाथा ट्रेडर्स",
    form_email_lbl: "इमेल ठेगाना",
    form_email_ph: "name@business.com",
    form_phone_lbl: "फोन नम्बर",
    form_phone_ph: "+977 98XXXXXXXX",
    form_msg_lbl: "सन्देश",
    sales_msg_ph: "तपाईंको पसल शाखा संख्या, काउन्टर वा आवश्यकता बारे लेख्नुहोस्...",
    sales_static_note:
      "यहाँ अनलाइन भुक्तानी हुँदैन — तपाईंको सेल्स सन्देश सिधै BYAPARSUTRA मालिक इनबक्स (Owner Inbox) मा पठाइन्छ।",
    sales_submit: "सेल्स सन्देश पठाउनुहोस्",
    sales_sending: "पठाउँदै छ...",

    err_name_req: "कृपया कम्तीमा २ अक्षरको पूरा नाम लेख्नुहोस्।",
    err_email_req: "कृपया मान्य इमेल ठेगाना लेख्नुहोस्।",
    err_phone_fmt: "कृपया मान्य फोन नम्बर लेख्नुहोस् (कम्तीमा ७ अङ्क)।",
    err_msg_req: "कृपया कम्तीमा १० अक्षरको सन्देश लेख्नुहोस्।",
    sales_ready_prefix:
      "तपाईंको सेल्स विवरण स्थानीय रूपमा प्रमाणित भयो (यहाँ पेमेन्ट गेटवे वा ब्याकएन्ड सर्भर छैन)। कृपया इमेल एपमार्फत वा सिधै सम्पर्क गर्नुहोस्:",
    sales_sent_prefix:
      "धन्यवाद! तपाईंको सेल्स सन्देश सिधै BYAPARSUTRA मालिक इनबक्स (Owner Inbox) मा पठाइयो। हामी छिट्टै सम्पर्क गर्नेछौं।",
    sales_send_error_prefix:
      "अहिले अनलाइन सेल्स सन्देश पठाउन सकिएन। कृपया इमेल एपमार्फत वा सिधै सम्पर्क गर्नुहोस्:",
    form_mailto_cta: "इमेल एपमा खोल्नुहोस्",

    cta_kicker: "आजै सुरु गर्नुहोस् · Get Started Today",
    cta_title: "आजै आफ्नो व्यापारलाई व्यवस्थित बनाउनुहोस्।",
    cta_subtitle: "Take Your Business Management to the Next Level.",
    cta_button: "BYAPARSUTRA मा लगइन गर्नुहोस्",
    cta_back_home: "गृहपृष्ठमा फर्कनुहोस्",

    footer_desc:
      "व्यापार व्यवस्थापन प्रणाली — नेपालमा बिक्री, स्टक, बिलिङ र उधारो व्यवस्थापनका लागि आधुनिक ईआरपी सफ्टवेयर।",
    footer_quick: "द्रुत लिङ्कहरू",
    footer_pricing_nav: "योजना र जानकारी",
    footer_all_plans: "सबै योजनाहरू",
    footer_compare: "सुविधा तुलना",
    footer_faq: "प्रश्न र उत्तर (FAQ)",
    footer_contact: "सम्पर्क",
    footer_owner_inbox: "मालिक इनबक्स (लक गरिएको)",
    footer_rights: "सर्वाधिकार सुरक्षित।",
    footer_tagline: "व्यापार व्यवस्थापन प्रणाली",
  },
};

/* ==========================================================================
   3. PURE LOGIC HELPERS (Exported for unit tests & used by DOM layer)
   ========================================================================== */

function resolveLoginUrl(customUrl) {
  return typeof customUrl === "string" && customUrl.trim() ? customUrl.trim() : ERP_LOGIN_URL;
}

function getNextTheme(currentTheme) {
  return currentTheme === "dark" ? "light" : "dark";
}

function getNextLang(currentLang) {
  return currentLang === "ne" ? "en" : "ne";
}

function getTranslation(lang, key) {
  const dict = PRICING_TRANSLATIONS[lang] || PRICING_TRANSLATIONS.en;
  if (Object.prototype.hasOwnProperty.call(dict, key)) {
    return dict[key];
  }
  return PRICING_TRANSLATIONS.en[key] || "";
}

function getBillingCycleCopy(cycle, lang = "en") {
  const normalizedCycle = cycle === "yearly" ? "yearly" : "monthly";
  const isNe = lang === "ne";

  return {
    cycle: normalizedCycle,
    heroNote: getTranslation(lang, normalizedCycle === "yearly" ? "bill_note_yearly" : "bill_note_monthly"),
    starterPrice: isNe ? PRICING_CONFIG.starter[`${normalizedCycle}Ne`] : PRICING_CONFIG.starter[`${normalizedCycle}En`],
    starterNote: getTranslation(lang, normalizedCycle === "yearly" ? "starter_cycle_yearly" : "starter_cycle_monthly"),
    businessPrice: isNe ? PRICING_CONFIG.business[`${normalizedCycle}Ne`] : PRICING_CONFIG.business[`${normalizedCycle}En`],
    businessNote: getTranslation(lang, normalizedCycle === "yearly" ? "biz_cycle_yearly" : "biz_cycle_monthly"),
    enterprisePrice: isNe ? PRICING_CONFIG.enterprise[`${normalizedCycle}Ne`] : PRICING_CONFIG.enterprise[`${normalizedCycle}En`],
    enterpriseNote: getTranslation(lang, normalizedCycle === "yearly" ? "ent_cycle_yearly" : "ent_cycle_monthly"),
  };
}

function normalizePlanKey(planKey) {
  if (planKey === "starter" || planKey === "business" || planKey === "enterprise") {
    return planKey;
  }
  return "business";
}

function validateSalesInquiryForm(fields, lang = "en") {
  const errors = {};
  const name = (fields.name || "").trim();
  const email = (fields.email || "").trim();
  const phone = (fields.phone || "").trim();
  const message = (fields.message || "").trim();

  if (name.length < 2) {
    errors.name = getTranslation(lang, "err_name_req");
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(email)) {
    errors.email = getTranslation(lang, "err_email_req");
  }

  if (phone.length > 0) {
    const digitsOnly = phone.replace(/[\s\-()+]/g, "");
    if (!/^\d{7,15}$/.test(digitsOnly)) {
      errors.phone = getTranslation(lang, "err_phone_fmt");
    }
  }

  if (message.length < 10) {
    errors.message = getTranslation(lang, "err_msg_req");
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

function buildSalesMailtoHref(fields) {
  const plan = normalizePlanKey(fields.plan);
  const cycle = fields.cycle === "yearly" ? "Yearly" : "Monthly";
  const subject = encodeURIComponent(
    `BYAPARSUTRA Pricing Inquiry (${plan.toUpperCase()} / ${cycle})${fields.business ? ` - ${fields.business.trim()}` : ""}`
  );
  const bodyLines = [
    `Plan Interest: ${plan.toUpperCase()} (${cycle} view)`,
    `Name: ${(fields.name || "").trim()}`,
    fields.business ? `Business: ${fields.business.trim()}` : "",
    `Email: ${(fields.email || "").trim()}`,
    fields.phone ? `Phone: ${fields.phone.trim()}` : "",
    "",
    (fields.message || "").trim(),
  ].filter(Boolean);
  const body = encodeURIComponent(bodyLines.join("\n"));
  return `mailto:${CONTACT_CONFIG.emailAddressForMailto}?subject=${subject}&body=${body}`;
}

/* ==========================================================================
   4. DOM INITIALIZATION & INTERACTIONS
   ========================================================================== */

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    let currentLang = "en";
    let activeCycle = "monthly";
    let lastSubmittedSalesData = null;

    try {
      const savedLang = localStorage.getItem("byaparsutra_lang");
      if (savedLang === "ne" || savedLang === "en") {
        currentLang = savedLang;
      }
    } catch (e) {
      // Ignore storage restrictions
    }

    // 1. Login links
    const loginUrl = resolveLoginUrl();
    document.querySelectorAll("[data-login-link]").forEach((el) => {
      el.setAttribute("href", loginUrl);
    });

    // 2. Contact placeholders & year
    function applyContactPlaceholders(lang) {
      document.querySelectorAll("[data-contact-email]").forEach((el) => {
        el.textContent = CONTACT_CONFIG.email;
        if (el.tagName === "A") {
          el.setAttribute("href", `mailto:${CONTACT_CONFIG.emailAddressForMailto}`);
        }
      });
      document.querySelectorAll("[data-contact-phone]").forEach((el) => {
        el.textContent = CONTACT_CONFIG.phone;
        if (el.tagName === "A") {
          el.setAttribute("href", CONTACT_CONFIG.phoneHref);
        }
      });
      document.querySelectorAll("[data-contact-address]").forEach((el) => {
        el.textContent = lang === "ne" ? CONTACT_CONFIG.addressNe : CONTACT_CONFIG.addressEn;
      });
    }

    const yearEl = document.getElementById("copyright-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    // 3. Billing cycle toggle rendering
    const cycleBtns = Array.from(document.querySelectorAll("[data-billing-cycle]"));
    const heroCycleNote = document.getElementById("billing-cycle-note");
    const priceStarterEl = document.getElementById("price-starter");
    const cycleStarterEl = document.getElementById("cycle-starter");
    const priceBizEl = document.getElementById("price-business");
    const cycleBizEl = document.getElementById("cycle-business");
    const priceEntEl = document.getElementById("price-enterprise");
    const cycleEntEl = document.getElementById("cycle-enterprise");
    const salesCycleSelect = document.getElementById("sales-cycle");

    function renderBillingCycle(cycle) {
      activeCycle = cycle === "yearly" ? "yearly" : "monthly";
      const copy = getBillingCycleCopy(activeCycle, currentLang);

      cycleBtns.forEach((btn) => {
        const isSelected = btn.getAttribute("data-billing-cycle") === activeCycle;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-checked", String(isSelected));
      });

      if (heroCycleNote) heroCycleNote.textContent = copy.heroNote;
      if (priceStarterEl) priceStarterEl.textContent = copy.starterPrice;
      if (cycleStarterEl) cycleStarterEl.textContent = copy.starterNote;
      if (priceBizEl) priceBizEl.textContent = copy.businessPrice;
      if (cycleBizEl) cycleBizEl.textContent = copy.businessNote;
      if (priceEntEl) priceEntEl.textContent = copy.enterprisePrice;
      if (cycleEntEl) cycleEntEl.textContent = copy.enterpriseNote;
      if (salesCycleSelect) salesCycleSelect.value = activeCycle;
    }

    cycleBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cycle = btn.getAttribute("data-billing-cycle") || "monthly";
        renderBillingCycle(cycle);
      });
    });

    // 4. Language Toggle
    const langToggleBtn = document.getElementById("lang-toggle");
    const langToggleLabel = document.getElementById("lang-toggle-label");
    const mobileLangBtn = document.getElementById("mobile-lang-toggle");
    const mobileLangLabel = document.getElementById("mobile-lang-label");

    function applyLanguage(lang) {
      currentLang = lang === "ne" ? "ne" : "en";
      document.documentElement.setAttribute("lang", currentLang);

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (key) {
          el.textContent = getTranslation(currentLang, key);
        }
      });

      document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (key) {
          el.setAttribute("placeholder", getTranslation(currentLang, key));
        }
      });

      if (langToggleLabel) {
        langToggleLabel.textContent = getTranslation(currentLang, "lang_toggle_btn");
      }
      if (langToggleBtn) {
        langToggleBtn.setAttribute("aria-label", getTranslation(currentLang, "lang_toggle_aria"));
      }
      if (mobileLangLabel) {
        mobileLangLabel.textContent = getTranslation(currentLang, "mobile_lang_btn");
      }

      applyContactPlaceholders(currentLang);
      renderBillingCycle(activeCycle);
      if (typeof renderSalesFeedback === "function" && lastSubmittedSalesData) {
        renderSalesFeedback(lastSubmittedSalesData);
      }

      try {
        localStorage.setItem("byaparsutra_lang", currentLang);
      } catch (e) {
        // Ignore storage errors
      }
    }

    applyLanguage(currentLang);

    function handleLanguageToggle() {
      applyLanguage(getNextLang(currentLang));
    }

    if (langToggleBtn) {
      langToggleBtn.addEventListener("click", handleLanguageToggle);
    }

    // 5. Light / Dark Theme Toggle
    const themeToggleBtn = document.getElementById("theme-toggle");

    function syncThemeButtonState() {
      if (!themeToggleBtn) return;
      const activeTheme = document.documentElement.getAttribute("data-theme") || "light";
      const isDark = activeTheme === "dark";
      themeToggleBtn.setAttribute("aria-pressed", String(isDark));
      themeToggleBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
      );
    }

    syncThemeButtonState();

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
        const nextTheme = getNextTheme(currentTheme);
        document.documentElement.setAttribute("data-theme", nextTheme);
        syncThemeButtonState();
        try {
          localStorage.setItem("byaparsutra_theme", nextTheme);
        } catch (e) {
          // Ignore storage errors
        }
      });
    }

    // 6. Mobile Navigation Drawer
    const mobileMenuBtn = document.getElementById("mobile-menu-toggle");
    const mobileDrawer = document.getElementById("mobile-drawer");

    function openMobileMenu() {
      if (!mobileMenuBtn || !mobileDrawer) return;
      mobileDrawer.hidden = false;
      requestAnimationFrame(() => {
        mobileDrawer.classList.add("is-open");
      });
      mobileMenuBtn.setAttribute("aria-expanded", "true");
      mobileMenuBtn.setAttribute("aria-label", "Close navigation menu");
    }

    function closeMobileMenu() {
      if (!mobileMenuBtn || !mobileDrawer) return;
      mobileDrawer.classList.remove("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileMenuBtn.setAttribute("aria-label", "Open navigation menu");
      setTimeout(() => {
        if (!mobileDrawer.classList.contains("is-open")) {
          mobileDrawer.hidden = true;
        }
      }, 240);
    }

    if (mobileLangBtn) {
      mobileLangBtn.addEventListener("click", () => {
        handleLanguageToggle();
        closeMobileMenu();
      });
    }

    if (mobileMenuBtn && mobileDrawer) {
      mobileMenuBtn.addEventListener("click", () => {
        const isOpen = mobileMenuBtn.getAttribute("aria-expanded") === "true";
        if (isOpen) {
          closeMobileMenu();
        } else {
          openMobileMenu();
        }
      });

      mobileDrawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && mobileMenuBtn.getAttribute("aria-expanded") === "true") {
          closeMobileMenu();
          mobileMenuBtn.focus();
        }
      });
    }

    // 7. Plan Selection -> Pre-select & Scroll to Contact Sales
    const salesPlanSelect = document.getElementById("sales-plan");
    const contactSalesSection = document.getElementById("contact-sales");
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.querySelectorAll("[data-choose-plan]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const plan = normalizePlanKey(btn.getAttribute("data-choose-plan"));
        if (salesPlanSelect) {
          salesPlanSelect.value = plan;
        }
        if (salesCycleSelect) {
          salesCycleSelect.value = activeCycle;
        }
        if (contactSalesSection) {
          contactSalesSection.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start",
          });
        }
        const nameInput = document.getElementById("sales-name");
        if (nameInput) {
          setTimeout(() => nameInput.focus({ preventScroll: true }), 250);
        }
      });
    });

    // 8. FAQ Accordion
    const faqTriggers = Array.from(document.querySelectorAll(".faq-trigger"));
    faqTriggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const isExpanded = trigger.getAttribute("aria-expanded") === "true";
        const targetId = trigger.getAttribute("aria-controls");
        const panel = targetId ? document.getElementById(targetId) : null;

        trigger.setAttribute("aria-expanded", String(!isExpanded));
        if (panel) {
          panel.hidden = isExpanded;
        }
      });
    });

    // 9. Sales Inquiry Form Validation & Direct Owner Inbox Delivery
    const salesForm = document.getElementById("sales-inquiry-form");
    const salesFeedback = document.getElementById("sales-feedback");
    const salesSubmitBtn = document.getElementById("sales-submit-btn");

    function renderSalesFeedback(formData) {
      if (!salesFeedback || !formData) return;
      salesFeedback.innerHTML = "";
      const p = document.createElement("p");
      if (formData.delivered) {
        p.textContent = getTranslation(currentLang, "sales_sent_prefix");
        salesFeedback.appendChild(p);
      } else {
        p.textContent = getTranslation(currentLang, "sales_send_error_prefix");
        const actionWrap = document.createElement("div");
        actionWrap.style.marginTop = "10px";
        const mailtoLink = document.createElement("a");
        mailtoLink.className = "text-link";
        mailtoLink.href = buildSalesMailtoHref(formData);
        mailtoLink.textContent = `${getTranslation(currentLang, "form_mailto_cta")} (${CONTACT_CONFIG.email})`;
        actionWrap.appendChild(mailtoLink);
        salesFeedback.appendChild(p);
        salesFeedback.appendChild(actionWrap);
      }
      salesFeedback.hidden = false;
    }

    function setFieldError(inputId, errorId, message) {
      const inputEl = document.getElementById(inputId);
      const errEl = document.getElementById(errorId);
      if (inputEl) {
        inputEl.setAttribute("aria-invalid", message ? "true" : "false");
      }
      if (errEl) {
        errEl.textContent = message || "";
      }
    }

    if (salesForm) {
      salesForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const formData = {
          plan: document.getElementById("sales-plan")?.value || "business",
          cycle: document.getElementById("sales-cycle")?.value || activeCycle,
          name: document.getElementById("sales-name")?.value || "",
          business: document.getElementById("sales-business")?.value || "",
          email: document.getElementById("sales-email")?.value || "",
          phone: document.getElementById("sales-phone")?.value || "",
          message: document.getElementById("sales-message")?.value || "",
        };

        const result = validateSalesInquiryForm(formData, currentLang);

        setFieldError("sales-name", "sales-error-name", result.errors.name || "");
        setFieldError("sales-email", "sales-error-email", result.errors.email || "");
        setFieldError("sales-phone", "sales-error-phone", result.errors.phone || "");
        setFieldError("sales-message", "sales-error-message", result.errors.message || "");

        if (!result.valid) {
          lastSubmittedSalesData = null;
          if (salesFeedback) salesFeedback.hidden = true;
          return;
        }

        if (salesSubmitBtn) {
          salesSubmitBtn.disabled = true;
          salesSubmitBtn.textContent = getTranslation(currentLang, "sales_sending");
        }

        let delivered = false;
        try {
          if (window.ByaparsutraInbox && typeof window.ByaparsutraInbox.submitPublicInquiry === "function") {
            await window.ByaparsutraInbox.submitPublicInquiry({
              source: "pricing",
              ...formData,
            });
            delivered = true;
          }
        } catch (err) {
          console.error("Sales inquiry delivery error:", err);
        } finally {
          if (salesSubmitBtn) {
            salesSubmitBtn.disabled = false;
            salesSubmitBtn.textContent = getTranslation(currentLang, "sales_submit");
          }
        }

        lastSubmittedSalesData = { ...formData, delivered };
        renderSalesFeedback(lastSubmittedSalesData);
        if (delivered) {
          salesForm.reset();
        }
      });
    }

    // 10. Scroll Reveal & Back-to-top
    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    if (!prefersReducedMotion && "IntersectionObserver" in window && revealEls.length > 0) {
      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.95) {
          el.classList.add("is-pending");
        }
      });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.remove("is-pending");
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
      );

      revealEls.forEach((el) => observer.observe(el));
    }

    const backToTopBtn = document.getElementById("back-to-top");
    function updateBackToTopVisibility() {
      if (!backToTopBtn) return;
      const shouldShow = window.scrollY > 360;
      backToTopBtn.hidden = false;
      backToTopBtn.classList.toggle("is-visible", shouldShow);
    }

    if (backToTopBtn) {
      window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
      updateBackToTopVisibility();
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      });
    }
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    ERP_LOGIN_URL,
    CONTACT_CONFIG,
    PRICING_CONFIG,
    PRICING_TRANSLATIONS,
    resolveLoginUrl,
    getNextTheme,
    getNextLang,
    getTranslation,
    getBillingCycleCopy,
    normalizePlanKey,
    validateSalesInquiryForm,
    buildSalesMailtoHref,
  };
}
