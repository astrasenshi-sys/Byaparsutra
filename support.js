/**
 * BYAPARSUTRA (व्यापारसूत्र) — Support Center & Prebuilt FAQ Chatbot
 * Standalone Vanilla JavaScript (no external dependencies or live AI APIs).
 */

/* ==========================================================================
   1. CONFIGURATION (Edit contact details before deploying)
   ========================================================================== */

const ERP_LOGIN_URL = "https://app.byaparsutra.cv";

const SUPPORT_CONFIG = {
  email: "contact@byaparsutra.qzz.io",
  emailAddressForMailto: "contact@byaparsutra.qzz.io",
  phone: "+977-9707488977",
  phoneHref: "tel:+9779707488977",
  whatsappNumber: "", // Optional: set e.g. "+977-98XXXXXXXX" when WhatsApp support is active
  businessHoursEn: "", // Optional: set e.g. "Sun–Fri, 10:00 AM – 6:00 PM NPT"
  businessHoursNe: "", // Optional: set Nepali hours string
  addressEn: "Lekebeshi-4, Surkhet, Nepal",
  addressNe: "लेकबेशी-४, सुर्खेत, नेपाल",
};

const UNKNOWN_FALLBACK = {
  en: "I couldn't find a verified answer to your question. Please contact BYAPARSUTRA Support for assistance.",
  ne: "तपाईंको प्रश्नको प्रमाणित उत्तर भेटिएन। कृपया BYAPARSUTRA Support मा सम्पर्क गर्नुहोस्।",
};

/* ==========================================================================
   2. UI TRANSLATIONS (English / नेपाली)
   ========================================================================== */

const SUPPORT_TRANSLATIONS = {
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

    sup_kicker: "BYAPARSUTRA Support Center · व्यापारसूत्र सहयोग केन्द्र",
    sup_title: "How can we help you?",
    sup_title_alt: "हामी तपाईंलाई कसरी सहयोग गर्न सक्छौँ?",
    sup_subtitle:
      "Search verified step-by-step guides, POS billing instructions, stock workflows, and bilingual answers—or open the FAQ Support Assistant anytime.",
    sup_search_label: "Search BYAPARSUTRA help articles",
    sup_search_ph: "Search e.g. invoice, barcode, udhaar, password, उधारो...",
    sup_search_btn: "Search",
    sup_popular_lbl: "Popular questions:",
    sup_meta_bilingual: "English & नेपाली",
    sup_open_bot_link: "Open Support Assistant",

    cat_kicker: "Browse by Topic",
    cat_title: "Help Categories",
    cat_subtitle: "Select any module below to jump straight to its verified articles and procedures.",
    cat_articles_unit: "articles",

    guides_kicker: "Step-by-Step Walkthroughs",
    guides_title: "Popular Guides",
    guides_subtitle:
      "Practical counter, stock, barcode, credit, and reporting procedures. Expand any card to follow every step.",
    guides_steps_lbl: "Steps",

    faq_kicker: "Knowledge Base",
    faq_title: "Frequently Asked Questions",
    faq_subtitle:
      "Powered by the same verified bilingual dataset as our Support Assistant—filter by category or search keywords in English or नेपाली.",
    faq_filter_ph: "Filter FAQs by keyword in English or नेपाली...",
    faq_all_categories: "All Topics",
    faq_showing_prefix: "Showing",
    faq_of: "of",
    faq_questions_unit: "verified FAQs",
    faq_related_lbl: "Related:",
    faq_ask_bot: "Open in Assistant",
    faq_no_results: "No matching articles were found in the local FAQ dataset.",
    faq_reset_filter: "Show All FAQs",

    cs_kicker: "Direct Channels",
    cs_title: "Contact Support",
    cs_subtitle:
      "Need onboarding help, account guidance, or seller assistance? Reach out through our configured channels below.",
    cs_wa_title: "WhatsApp Support",
    cs_wa_desc: "Quick messaging channel for shop counter questions when enabled.",
    cs_wa_cta: "Message on WhatsApp",
    cs_wa_unconfigured: "WhatsApp number not configured yet (editable in support.js).",
    cs_email_title: "Email Support",
    cs_email_desc: "Send account requests, billing questions, or detailed setup inquiries.",
    cs_email_cta: "Send Email",
    cs_hours_title: "Business Hours",
    cs_hours_desc: "Standard support response window configured by the BYAPARSUTRA team.",
    cs_hours_unconfigured: "Business hours not configured yet (editable in support.js).",
    cs_seller_title: "Contact Seller",
    cs_seller_desc: "Reach the BYAPARSUTRA office for onboarding, demos, or custom plans.",
    cs_seller_cta: "Call Seller",
    cs_unconfigured_action: "Channel unavailable",

    tk_kicker: "Support Request Form",
    tk_title: "Submit a Support Ticket",
    tk_desc:
      "Send an issue report or onboarding question directly to the BYAPARSUTRA Owner Inbox so our team can review and respond.",
    tk_notice_title: "Direct Owner Inbox Delivery",
    tk_notice_body:
      "Tickets submitted here are stored safely in the locked BYAPARSUTRA Owner Inbox. For urgent assistance, you can also use Email Support or Contact Seller above.",
    tk_alt_link: "View Contact Support Channels",
    tk_lbl_name: "Customer Name",
    tk_ph_name: "e.g. Sita Adhikari",
    tk_lbl_email: "Email Address",
    tk_ph_email: "name@business.com",
    tk_lbl_subject: "Subject",
    tk_ph_subject: "Brief summary of the issue",
    tk_lbl_category: "Issue Category",
    tk_lbl_desc: "Problem Description",
    tk_ph_desc: "Describe what happened, steps taken, and any message shown...",
    tk_form_note: "Delivered directly to the locked BYAPARSUTRA Owner Inbox.",
    tk_submit: "Send Support Ticket",
    tk_sending: "Sending...",

    err_tk_name: "Please enter your name (at least 2 characters).",
    err_tk_email: "Please enter a valid email address.",
    err_tk_subject: "Please enter a short subject (at least 4 characters).",
    err_tk_desc: "Please describe your issue (at least 12 characters).",
    tk_demo_ready:
      "Ticket preview validated locally. This static site does not store or submit tickets because the live support backend is not connected yet. Please use Contact Support above or send this draft via Email:",
    tk_sent_prefix:
      "Thank you! Your support ticket has been delivered directly to the BYAPARSUTRA Owner Inbox.",
    tk_send_error_prefix:
      "Could not save your ticket online right now. Please use Contact Support above or send this draft via Email:",
    tk_mailto_cta: "Send Draft via Email App",

    cta_kicker: "BYAPARSUTRA ERP · व्यापारसूत्र",
    cta_title: "Ready to manage your business counter?",
    cta_subtitle: "Log in to your BYAPARSUTRA workspace or review plans and capabilities.",
    cta_button: "Login to BYAPARSUTRA",
    cta_view_pricing: "View Pricing Plans",

    footer_desc:
      "व्यापार व्यवस्थापन प्रणाली — Modern, organized ERP software for sales, inventory, billing, and credit management in Nepal.",
    footer_quick: "Quick Links",
    footer_help_topics: "Support Sections",
    footer_contact: "Contact",
    footer_owner_inbox: "Owner Inbox (Locked)",
    footer_rights: "All rights reserved.",
    footer_tagline: "व्यापार व्यवस्थापन प्रणाली",

    bot_name: "BYAPARSUTRA Support Assistant",
    bot_subtitle: "Your Business Help Companion",
    bot_launcher: "Help Assistant",
    bot_clear: "Clear conversation",
    bot_clear_aria: "Clear conversation",
    bot_close_aria: "Close Support Assistant",
    bot_input_label: "Ask a help question",
    bot_input_ph: "Ask in English or नेपाली...",
    bot_send_aria: "Send message",
    bot_welcome:
      "Namaste! I am the BYAPARSUTRA Support Assistant. I answer questions from our verified local FAQ knowledge base (no access to live shop or customer records). Ask about POS billing, stock, barcodes, warranty, udhaar credit, staff roles, or plans.",
    bot_related_lbl: "Related questions:",
    bot_contact_cta: "Contact Support",
    bot_view_in_faq: "View in FAQ",
    bot_search_matches_hdr: "Verified search matches",
    bot_search_no_match: "No verified FAQ matched your query.",
    bot_ask_assistant_cta: "Ask Support Assistant",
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

    sup_kicker: "BYAPARSUTRA सहयोग केन्द्र · Support Center",
    sup_title: "हामी तपाईंलाई कसरी सहयोग गर्न सक्छौँ?",
    sup_title_alt: "How can we help you?",
    sup_subtitle:
      "POS बिलिङ, स्टक, बारकोड, वारेन्टी र उधारो सम्बन्धी प्रमाणित गाइडहरू खोज्नुहोस्—वा जुनसुकै बेला FAQ सहयोग सहायक खोल्नुहोस्।",
    sup_search_label: "BYAPARSUTRA सहयोग लेखहरू खोज्नुहोस्",
    sup_search_ph: "खोज्नुहोस् जस्तै: बिल, बारकोड, उधारो, पासवर्ड, stock...",
    sup_search_btn: "खोज्नुहोस्",
    sup_popular_lbl: "लोकप्रिय प्रश्नहरू:",
    sup_meta_bilingual: "नेपाली र English",
    sup_open_bot_link: "सहयोग सहायक खोल्नुहोस्",

    cat_kicker: "विषय अनुसार हेर्नुहोस्",
    cat_title: "सहयोग वर्गहरू",
    cat_subtitle: "सम्बन्धित लेख र कार्यविधिहरू सिधै हेर्न तलको कुनै पनि वर्ग छान्नुहोस्।",
    cat_articles_unit: "लेखहरू",

    guides_kicker: "चरणबद्ध कार्यविधि",
    guides_title: "लोकप्रिय गाइडहरू",
    guides_subtitle:
      "बिल काट्ने, सामान थप्ने, स्टक मिलाउने, उधारो र रिपोर्ट बनाउने सरल चरणहरू। पूरा विवरण हेर्न कार्डमा क्लिक गर्नुहोस्।",
    guides_steps_lbl: "चरणहरू",

    faq_kicker: "ज्ञान आधार (Knowledge Base)",
    faq_title: "बारम्बार सोधिने प्रश्नहरू",
    faq_subtitle:
      "हाम्रो सहयोग सहायकले प्रयोग गर्ने एउटै प्रमाणित डेटासेट—नेपाली वा अङ्ग्रेजी शब्द वा वर्गअनुसार खोज्नुहोस्।",
    faq_filter_ph: "नेपाली वा अङ्ग्रेजी शब्दले FAQ खोज्नुहोस्...",
    faq_all_categories: "सबै विषय",
    faq_showing_prefix: "प्रदर्शित:",
    faq_of: "/",
    faq_questions_unit: "प्रमाणित प्रश्नोत्तर",
    faq_related_lbl: "सम्बन्धित:",
    faq_ask_bot: "सहायकमा खोल्नुहोस्",
    faq_no_results: "स्थानीय FAQ ज्ञान आधारमा मिल्दो लेख भेटिएन।",
    faq_reset_filter: "सबै प्रश्न देखाउनुहोस्",

    cs_kicker: "प्रत्यक्ष सम्पर्क माध्यम",
    cs_title: "सहायता सम्पर्क (Contact Support)",
    cs_subtitle: "तालिम, खाता सेटअप वा बिक्रेता सहयोगका लागि तलका माध्यममार्फत सम्पर्क गर्नुहोस्।",
    cs_wa_title: "WhatsApp सहयोग",
    cs_wa_desc: "सक्रिय गरिएको अवस्थामा पसल काउन्टर सम्बन्धी छिटो सन्देश पठाउने माध्यम।",
    cs_wa_cta: "WhatsApp मा सन्देश पठाउनुहोस्",
    cs_wa_unconfigured: "WhatsApp नम्बर सेट गरिएको छैन (support.js बाट कन्फिगर गर्न मिल्छ)।",
    cs_email_title: "इमेल सहयोग",
    cs_email_desc: "खाता अनुरोध, बिलिङ प्रश्न वा विस्तृत सेटअप सहयोगका लागि इमेल पठाउनुहोस्।",
    cs_email_cta: "इमेल पठाउनुहोस्",
    cs_hours_title: "कार्यालय समय",
    cs_hours_desc: "BYAPARSUTRA टिमद्वारा निर्धारित नियमित सहयोग उपलब्ध समय।",
    cs_hours_unconfigured: "कार्यालय समय सेट गरिएको छैन (support.js मा कन्फिगर गर्न मिल्छ)।",
    cs_seller_title: "बिक्रेता सम्पर्क (Contact Seller)",
    cs_seller_desc: "डेमो, पसल सुरुवात र योजना जानकारीका लागि सिधै सम्पर्क गर्नुहोस्।",
    cs_seller_cta: "फोन गर्नुहोस्",
    cs_unconfigured_action: "माध्यम उपलब्ध छैन",

    tk_kicker: "सपोर्ट अनुरोध फारम",
    tk_title: "सपोर्ट टिकट पठाउनुहोस्",
    tk_desc:
      "आफ्नो समस्या वा सहयोग अनुरोध सिधै BYAPARSUTRA मालिक इनबक्स (Owner Inbox) मा पठाउनुहोस्।",
    tk_notice_title: "सिधै मालिक इनबक्समा पठाइने",
    tk_notice_body:
      "यहाँबाट पठाइएका टिकटहरू लक गरिएको BYAPARSUTRA मालिक इनबक्समा सुरक्षित रूपमा पुग्छन्। तुरुन्त सहयोगका लागि माथिको इमेल वा फोन पनि प्रयोग गर्न सक्नुहुन्छ।",
    tk_alt_link: "सम्पर्क माध्यमहरू हेर्नुहोस्",
    tk_lbl_name: "ग्राहकको नाम",
    tk_ph_name: "जस्तै: सीता अधिकारी",
    tk_lbl_email: "इमेल ठेगाना",
    tk_ph_email: "name@business.com",
    tk_lbl_subject: "विषय",
    tk_ph_subject: "समस्याको छोटो शीर्षक",
    tk_lbl_category: "समस्या वर्ग",
    tk_lbl_desc: "समस्याको विवरण",
    tk_ph_desc: "के भयो, कुन चरणमा समस्या देखियो र स्क्रिनमा देखिएको सन्देश लेख्नुहोस्...",
    tk_form_note: "तपाईंको टिकट सिधै लक गरिएको BYAPARSUTRA मालिक इनबक्समा पठाइनेछ।",
    tk_submit: "सपोर्ट टिकट पठाउनुहोस्",
    tk_sending: "पठाउँदै छ...",

    err_tk_name: "कृपया कम्तीमा २ अक्षरको नाम लेख्नुहोस्।",
    err_tk_email: "कृपया मान्य इमेल ठेगाना लेख्नुहोस्।",
    err_tk_subject: "कृपया कम्तीमा ४ अक्षरको विषय लेख्नुहोस्।",
    err_tk_desc: "कृपया कम्तीमा १२ अक्षरको समस्या विवरण लेख्नुहोस्।",
    tk_demo_ready:
      "टिकट विवरण स्थानीय रूपमा प्रमाणित भयो। प्रत्यक्ष सपोर्ट ब्याकएन्ड नजोडिएकाले यो टिकट सर्भरमा पठाइएको वा सुरक्षित गरिएको छैन। सहयोगका लागि माथिको Contact Support वा इमेल प्रयोग गर्नुहोस्:",
    tk_sent_prefix:
      "धन्यवाद! तपाईंको सपोर्ट टिकट सिधै BYAPARSUTRA मालिक इनबक्स (Owner Inbox) मा सुरक्षित रूपमा पठाइयो।",
    tk_send_error_prefix:
      "अहिले अनलाइन टिकट पठाउन सकिएन। कृपया माथिको Contact Support वा इमेल एप प्रयोग गर्नुहोस्:",
    tk_mailto_cta: "इमेल एपमा मस्यौदा खोल्नुहोस्",

    cta_kicker: "BYAPARSUTRA ERP · व्यापारसूत्र",
    cta_title: "के तपाईं आफ्नो व्यापार काउन्टर व्यवस्थित गर्न तयार हुनुहुन्छ?",
    cta_subtitle: "आफ्नो BYAPARSUTRA प्रणालीमा लगइन गर्नुहोस् वा मूल्य योजना हेर्नुहोस्।",
    cta_button: "BYAPARSUTRA मा लगइन गर्नुहोस्",
    cta_view_pricing: "मूल्य योजना हेर्नुहोस्",

    footer_desc:
      "व्यापार व्यवस्थापन प्रणाली — नेपालका व्यापारका लागि बिक्री, स्टक, बिलिङ र उधारो व्यवस्थापन गर्ने आधुनिक ERP प्रणाली।",
    footer_quick: "छिटो लिङ्कहरू",
    footer_help_topics: "सहयोग खण्डहरू",
    footer_contact: "सम्पर्क",
    footer_owner_inbox: "मालिक इनबक्स (लक गरिएको)",
    footer_rights: "सर्वाधिकार सुरक्षित।",
    footer_tagline: "व्यापार व्यवस्थापन प्रणाली",

    bot_name: "BYAPARSUTRA सहयोग सहायक",
    bot_subtitle: "तपाईंको व्यापार सहायता साथी",
    bot_launcher: "सहयोग सहायक",
    bot_clear: "वार्तालाप खाली गर्नुहोस्",
    bot_clear_aria: "वार्तालाप खाली गर्नुहोस्",
    bot_close_aria: "सहयोग सहायक बन्द गर्नुहोस्",
    bot_input_label: "सहायता प्रश्न सोध्नुहोस्",
    bot_input_ph: "नेपाली वा अङ्ग्रेजीमा सोध्नुहोस्...",
    bot_send_aria: "सन्देश पठाउनुहोस्",
    bot_welcome:
      "नमस्ते! म BYAPARSUTRA सहयोग सहायक हुँ। म हाम्रो प्रमाणित स्थानीय FAQ ज्ञान आधारबाट उत्तर दिन्छु (यहाँ पसल वा ग्राहकको निजी डेटा पहुँच हुँदैन)। बिलिङ, स्टक, बारकोड, वारेन्टी, उधारो, कर्मचारी वा योजनाबारे सोध्नुहोस्।",
    bot_related_lbl: "सम्बन्धित प्रश्नहरू:",
    bot_contact_cta: "सपोर्टमा सम्पर्क गर्नुहोस्",
    bot_view_in_faq: "FAQ मा हेर्नुहोस्",
    bot_search_matches_hdr: "प्रमाणित खोज नतिजा",
    bot_search_no_match: "तपाईंको खोजसँग मिल्दो प्रमाणित FAQ भेटिएन।",
    bot_ask_assistant_cta: "सहयोग सहायकलाई सोध्नुहोस्",
  },
};

/* ==========================================================================
   3. HELP CATEGORIES (10 MODULES) & POPULAR GUIDES (8 GUIDES)
   ========================================================================== */

const HELP_CATEGORIES = [
  {
    id: "getting_started",
    titleEn: "Getting Started",
    titleNe: "सुरुवात गर्ने तरिका",
    descEn: "Platform overview, account onboarding, login access, and small-shop setup.",
    descNe: "प्रणाली परिचय, खाता सुरुवात, लगइन र साना पसल सेटअप।",
    icon: "rocket",
  },
  {
    id: "pos_billing",
    titleEn: "POS & Billing",
    titleNe: "POS र बिलिङ",
    descEn: "Sales invoices, line items, discounts, cash/QR payments, printing, and returns.",
    descNe: "बिक्री बिल, सामान थप्ने, छुट, नगद/QR भुक्तानी र बिल प्रिन्ट।",
    icon: "receipt",
  },
  {
    id: "inventory",
    titleEn: "Inventory Management",
    titleNe: "स्टक व्यवस्थापन",
    descEn: "Adding products, stock adjustments, warehouses, transfers, and low-stock alerts.",
    descNe: "सामान थप्ने, स्टक अद्यावधिक, गोदाम स्थानान्तरण र न्यून स्टक।",
    icon: "boxes",
  },
  {
    id: "products_barcode",
    titleEn: "Products & Barcode",
    titleNe: "प्रोडक्ट र बारकोड",
    descEn: "Scanner setup, manual SKU/barcode entry, IMEI/serial tracking, and labels.",
    descNe: "बारकोड स्क्यानर, म्यानुअल कोड, IMEI/सिरियल र लेबल प्रिन्ट।",
    icon: "barcode",
  },
  {
    id: "staff_permissions",
    titleEn: "Staff & Permissions",
    titleNe: "कर्मचारी र अनुमति",
    descEn: "Adding counter staff, role permissions, Owner vs Super Admin access, and deactivation.",
    descNe: "कर्मचारी खाता, भूमिका अनुमति, र पहुँच नियन्त्रण।",
    icon: "users",
  },
  {
    id: "warranty",
    titleEn: "Warranty & Serial Numbers",
    titleNe: "वारेन्टी र सिरियल नम्बर",
    descEn: "Assigning warranty periods, start dates, optional coverage, and record lookup.",
    descNe: "वारेन्टी थप्ने, सुरु मिति, र सिरियल अभिलेख जाँच।",
    icon: "shield",
  },
  {
    id: "credit_udhaar",
    titleEn: "Credit / Udhaar",
    titleNe: "उधारो (Credit) खाता",
    descEn: "Recording party credit sales, partial collections, balances, and statements.",
    descNe: "ग्राहक उधारो दर्ता, आंशिक भुक्तानी र खाता विवरण।",
    icon: "ledger",
  },
  {
    id: "reports_accounting",
    titleEn: "Reports & Accounting",
    titleNe: "रिपोर्ट र लेखा",
    descEn: "Daily sales, monthly summaries, gross profit tracking, history, and exports.",
    descNe: "दैनिक बिक्री, मासिक प्रतिवेदन, नाफा र इतिहास जाँच।",
    icon: "chart",
  },
  {
    id: "account_security",
    titleEn: "Account & Security",
    titleNe: "खाता र सुरक्षा",
    descEn: "Password updates, forgot-password help, lockouts, safe logout, and backups.",
    descNe: "पासवर्ड परिवर्तन, बिर्सेको पासवर्ड, सुरक्षित लगआउट र ब्याकअप।",
    icon: "lock",
  },
  {
    id: "subscription_renewal",
    titleEn: "Subscription & Renewal",
    titleNe: "सदस्यता र नवीकरण",
    descEn: "Starter/Business/Enterprise plans, renewal process, expiry rules, and tech help.",
    descNe: "उपलब्ध योजना, खरिद/नवीकरण र प्राविधिक सहयोग।",
    icon: "card",
  },
];

const POPULAR_GUIDES = [
  {
    id: "guide_first_invoice",
    category: "pos_billing",
    titleEn: "How to create your first invoice",
    titleNe: "पहिलो बिक्री बिल (Invoice) कसरी बनाउने",
    summaryEn: "Open POS Billing, add products by search or barcode, select payment mode, and save.",
    summaryNe: "POS बिलिङ खोलेर सामान छान्नुहोस्, भुक्तानी माध्यम राख्नुहोस् र बिल सुरक्षित गर्नुहोस्।",
    stepsEn: [
      "Sign in at https://app.byaparsutra.cv and open POS / Billing from the main menu.",
      "Search by product name or scan its barcode to add items to the current bill.",
      "Adjust quantity or apply an authorized line/invoice discount if applicable.",
      "Choose customer type (walk-in or saved party for credit/udhaar) and payment mode (Cash, Bank/QR, or Credit).",
      "Confirm the total and save or print the invoice receipt.",
    ],
    stepsNe: [
      "https://app.byaparsutra.cv मा लगइन गरी मुख्य मेनुबाट POS / Billing खोल्नुहोस्।",
      "सामानको नाम खोज्नुहोस् वा बारकोड स्क्यान गरी बिलमा थप्नुहोस्।",
      "आवश्यक परे परिमाण (Quantity) मिलाउनुहोस् वा छुट (Discount) लागू गर्नुहोस्।",
      "ग्राहक छान्नुहोस् (नगद ग्राहक वा उधारो पार्टी) र भुक्तानी माध्यम (नगद, बैंक/QR, वा उधारो) चयन गर्नुहोस्।",
      "जम्मा रकम जाँच गरी बिल सुरक्षित वा प्रिन्ट गर्नुहोस्।",
    ],
  },
  {
    id: "guide_add_products",
    category: "inventory",
    titleEn: "How to add products",
    titleNe: "नयाँ सामान (Products) कसरी थप्ने",
    summaryEn: "Create catalog items with SKU/barcode, unit, cost price, selling price, and opening stock.",
    summaryNe: "नाम, SKU/बारकोड, खरिद मूल्य, बिक्री मूल्य र सुरुवाती स्टक सहित सामान दर्ता गर्नुहोस्।",
    stepsEn: [
      "Open Products / Inventory in your BYAPARSUTRA workspace.",
      "Click Add Product and enter the product name, category, and measurement unit (e.g., pcs, box, kg).",
      "Enter a unique SKU or barcode number (scan directly or type manually).",
      "Set purchase price, selling price, and low-stock alert threshold.",
      "Add opening stock quantity if stock is already on hand and save the item.",
    ],
    stepsNe: [
      "BYAPARSUTRA भित्र Products / Inventory खण्ड खोल्नुहोस्।",
      "Add Product मा क्लिक गरी सामानको नाम, वर्ग र एकाइ (थान, बक्स, केजी) लेख्नुहोस्।",
      "विशिष्ट SKU वा बारकोड नम्बर राख्नुहोस् (स्क्यान वा टाइप गरेर)।",
      "खरिद मूल्य, बिक्री मूल्य र न्यून स्टक चेतावनी सीमा (Low-stock threshold) तोक्नुहोस्।",
      "पसलमा पहिलेदेखि भएको सुरुवाती स्टक प्रविष्ट गरी सुरक्षित गर्नुहोस्।",
    ],
  },
  {
    id: "guide_manage_stock",
    category: "inventory",
    titleEn: "How to manage stock",
    titleNe: "दैनिक स्टक व्यवस्थापन कसरी गर्ने",
    summaryEn: "Keep counts accurate with purchase entries, stock adjustments, and warehouse transfers.",
    summaryNe: "खरिद प्रविष्टि, स्टक समायोजन र शाखा/गोदाम स्थानान्तरणमार्फत स्टक दुरुस्त राख्नुहोस्।",
    stepsEn: [
      "Record supplier purchases in the Purchase module so stock increases automatically with supplier cost history.",
      "Monitor the Inventory Stock list for items approaching their low-stock warning threshold.",
      "Use Stock Adjustment (with a clear reason note) only for damaged, expired, or physically audited variances.",
      "For multi-branch setups (Enterprise tier), use Stock Transfer to move quantities between branches or godowns.",
    ],
    stepsNe: [
      "आपूर्तिकर्ताबाट सामान आएपछि Purchase खण्डमा प्रविष्टि गर्नुहोस्, जसले स्टक र खरिद मूल्य स्वतः अद्यावधिक गर्छ।",
      "न्यून स्टक चेतावनी सीमा नजिक पुगेका सामानहरू Inventory सूचीमा नियमित हेर्नुहोस्।",
      "बिग्रिएको, म्याद नाघेको वा भौतिक गणना फरक पर्दा मात्र कारण उल्लेख गरी Stock Adjustment गर्नुहोस्।",
      "बहु-शाखा वा गोदाम भएमा (Enterprise योजना), Stock Transfer बाट सामान सार्नुहोस्।",
    ],
  },
  {
    id: "guide_add_staff",
    category: "staff_permissions",
    titleEn: "How to add staff",
    titleNe: "कर्मचारी (Staff) कसरी थप्ने",
    summaryEn: "Create role-based accounts for cashiers and managers with controlled module access.",
    summaryNe: "क्यासियर र म्यानेजरका लागि भूमिका अनुसारको पहुँच सहित कर्मचारी खाता बनाउनुहोस्।",
    stepsEn: [
      "Log in as the Shop Owner or Super Admin and navigate to Staff / Users & Permissions.",
      "Select Add Staff and fill in the staff member's name, login identifier, and assigned branch/shop.",
      "Choose a role preset or toggle specific permissions (e.g., allow POS billing while restricting cost/profit reports).",
      "Set initial credentials securely and share login instructions so the staff member can sign in.",
    ],
    stepsNe: [
      "Shop Owner वा Super Admin को रूपमा लगइन गरी Staff / Users & Permissions मा जानुहोस्।",
      "Add Staff थिचेर कर्मचारीको नाम, लगइन विवरण र सम्बन्धित पसल/शाखा भर्नुहोस्।",
      "भूमिका वा विशेष अनुमति छान्नुहोस् (जस्तै: बिल काट्न दिने तर नाफा वा खरिद लागत लुकाउने)।",
      "सुरुवाती पासवर्ड सुरक्षित रूपमा सेट गरी कर्मचारीलाई लगइन विवरण दिनुहोस्।",
    ],
  },
  {
    id: "guide_customer_credit",
    category: "credit_udhaar",
    titleEn: "How to manage customer credit",
    titleNe: "ग्राहकको उधारो (Credit / Udhaar) कसरी व्यवस्थापन गर्ने",
    summaryEn: "Link credit bills to customer ledgers and record partial or full collections cleanly.",
    summaryNe: "उधारो बिललाई ग्राहक खातामा जोड्नुहोस् र आंशिक वा पूरा असुली प्रविष्ट गर्नुहोस्।",
    stepsEn: [
      "Ensure the customer profile exists in Customers / Credit Parties before issuing a credit invoice.",
      "In POS Billing, select that customer and record the unpaid or partially paid balance as Credit / Udhaar.",
      "When the customer returns to pay, open their ledger and click Receive / Record Payment.",
      "Enter the received amount and payment mode (Cash or Bank/QR) to update the remaining balance immediately.",
    ],
    stepsNe: [
      "उधारो बिल काट्नुअघि ग्राहकको नाम Customers / Credit Parties मा दर्ता भएको निश्चित गर्नुहोस्।",
      "POS बिलिङमा उक्त ग्राहक छान्नुहोस् र नतिरेको वा बाँकी रकम Credit / Udhaar मा राख्नुहोस्।",
      "ग्राहकले पछि पैसा बुझाउँदा तिनको खाता खोली Receive / Record Payment मा क्लिक गर्नुहोस्।",
      "प्राप्त रकम र माध्यम (नगद वा बैंक/QR) प्रविष्ट गरेपछि बाँकी उधारो स्वतः घट्छ।",
    ],
  },
  {
    id: "guide_generate_reports",
    category: "reports_accounting",
    titleEn: "How to generate reports",
    titleNe: "बिक्री र व्यापार प्रतिवेदन (Reports) कसरी हेर्ने",
    summaryEn: "Filter daily sales, monthly revenue, purchase history, and gross margin summaries by date range.",
    summaryNe: "मिति अनुसार दैनिक बिक्री, मासिक आम्दानी, खरिद इतिहास र नाफा सारांश हेर्नुहोस्।",
    stepsEn: [
      "Open the Reports section from your BYAPARSUTRA navigation menu.",
      "Select the report view you need: Daily Sales Summary, Monthly Turnover, Purchase History, or Profit Overview.",
      "Pick a start date, end date, and shop/branch filter if applicable.",
      "Review payment splits (Cash, QR/Bank, Credit) and use available export or print controls in your workspace.",
    ],
    stepsNe: [
      "मुख्य मेनुबाट Reports खण्ड खोल्नुहोस्।",
      "आवश्यक रिपोर्ट छान्नुहोस्: दैनिक बिक्री, मासिक सारांश, खरिद इतिहास वा नाफा विवरण।",
      "सुरु मिति, अन्तिम मिति र शाखा (आवश्यक भए) छान्नुहोस्।",
      "नगद, बैंक/QR र उधारोको विभाजन हेर्नुहोस् र उपलब्ध Print वा Export विकल्प प्रयोग गर्नुहोस्।",
    ],
  },
  {
    id: "guide_warranty_records",
    category: "warranty",
    titleEn: "How to manage warranty records",
    titleNe: "वारेन्टी अभिलेख (Warranty Records) कसरी व्यवस्थापन गर्ने",
    summaryEn: "Attach serial/IMEI numbers and warranty terms during billing and look up claims later.",
    summaryNe: "बिल काट्दा सिरियल/IMEI नम्बर र वारेन्टी अवधि जोड्नुहोस् र पछि सजिलै खोज्नुहोस्।",
    stepsEn: [
      "Enable serial/IMEI or warranty tracking on eligible electronics/appliance products (Business & Enterprise tiers).",
      "During POS checkout, enter or scan the item's serial number/IMEI and confirm the warranty duration.",
      "Warranty coverage typically starts from the invoice sale date recorded on the bill.",
      "To verify a customer claim later, search by invoice number, customer name, or serial/IMEI in Warranty Records.",
    ],
    stepsNe: [
      "इलेक्ट्रोनिक्स वा उपकरणका सामानमा सिरियल/IMEI र वारेन्टी ट्र्याकिङ सक्षम गर्नुहोस् (Business र Enterprise योजना)।",
      "बिल काट्ने समयमा सामानको सिरियल नम्बर वा IMEI स्क्यान/टाइप गरी वारेन्टी अवधि पुष्टि गर्नुहोस्।",
      "वारेन्टी अवधि सामान्यतया बिक्री बिलको मितिबाट सुरु हुन्छ।",
      "पछि ग्राहक दाबी जाँच गर्न Warranty Records मा बिल नम्बर, ग्राहक नाम वा सिरियल/IMEI बाट खोज्नुहोस्।",
    ],
  },
  {
    id: "guide_barcode_scanning",
    category: "products_barcode",
    titleEn: "How to use barcode scanning",
    titleNe: "बारकोड स्क्यानिङ कसरी प्रयोग गर्ने",
    summaryEn: "Use USB or Bluetooth barcode scanners in keyboard-wedge mode or type codes manually.",
    summaryNe: "USB वा Bluetooth बारकोड स्क्यानर वा म्यानुअल कोड प्रविष्टि प्रयोग गरी छिटो बिलिङ गर्नुहोस्।",
    stepsEn: [
      "Assign unique barcode values to products under Products & Barcode (Business & Enterprise tiers).",
      "Connect your standard USB or Bluetooth barcode scanner (keyboard-wedge mode works out of the box in modern browsers).",
      "Place the cursor in the POS product search/barcode input field and scan the item label.",
      "If a label is damaged or unreadable, type the barcode digits or product name manually to add the item.",
    ],
    stepsNe: [
      "Products & Barcode खण्डमा प्रत्येक सामानलाई छुट्टै बारकोड नम्बर दिनुहोस् (Business र Enterprise योजना)।",
      "आफ्नो USB वा Bluetooth बारकोड स्क्यानर कम्प्युटरमा जोड्नुहोस् (सामान्य Keyboard-wedge स्क्यानर ब्राउजरमै चल्छ)।",
      "POS बिलिङको खोज वा बारकोड बाकसमा कर्सर राखेर लेबल स्क्यान गर्नुहोस्।",
      "लेबल च्यातिएको वा स्क्यान नभएको अवस्थामा बारकोड नम्बर वा सामानको नाम म्यानुअल रूपमा टाइप गर्न सकिन्छ।",
    ],
    plannedNoteEn: "Note: Camera-based mobile scanning enhancements depend on device browser permissions and workspace configuration.",
    plannedNoteNe: "नोट: मोबाइल क्यामेरा आधारित स्क्यानिङ उपकरणको ब्राउजर अनुमति र प्रणाली सेटअपमा निर्भर हुन्छ।",
  },
];

/* ==========================================================================
   4. COMPLETE SHARED PREBUILT FAQ KNOWLEDGE BASE (54 VERIFIED ENTRIES)
   ========================================================================== */

const FAQ_DATASET = [
  // --- A. Getting Started (6) ---
  {
    id: "gs_what",
    category: "getting_started",
    questionEn: "What is BYAPARSUTRA?",
    questionNe: "BYAPARSUTRA (व्यापारसूत्र) के हो?",
    answerEn:
      "BYAPARSUTRA (व्यापारसूत्र) is a Nepal-focused business management ERP platform designed to organize POS billing, product inventory, barcode/serial tracking, customer udhaar (credit), staff permissions, and business reports in one system.",
    answerNe:
      "BYAPARSUTRA (व्यापारसूत्र) नेपालका खुद्रा, थोक तथा बहु-शाखा व्यापारका लागि बनाइएको व्यापार व्यवस्थापन ERP प्रणाली हो। यसले बिलिङ (POS), स्टक व्यवस्थापन, बारकोड/वारेन्टी, ग्राहक उधारो, कर्मचारी अनुमति र प्रतिवेदन एउटै स्थानमा व्यवस्थित गर्छ।",
    stepsEn: [],
    stepsNe: [],
    keywordsEn: ["about", "erp", "software", "platform", "system", "overview", "nepal"],
    keywordsNe: ["परिचय", "के हो", "सफ्टवेयर", "व्यापारसूत्र", "प्रणाली"],
    relatedIds: ["gs_get_started", "gs_small_shops", "sub_plans"],
  },
  {
    id: "gs_create_account",
    category: "getting_started",
    questionEn: "How do I create an account?",
    questionNe: "नयाँ खाता (Account) कसरी बनाउने?",
    answerEn:
      "Shop accounts are provisioned through BYAPARSUTRA onboarding or your seller/administrator so your shop profile, plan tier, and primary Shop Owner credentials are configured safely.",
    answerNe:
      "पसलको मुख्य खाता BYAPARSUTRA अनबोर्डिङ वा बिक्रेता/एडमिनमार्फत तयार गरिन्छ ताकि तपाईंको पसल विवरण, योजना र Shop Owner पहुँच सुरक्षित रूपमा सेट होस्।",
    stepsEn: [
      "Visit the BYAPARSUTRA login portal at https://app.byaparsutra.cv to check if self-signup or invited access is enabled for your workspace.",
      "If you are setting up a new shop, contact the BYAPARSUTRA seller via Contact Support or request onboarding from the Pricing page.",
      "Once your Shop Owner account is activated, sign in and add your counter staff from Staff & Permissions.",
    ],
    stepsNe: [
      "https://app.byaparsutra.cv मा गई उपलब्ध लगइन वा खाता पहुँच जाँच गर्नुहोस्।",
      "नयाँ पसल दर्ता गर्न Contact Support वा मूल्य योजना पृष्ठबाट बिक्रेतासँग अनबोर्डिङ अनुरोध गर्नुहोस्।",
      "तपाईंको Shop Owner खाता सक्रिय भएपछि लगइन गरी अन्य कर्मचारी थप्न सक्नुहुन्छ।",
    ],
    keywordsEn: ["signup", "register", "new account", "onboarding", "open account"],
    keywordsNe: ["दर्ता", "खाता खोल्ने", "रजिस्टर", "नयाँ खाता"],
    relatedIds: ["gs_login", "gs_contact_seller", "sub_purchase"],
  },
  {
    id: "gs_login",
    category: "getting_started",
    questionEn: "How do I log in?",
    questionNe: "BYAPARSUTRA मा लगइन (Login) कसरी गर्ने?",
    answerEn: "You can sign in anytime using the Login button in the website header or footer, which opens the BYAPARSUTRA workspace.",
    answerNe: "वेबसाइटको माथिल्लो मेनु वा पुछारमा रहेको Login बटन थिचेर तपाईं सिधै BYAPARSUTRA प्रणालीमा लगइन गर्न सक्नुहुन्छ।",
    stepsEn: [
      "Open https://app.byaparsutra.cv in a modern desktop or mobile browser.",
      "Enter your registered email/username and password provided during onboarding.",
      "Click Sign In to access your assigned shop dashboard.",
    ],
    stepsNe: [
      "कम्प्युटर वा मोबाइल ब्राउजरमा https://app.byaparsutra.cv खोल्नुहोस्।",
      "आफ्नो दर्ता गरिएको इमेल/प्रयोगकर्ता नाम र पासवर्ड प्रविष्ट गर्नुहोस्।",
      "Sign In मा क्लिक गरी आफ्नो पसल ड्यासबोर्डमा प्रवेश गर्नुहोस्।",
    ],
    keywordsEn: ["sign in", "portal", "url", "login link", "access workspace"],
    keywordsNe: ["लगइन", "साइन इन", "खोल्ने", "प्रवेश"],
    relatedIds: ["gs_create_account", "sec_forgot_pw", "sec_locked"],
  },
  {
    id: "gs_get_started",
    category: "getting_started",
    questionEn: "How do I get started?",
    questionNe: "पसलको काम कसरी सुरु गर्ने (Get Started)?",
    answerEn: "Follow a simple 4-step sequence after signing in so your counter can bill accurately from day one.",
    answerNe: "लगइन गरिसकेपछि पहिलो दिनदेखि नै सही बिलिङ र स्टक हिसाब राख्न तलका ४ चरण अपनाउनुहोस्:",
    stepsEn: [
      "Verify your shop name, address, phone, and invoice settings in Business Settings.",
      "Add your initial products along with prices, units, and opening stock quantities.",
      "Create customer credit (udhaar) profiles for regular parties if you sell on credit.",
      "Open POS Billing to issue your first live invoice and verify the daily sales report.",
    ],
    stepsNe: [
      "Business Settings मा पसलको नाम, ठेगाना, फोन र बिल विवरण मिलाउनुहोस्।",
      "प्रमुख सामानहरू, बिक्री मूल्य र सुरुवाती स्टक प्रविष्ट गर्नुहोस्।",
      "उधारो कारोबार हुने नियमित ग्राहकहरूको खाता (Party) थप्नुहोस्।",
      "POS Billing बाट पहिलो बिल काट्नुहोस् र दैनिक बिक्री रिपोर्ट जाँच गर्नुहोस्।",
    ],
    keywordsEn: ["setup", "first steps", "quick start", "begin", "initial setup"],
    keywordsNe: ["सुरुवात", "सेटअप", "पहिलो चरण", "कसरी चलाउने"],
    relatedIds: ["gs_what", "inv_add_product", "pos_create_invoice"],
  },
  {
    id: "gs_small_shops",
    category: "getting_started",
    questionEn: "Is BYAPARSUTRA suitable for small shops?",
    questionNe: "के BYAPARSUTRA साना पसलहरूका लागि उपयुक्त छ?",
    answerEn:
      "Yes. Small single-counter retail shops (such as kirana, mobile accessories, stationery, hardware, or cosmetics counters) can start on the Starter (Free) tier for core POS billing, product stock tracking, and daily reports without needing complex enterprise modules.",
    answerNe:
      "हो, उपयुक्त छ। किराना, मोबाइल एसेसरिज, स्टेसनरी, हार्डवेयर वा कस्मेटिक जस्ता साना एकल-काउन्टर पसलहरूले Starter (निःशुल्क) योजनाबाट आधारभूत बिलिङ, स्टक व्यवस्थापन र दैनिक रिपोर्ट सजिलै सुरु गर्न सक्छन्।",
    stepsEn: [],
    stepsNe: [],
    keywordsEn: ["kirana", "retail", "single shop", "micro business", "small store", "starter"],
    keywordsNe: ["सानो पसल", "किराना", "खुद्रा", "एकल पसल", "स्टार्टर"],
    relatedIds: ["sub_plans", "gs_get_started", "pos_create_invoice"],
  },
  {
    id: "gs_contact_seller",
    category: "getting_started",
    questionEn: "How do I contact the seller?",
    questionNe: "बिक्रेता (Seller) सँग कसरी सम्पर्क गर्ने?",
    answerEn:
      "You can contact the BYAPARSUTRA seller directly using the configured email or phone details shown in the Contact Support section below, or submit an inquiry on the Pricing page.",
    answerNe:
      "तलको Contact Support खण्डमा दिइएको आधिकारिक इमेल वा फोन नम्बरमार्फत, वा मूल्य योजना (Pricing) पृष्ठको Sales फारममार्फत सिधै बिक्रेतासँग सम्पर्क गर्न सक्नुहुन्छ।",
    stepsEn: [
      "Scroll to Contact Support on this page to view configured phone, email, and office location details.",
      "Share your shop name, number of counters, and preferred plan tier when reaching out.",
    ],
    stepsNe: [
      "यसै पृष्ठको Contact Support खण्डमा गएर इमेल, फोन र कार्यालय ठेगाना हेर्नुहोस्।",
      "सम्पर्क गर्दा पसलको नाम, काउन्टर संख्या र आवश्यक योजना उल्लेख गर्नुहोस्।",
    ],
    keywordsEn: ["sales", "buy", "demo", "phone", "email", "surkhet", "seller"],
    keywordsNe: ["बिक्रेता", "सम्पर्क", "फोन", "इमेल", "सेल्स"],
    relatedIds: ["sub_purchase", "sub_tech_support", "gs_create_account"],
  },

  // --- B. POS & Billing (8) ---
  {
    id: "pos_create_invoice",
    category: "pos_billing",
    questionEn: "How do I create a sales invoice?",
    questionNe: "बिक्री बिल (Sales Invoice) कसरी बनाउने?",
    answerEn: "Create a sales invoice from the POS / Billing counter screen in a few quick steps.",
    answerNe: "POS / Billing स्क्रिनबाट केही सेकेन्डमै बिक्री बिल तयार गर्न सकिन्छ:",
    stepsEn: [
      "Open POS / Billing from the left navigation inside BYAPARSUTRA.",
      "Add one or more products by searching by name or scanning barcodes.",
      "Select the customer (Walk-in or a saved party) and review quantities and discounts.",
      "Select the payment mode (Cash, Bank/QR, or Credit) and save the invoice.",
    ],
    stepsNe: [
      "BYAPARSUTRA भित्र POS / Billing खण्ड खोल्नुहोस्।",
      "नाम खोजेर वा बारकोड स्क्यान गरेर सामानहरू बिलमा थप्नुहोस्।",
      "ग्राहक (नगद वा उधारो पार्टी), परिमाण र छुट जाँच गर्नुहोस्।",
      "भुक्तानी माध्यम (नगद, बैंक/QR, वा उधारो) छानी बिल सुरक्षित गर्नुहोस्।",
    ],
    keywordsEn: ["bill", "invoice", "checkout", "sell", "pos", "receipt", "billing"],
    keywordsNe: ["बिल", "बिक्री", "काउन्टर", "रसिद", "काट्ने"],
    relatedIds: ["pos_add_products", "pos_discounts", "pos_print"],
  },
  {
    id: "pos_add_products",
    category: "pos_billing",
    questionEn: "How do I add products to a bill?",
    questionNe: "बिलमा सामान (Products) कसरी थप्ने?",
    answerEn: "You can add items to the active bill either by typing the product name/SKU or scanning its barcode.",
    answerNe: "चालु बिलमा सामानको नाम/SKU खोजेर वा बारकोड स्क्यान गरेर सामान थप्न सकिन्छ।",
    stepsEn: [
      "Click the product search or barcode box at the top of the POS billing screen.",
      "Scan the product barcode or type part of the product name/SKU and select the matching item.",
      "Use the quantity (+) / (-) controls or type the exact quantity directly in the bill row.",
    ],
    stepsNe: [
      "POS बिलिङको माथिल्लो खोज/बारकोड बाकसमा क्लिक गर्नुहोस्।",
      "सामानको बारकोड स्क्यान गर्नुहोस् वा नाम/SKU टाइप गरी मिल्दो सामान छान्नुहोस्।",
      "बिलको पङ्क्तिमा परिमाण (+) / (-) वा सिधै संख्या मिलाउनुहोस्।",
    ],
    keywordsEn: ["add item", "cart", "line item", "quantity", "pos search"],
    keywordsNe: ["सामान थप्ने", "परिमाण", "बिलमा राख्ने"],
    relatedIds: ["pos_create_invoice", "pb_scan", "pb_manual"],
  },
  {
    id: "pos_discounts",
    category: "pos_billing",
    questionEn: "How do I apply discounts?",
    questionNe: "बिलमा छुट (Discount) कसरी दिने?",
    answerEn: "Discounts can be applied per item or on the overall bill subtotal, subject to your staff role permissions.",
    answerNe: "कर्मचारीको अनुमति अनुसार प्रत्येक सामानमा वा जम्मा बिल रकममा छुट लागू गर्न सकिन्छ।",
    stepsEn: [
      "Add the products to the POS bill.",
      "Enter a flat amount or percentage in the Discount field (item-level or invoice-level depending on your settings).",
      "Verify the updated Net Payable total before finalizing payment.",
    ],
    stepsNe: [
      "पहिले बिलमा आवश्यक सामानहरू थप्नुहोस्।",
      "छुट (Discount) कोठामा प्रतिशत (%) वा निश्चित रकम प्रविष्ट गर्नुहोस्।",
      "घटेको अन्तिम रकम जाँच गरी बिल पूरा गर्नुहोस्।",
    ],
    keywordsEn: ["discount", "offer", "percent", "concession", "price reduction"],
    keywordsNe: ["छुट", "डिस्काउन्ट", "घटाउने"],
    relatedIds: ["pos_create_invoice", "st_edit", "rep_profit"],
  },
  {
    id: "pos_cash",
    category: "pos_billing",
    questionEn: "How do I record cash payments?",
    questionNe: "नगद भुक्तानी (Cash Payment) कसरी दर्ता गर्ने?",
    answerEn: "Select Cash as the payment mode during POS checkout to mark the invoice paid immediately.",
    answerNe: "बिल सुरक्षित गर्नुअघि भुक्तानी माध्यममा 'नगद (Cash)' छान्नुहोस्।",
    stepsEn: [
      "Complete adding items to the POS bill and verify the payable amount.",
      "Choose Cash under Payment Mode and enter the amount received (to see change due if supported).",
      "Save the invoice so the cash collection appears in your daily cash report.",
    ],
    stepsNe: [
      "बिलमा सामान र जम्मा रकम जाँच गर्नुहोस्।",
      "भुक्तानी माध्यममा Cash छानी प्राप्त नगद रकम प्रविष्ट गर्नुहोस्।",
      "बिल सुरक्षित गर्नुहोस्—यो रकम दैनिक नगद रिपोर्टमा स्वतः जोडिन्छ।",
    ],
    keywordsEn: ["cash", "tender", "change", "paid", "counter payment"],
    keywordsNe: ["नगद", "क्यास", "भुक्तानी"],
    relatedIds: ["pos_bank_qr", "cr_record", "rep_daily"],
  },
  {
    id: "pos_bank_qr",
    category: "pos_billing",
    questionEn: "How do I record bank or QR payments?",
    questionNe: "बैंक वा क्यूआर (Bank / QR) भुक्तानी कसरी दर्ता गर्ने?",
    answerEn:
      "After confirming the customer's Fonepay, eSewa, Khalti, or bank transfer on your shop counter, record the payment mode as Bank / QR in the invoice.",
    answerNe:
      "ग्राहकले पसलको Fonepay, eSewa, Khalti वा बैंक खातामा रकम पठाएको पुष्टि भएपछि बिलमा भुक्तानी माध्यम 'Bank / QR' छान्नुहोस्।",
    stepsEn: [
      "Confirm the transfer notification on your shop QR terminal or mobile banking app.",
      "In POS checkout, select Bank / QR (or split payment if partially paid in cash).",
      "Optionally note the transaction reference in the remarks field and save the invoice.",
    ],
    stepsNe: [
      "आफ्नो पसलको QR टर्मिनल वा मोबाइल बैंकिङमा रकम प्राप्त भएको पक्का गर्नुहोस्।",
      "POS चेकआउटमा भुक्तानी माध्यम 'Bank / QR' छान्नुहोस्।",
      "आवश्यक परे कैफियत (Remarks) मा कारोबार सन्दर्भ नम्बर राखी बिल सुरक्षित गर्नुहोस्।",
    ],
    keywordsEn: ["qr", "fonepay", "esewa", "khalti", "bank transfer", "digital payment", "online pay"],
    keywordsNe: ["क्यूआर", "बैंक", "फोनपे", "ईसेवा", "डिजिटल भुक्तानी"],
    relatedIds: ["pos_cash", "pos_create_invoice", "rep_daily"],
  },
  {
    id: "pos_print",
    category: "pos_billing",
    questionEn: "Can I print invoices?",
    questionNe: "के बिल (Invoice) प्रिन्ट गर्न मिल्छ?",
    answerEn:
      "Yes. Saved invoices can be printed using your connected thermal receipt printer (e.g., 80mm/58mm) or A4/A5 office printer through the browser print view.",
    answerNe:
      "मिल्छ। सुरक्षित गरिएका बिलहरू ब्राउजर प्रिन्ट माध्यमबाट थर्मल रसिद प्रिन्टर (८०mm/५८mm) वा सामान्य A4/A5 प्रिन्टरबाट प्रिन्ट गर्न सकिन्छ।",
    stepsEn: [
      "Save the sales invoice or open an existing invoice from Sales History.",
      "Click Print Invoice to open the formatted print layout.",
      "Choose your configured thermal or standard printer in the browser print dialog.",
    ],
    stepsNe: [
      "बिक्री बिल सुरक्षित गर्नुहोस् वा Sales History बाट पुरानो बिल खोल्नुहोस्।",
      "Print Invoice बटनमा क्लिक गर्नुहोस्।",
      "ब्राउजर प्रिन्ट विन्डोमा आफ्नो थर्मल वा सामान्य प्रिन्टर छानी प्रिन्ट गर्नुहोस्।",
    ],
    keywordsEn: ["print", "thermal", "printer", "80mm", "a4", "receipt", "bill print"],
    keywordsNe: ["प्रिन्ट", "रसिद", "थर्मल", "प्रिन्टर"],
    relatedIds: ["pos_create_invoice", "pos_whatsapp", "pb_labels"],
  },
  {
    id: "pos_whatsapp",
    category: "pos_billing",
    questionEn: "Can I share invoices through WhatsApp?",
    questionNe: "के WhatsApp मार्फत बिल पठाउन सकिन्छ?",
    answerEn:
      "You can save or export the invoice view as a PDF from the print dialog and share it manually via WhatsApp. Direct one-click automated WhatsApp API messaging is not enabled on this public static preview and depends on your active ERP workspace build.",
    answerNe:
      "प्रिन्ट दृश्यबाट बिललाई PDF का रूपमा सुरक्षित गरी ग्राहकलाई WhatsApp मार्फत म्यानुअल रूपमा पठाउन सकिन्छ। स्वचालित WhatsApp API पठाउने सुविधा सक्रिय ERP सेटअपमा मात्र निर्भर हुन्छ।",
    stepsEn: [
      "Open the invoice and click Print / Download PDF.",
      "Choose 'Save as PDF' in your device print dialog.",
      "Send the saved PDF file directly to the customer in WhatsApp.",
    ],
    stepsNe: [
      "बिल खोलेर Print / Download PDF थिच्नुहोस्।",
      "उपकरणको प्रिन्ट विकल्पमा 'Save as PDF' छानी फाइल राख्नुहोस्।",
      "उक्त PDF फाइल ग्राहकको WhatsApp मा पठाउनुहोस्।",
    ],
    keywordsEn: ["whatsapp", "share", "pdf", "send bill", "digital receipt"],
    keywordsNe: ["व्हाट्सएप", "पठाउने", "पीडीएफ", "सेयर"],
    relatedIds: ["pos_print", "pos_create_invoice"],
  },
  {
    id: "pos_return",
    category: "pos_billing",
    questionEn: "How do I cancel or return a sale?",
    questionNe: "बिक्री रद्द (Cancel) वा फिर्ता (Sales Return) कसरी गर्ने?",
    answerEn:
      "Sales cancellations and customer returns should be recorded through your Sales History / Return workflow (subject to Shop Owner or Manager permission) so stock and customer balances reverse accurately.",
    answerNe:
      "स्टक र ग्राहकको हिसाब सही मिलान राख्न अनुमति प्राप्त प्रयोगकर्ताले Sales History / Return खण्डबाट बिक्री फिर्ता वा रद्द गर्नुपर्छ।",
    stepsEn: [
      "Open Sales History and locate the invoice by invoice number, date, or customer name.",
      "Verify you have return/void permission enabled for your staff account.",
      "Select Return or Cancel Sale, specify returned quantities and reason, and confirm to adjust stock and ledger balances.",
    ],
    stepsNe: [
      "Sales History खोली बिल नम्बर, मिति वा ग्राहक नामबाट बिल खोज्नुहोस्।",
      "तपाईंको खातामा Return / Cancel अनुमति भएको निश्चित गर्नुहोस्।",
      "फिर्ता परिमाण र कारण प्रविष्ट गरी पुष्टि गर्नुहोस्, जसले स्टक र खाता सन्तुलन अद्यावधिक गर्छ।",
    ],
    keywordsEn: ["cancel", "void", "return", "refund", "credit note", "exchange"],
    keywordsNe: ["रद्द", "फिर्ता", "क्यान्सिल", "रिटर्न"],
    relatedIds: ["pos_create_invoice", "inv_update_stock", "st_no_access"],
  },

  // --- C. Inventory Management (7) ---
  {
    id: "inv_add_product",
    category: "inventory",
    questionEn: "How do I add a product?",
    questionNe: "नयाँ सामान (Product) कसरी थप्ने?",
    answerEn: "Add items from the Products / Inventory screen with pricing, units, and optional opening stock.",
    answerNe: "Products / Inventory खण्डबाट मूल्य, एकाइ र सुरुवाती स्टक सहित सामान थप्न सकिन्छ।",
    stepsEn: [
      "Go to Inventory / Products and click Add Product.",
      "Enter product name, category, unit, SKU/barcode, cost price, and selling price.",
      "Set a low-stock alert threshold and opening stock count, then save.",
    ],
    stepsNe: [
      "Inventory / Products मा गई Add Product क्लिक गर्नुहोस्।",
      "सामानको नाम, वर्ग, एकाइ, SKU/बारकोड, खरिद मूल्य र बिक्री मूल्य लेख्नुहोस्।",
      "न्यून स्टक सीमा र सुरुवाती मौज्दात राखी सुरक्षित गर्नुहोस्।",
    ],
    keywordsEn: ["new product", "create item", "sku", "catalog", "add stock item"],
    keywordsNe: ["नयाँ सामान", "प्रोडक्ट थप्ने", "आइटम"],
    relatedIds: ["inv_update_stock", "pb_manual", "inv_import"],
  },
  {
    id: "inv_update_stock",
    category: "inventory",
    questionEn: "How do I update stock?",
    questionNe: "स्टक (Stock) कसरी अद्यावधिक गर्ने?",
    answerEn:
      "Stock updates automatically whenever you record sales or supplier purchases. For manual corrections (breakage or physical audit counts), use Stock Adjustment.",
    answerNe:
      "बिक्री बिल वा खरिद प्रविष्टि गर्दा स्टक स्वतः घटबढ हुन्छ। टुटफुट वा भौतिक गणना मिलाउनुपर्दा Stock Adjustment प्रयोग गर्नुहोस्।",
    stepsEn: [
      "For new supplier deliveries, record a Purchase bill so cost history stays accurate.",
      "For count corrections, open the product in Inventory and select Adjust Stock.",
      "Enter the positive or negative adjustment quantity with a short audit reason and save.",
    ],
    stepsNe: [
      "नयाँ सामान किनेर आउँदा Purchase बिल प्रविष्ट गर्नुहोस्।",
      "गन्ती फरक वा टुटफुट मिलाउन Inventory मा सामान छानी Adjust Stock खोल्नुहोस्।",
      "थप्ने वा घटाउने संख्या र कारण उल्लेख गरी सुरक्षित गर्नुहोस्।",
    ],
    keywordsEn: ["stock adjust", "increase stock", "purchase", "opening stock", "audit"],
    keywordsNe: ["स्टक मिलाउने", "अद्यावधिक", "बढाउने", "घटाउने"],
    relatedIds: ["inv_check_stock", "inv_low_stock", "inv_transfer"],
  },
  {
    id: "inv_check_stock",
    category: "inventory",
    questionEn: "How do I check available stock?",
    questionNe: "उपलब्ध स्टक (Available Stock) कसरी जाँच गर्ने?",
    answerEn: "View real-time stock quantities in the Inventory list or directly during POS product lookup.",
    answerNe: "Inventory सूचीमा वा POS बिलिङमा सामान खोज्दा तुरुन्तै उपलब्ध स्टक देख्न सकिन्छ।",
    stepsEn: [
      "Open Inventory / Stock from the main navigation.",
      "Filter by category, branch/warehouse, or search by product name/barcode to see exact on-hand units.",
    ],
    stepsNe: [
      "मुख्य मेनुबाट Inventory / Stock खोल्नुहोस्।",
      "वर्ग, गोदाम वा सामानको नाम/बारकोड खोजेर हातमा रहेको मौज्दात हेर्नुहोस्।",
    ],
    keywordsEn: ["stock level", "quantity on hand", "remaining stock", "check inventory"],
    keywordsNe: ["मौज्दात", "कति छ", "स्टक हेर्ने"],
    relatedIds: ["inv_low_stock", "inv_update_stock", "inv_warehouses"],
  },
  {
    id: "inv_warehouses",
    category: "inventory",
    questionEn: "How do I manage multiple warehouses?",
    questionNe: "धेरै गोदाम वा शाखा (Multiple Warehouses) कसरी व्यवस्थापन गर्ने?",
    answerEn:
      "Multi-shop and multi-warehouse inventory tracking is designed for the Enterprise tier, allowing separate stock balances per location.",
    answerNe:
      "धेरै शाखा वा गोदाम (Godown) अनुसार अलग-अलग स्टक राख्ने सुविधा Enterprise योजनाका लागि तयार गरिएको छ।",
    stepsEn: [
      "Check that your workspace plan supports multiple branches/warehouses (Enterprise tier).",
      "Add each shop counter or godown location under Branches / Warehouses.",
      "Select the active location when recording purchases, sales, or stock transfers.",
    ],
    stepsNe: [
      "तपाईंको योजनामा बहु-शाखा/गोदाम सुविधा (Enterprise) सक्रिय छ भनी निश्चित गर्नुहोस्।",
      "Branches / Warehouses खण्डमा प्रत्येक पसल वा गोदाम थप्नुहोस्।",
      "खरिद, बिक्री वा स्टक सार्दा सम्बन्धित स्थान छान्नुहोस्।",
    ],
    keywordsEn: ["godown", "branch", "multi shop", "locations", "storefront", "warehouse"],
    keywordsNe: ["गोदाम", "शाखा", "धेरै पसल"],
    relatedIds: ["inv_transfer", "sub_plans", "st_super_admin"],
  },
  {
    id: "inv_transfer",
    category: "inventory",
    questionEn: "How do I transfer stock?",
    questionNe: "एक गोदाम/शाखाबाट अर्कोमा स्टक कसरी सार्ने (Stock Transfer)?",
    answerEn: "Use Stock Transfer in multi-branch workspaces to move quantities cleanly without distorting sales or purchase totals.",
    answerNe: "बिक्री वा खरिद हिसाब नबिगारी एक स्थानबाट अर्को स्थानमा सामान सार्न Stock Transfer प्रयोग गरिन्छ।",
    stepsEn: [
      "Open Inventory > Stock Transfer.",
      "Choose the Source branch/warehouse and Destination branch/warehouse.",
      "Select the products and quantities being moved, add a reference note, and confirm.",
    ],
    stepsNe: [
      "Inventory > Stock Transfer खोल्नुहोस्।",
      "पठाउने (Source) र पाउने (Destination) गोदाम वा शाखा छान्नुहोस्।",
      "सारिने सामान र परिमाण प्रविष्ट गरी पुष्टि गर्नुहोस्।",
    ],
    keywordsEn: ["move stock", "branch transfer", "godown transfer", "inter-branch"],
    keywordsNe: ["स्टक सार्ने", "स्थानान्तरण", "शाखा स्थानान्तरण"],
    relatedIds: ["inv_warehouses", "inv_update_stock", "inv_check_stock"],
  },
  {
    id: "inv_low_stock",
    category: "inventory",
    questionEn: "How do I identify low-stock products?",
    questionNe: "स्टक कम भएका सामान (Low-stock) कसरी पहिचान गर्ने?",
    answerEn:
      "Products fall into Low Stock Alerts automatically once their remaining quantity reaches or drops below the reorder threshold set on the product.",
    answerNe:
      "सामान दर्ता गर्दा तोकिएको न्यूनतम सीमा (Reorder Threshold) बराबर वा तल झरेपछि प्रणालीले न्यून स्टक सूचीमा देखाउँछ।",
    stepsEn: [
      "Set a realistic Minimum / Reorder Stock level on each product.",
      "Open the Dashboard Low Stock widget or filter the Inventory list by Low Stock.",
      "Review flagged items before placing your next supplier purchase order.",
    ],
    stepsNe: [
      "प्रत्येक सामानमा न्यूनतम स्टक सीमा (Minimum Stock) सेट गर्नुहोस्।",
      "ड्यासबोर्डको Low Stock खण्ड वा Inventory फिल्टरमा कम भएका सामान हेर्नुहोस्।",
      "त्यसैअनुसार आपूर्तिकर्ताबाट पुनः सामान मगाउनुहोस्।",
    ],
    keywordsEn: ["reorder", "out of stock", "warning", "alert", "minimum stock", "shortage"],
    keywordsNe: ["कम स्टक", "सकिन लागेको", "चेतावनी", "न्यून"],
    relatedIds: ["inv_check_stock", "inv_update_stock", "rep_history"],
  },
  {
    id: "inv_import",
    category: "inventory",
    questionEn: "How do I import products?",
    questionNe: "एकैचोटि धेरै सामान (Bulk Import) कसरी अपलोड गर्ने?",
    answerEn:
      "Bulk CSV/Excel catalog import availability depends on your active workspace onboarding setup. Small catalogs can be entered directly via Add Product, or you can request migration assistance from Contact Support.",
    answerNe:
      "थोक (CSV/Excel) बाट सामान आयात गर्ने सुविधा तपाईंको अनबोर्डिङ सेटअपमा निर्भर हुन्छ। थोरै सामान सिधै Add Product बाट थप्न सकिन्छ वा धेरै डेटा सार्न Contact Support सँग सहयोग लिन सकिन्छ।",
    stepsEn: [
      "Prepare a clean list with product name, SKU/barcode, unit, purchase price, selling price, and opening stock.",
      "Check your Inventory screen for an active Import button or contact BYAPARSUTRA Support for onboarding assistance.",
    ],
    stepsNe: [
      "सामानको नाम, बारकोड, एकाइ, खरिद/बिक्री मूल्य र स्टक सहित सूची तयार पार्नुहोस्।",
      "Inventory मा Import विकल्प जाँच गर्नुहोस् वा डेटा स्थानान्तरणका लागि Support मा सम्पर्क गर्नुहोस्।",
    ],
    keywordsEn: ["csv", "excel", "bulk upload", "migrate", "import items"],
    keywordsNe: ["इम्पोर्ट", "एक्सेल", "एकैचोटि थप्ने"],
    relatedIds: ["inv_add_product", "gs_contact_seller", "sub_tech_support"],
  },

  // --- D. Products & Barcode (4) ---
  {
    id: "pb_scan",
    category: "products_barcode",
    questionEn: "How do I scan barcodes?",
    questionNe: "बारकोड (Barcode) कसरी स्क्यान गर्ने?",
    answerEn:
      "Standard USB or Bluetooth barcode scanners (configured in keyboard-wedge mode with Enter suffix) work directly in the POS search and product form fields (Business & Enterprise plans).",
    answerNe:
      "सामान्य USB वा Bluetooth बारकोड स्क्यानर (Keyboard-wedge मोडमा) सिधै POS बिलिङ र प्रोडक्ट फारममा प्रयोग गर्न सकिन्छ (Business र Enterprise योजना)।",
    stepsEn: [
      "Ensure Barcode Management is included in your plan (Business or Enterprise).",
      "Plug in your USB scanner or pair your Bluetooth scanner.",
      "Focus the cursor on the POS Barcode/Search box and scan the label to add the product instantly.",
    ],
    stepsNe: [
      "तपाईंको योजना (Business वा Enterprise) मा बारकोड सुविधा भएको निश्चित गर्नुहोस्।",
      "USB वा Bluetooth स्क्यानर कम्प्युटरमा जोड्नुहोस्।",
      "POS खोज बाकसमा कर्सर राखेर बारकोड स्क्यान गर्नुहोस्—सामान तुरुन्त बिलमा थपिन्छ।",
    ],
    keywordsEn: ["scanner", "usb scanner", "bluetooth", "barcode scan", "pos scan"],
    keywordsNe: ["स्क्यानर", "बारकोड", "स्क्यान"],
    relatedIds: ["pb_manual", "pb_labels", "pos_add_products"],
  },
  {
    id: "pb_manual",
    category: "products_barcode",
    questionEn: "Can I enter barcode numbers manually?",
    questionNe: "के बारकोड नम्बर हातैले (Manually) टाइप गर्न मिल्छ?",
    answerEn:
      "Yes. You can always type a barcode number or SKU manually when adding a product or when searching for an item during billing if the sticker is scratched or a scanner is unavailable.",
    answerNe:
      "मिल्छ। स्क्यानर नभएको बेला वा स्टिकर कोरिएको अवस्थामा सामान थप्दा वा बिल काट्दा बारकोड नम्बर वा SKU हातैले टाइप गर्न सकिन्छ।",
    stepsEn: [
      "Click the Barcode / SKU input box in Add Product or POS Billing.",
      "Type the exact barcode digits and press Enter.",
    ],
    stepsNe: [
      "Add Product वा POS बिलिङको बारकोड/SKU बाकसमा क्लिक गर्नुहोस्।",
      "बारकोड नम्बर टाइप गरी Enter थिच्नुहोस्।",
    ],
    keywordsEn: ["manual barcode", "type code", "no scanner", "sku code"],
    keywordsNe: ["हातैले", "म्यानुअल", "नम्बर टाइप"],
    relatedIds: ["pb_scan", "inv_add_product", "pos_add_products"],
  },
  {
    id: "pb_serial",
    category: "products_barcode",
    questionEn: "How do I manage serial numbers and IMEI?",
    questionNe: "सिरियल नम्बर र IMEI कसरी व्यवस्थापन गर्ने?",
    answerEn:
      "For smartphones, laptops, TVs, and appliances, Business and Enterprise plans support recording unique serial numbers or IMEI codes per unit so every sold unit can be traced back to purchase and warranty.",
    answerNe:
      "मोबाइल, ल्यापटप, टिभी र अन्य उपकरणका लागि Business र Enterprise योजनामा प्रत्येक युनिटको सिरियल नम्बर वा IMEI अभिलेख राखी वारेन्टीसँग जोड्न सकिन्छ।",
    stepsEn: [
      "Enable Serial / IMEI tracking on the product record.",
      "Record serial/IMEI numbers when receiving stock or before checkout.",
      "Select or scan the specific serial/IMEI during POS billing so it prints and saves with the invoice.",
    ],
    stepsNe: [
      "सामान सेटिङमा Serial / IMEI ट्र्याकिङ खोल्नुहोस्।",
      "स्टक आउँदा वा बिक्रीअघि सिरियल/IMEI प्रविष्ट गर्नुहोस्।",
      "बिल काट्दा बिक्री भएको निश्चित सिरियल/IMEI छान्नुहोस्।",
    ],
    keywordsEn: ["imei", "serial number", "smartphone", "electronics", "track unit"],
    keywordsNe: ["सिरियल", "आइएमइआई", "मोबाइल"],
    relatedIds: ["war_add", "war_check", "pb_scan"],
  },
  {
    id: "pb_labels",
    category: "products_barcode",
    questionEn: "How do I print barcode labels?",
    questionNe: "बारकोड लेबल (Barcode Labels) कसरी प्रिन्ट गर्ने?",
    answerEn:
      "Generate and print barcode stickers from the Barcode Management section (Business & Enterprise plans) for items that do not carry a manufacturer barcode.",
    answerNe:
      "कम्पनीको बारकोड नभएका सामानका लागि Barcode Management खण्डबाट स्टिकर लेबल तयार गरी प्रिन्ट गर्न सकिन्छ (Business र Enterprise योजना)।",
    stepsEn: [
      "Open Products / Barcode Labels and select the product(s) needing stickers.",
      "Specify the number of labels to print and verify your label printer paper size.",
      "Print using your connected thermal label printer or sheet printer.",
    ],
    stepsNe: [
      "Products / Barcode Labels मा गई स्टिकर चाहिने सामान छान्नुहोस्।",
      "चाहिने लेबल संख्या र प्रिन्टर पेपर साइज छान्नुहोस्।",
      "थर्मल लेबल प्रिन्टर वा सामान्य प्रिन्टरबाट प्रिन्ट गर्नुहोस्।",
    ],
    keywordsEn: ["sticker", "label", "tag", "barcode print", "thermal label"],
    keywordsNe: ["स्टिकर", "लेबल", "बारकोड प्रिन्ट"],
    relatedIds: ["pb_scan", "pb_manual", "pos_print"],
  },

  // --- E. Warranty (4) ---
  {
    id: "war_add",
    category: "warranty",
    questionEn: "How do I add a warranty?",
    questionNe: "सामानमा वारेन्टी (Warranty) कसरी थप्ने?",
    answerEn:
      "Set the default warranty duration on the product profile or assign warranty coverage and serial/IMEI details during sales checkout (available on Business and Enterprise plans).",
    answerNe:
      "सामानको विवरणमा वारेन्टी अवधि सेट गर्नुहोस् वा बिक्री बिल काट्दा सिरियल/IMEI सँगै वारेन्टी अवधि प्रविष्ट गर्नुहोस् (Business र Enterprise योजना)।",
    stepsEn: [
      "Open the product in Inventory and set its Warranty Duration (e.g., 6 months or 12 months).",
      "When selling the item at POS, enter or select the serial/IMEI number.",
      "Confirm the warranty term on the invoice before saving.",
    ],
    stepsNe: [
      "Inventory मा सामान खोली वारेन्टी अवधि (जस्तै ६ महिना वा १ वर्ष) राख्नुहोस्।",
      "POS बिल काट्दा सिरियल/IMEI प्रविष्ट गर्नुहोस्।",
      "बिल सुरक्षित गर्नुअघि वारेन्टी विवरण पुष्टि गर्नुहोस्।",
    ],
    keywordsEn: ["add warranty", "guarantee", "warranty period", "coverage"],
    keywordsNe: ["वारेन्टी थप्ने", "ग्यारेन्टी", "अवधि"],
    relatedIds: ["war_start", "war_check", "pb_serial"],
  },
  {
    id: "war_start",
    category: "warranty",
    questionEn: "When does warranty start?",
    questionNe: "वारेन्टी कहिलेदेखि सुरु हुन्छ?",
    answerEn:
      "Customer warranty coverage starts from the invoice sale date recorded on the customer's bill unless your shop policy specifies a custom start date on the warranty entry.",
    answerNe:
      "सामान्यतया ग्राहकको वारेन्टी बिक्री बिल (Invoice) काटिएको मितिदेखि सुरु हुन्छ, यदि पसलको नीति अनुसार फरक मिति नतोकिएको खण्डमा।",
    stepsEn: [],
    stepsNe: [],
    keywordsEn: ["start date", "warranty begins", "expiry", "valid from"],
    keywordsNe: ["सुरु मिति", "कहिलेबाट", "म्याद"],
    relatedIds: ["war_add", "war_check", "war_without"],
  },
  {
    id: "war_without",
    category: "warranty",
    questionEn: "Can I sell a product without warranty?",
    questionNe: "के वारेन्टी बिना नै सामान बिक्री गर्न मिल्छ?",
    answerEn:
      "Yes. Warranty tracking is optional per product or sale. Consumables, accessories, or non-warranty items can be billed normally without attaching a warranty record.",
    answerNe:
      "मिल्छ। वारेन्टी अनिवार्य हुँदैन—एसेसरिज वा वारेन्टी नलाग्ने सामानहरू वारेन्टी विवरण नराखी सामान्य रूपमा बिल गर्न सकिन्छ।",
    stepsEn: [],
    stepsNe: [],
    keywordsEn: ["no warranty", "optional", "accessories", "without warranty"],
    keywordsNe: ["वारेन्टी बिना", "अनिवार्य छ कि छैन"],
    relatedIds: ["war_add", "pos_create_invoice", "war_start"],
  },
  {
    id: "war_check",
    category: "warranty",
    questionEn: "How do I check warranty records?",
    questionNe: "वारेन्टी अभिलेख (Warranty Records) कसरी जाँच गर्ने?",
    answerEn:
      "Look up active or expired warranty coverage in the Warranty Records section using the serial/IMEI number, invoice number, or customer name.",
    answerNe:
      "ग्राहक वारेन्टी दाबी गर्न आउँदा Warranty Records खण्डमा सिरियल/IMEI, बिल नम्बर वा ग्राहकको नामबाट म्याद जाँच गर्न सकिन्छ।",
    stepsEn: [
      "Open Warranty Records from your BYAPARSUTRA menu.",
      "Search by Serial/IMEI number, customer name, or invoice reference.",
      "Review the sale date, warranty end date, and claim status.",
    ],
    stepsNe: [
      "मेनुबाट Warranty Records खोल्नुहोस्।",
      "सिरियल/IMEI, ग्राहकको नाम वा बिल नम्बर राखी खोज्नुहोस्।",
      "बिक्री मिति, वारेन्टी सकिने मिति र दाबी स्थिति हेर्नुहोस्।",
    ],
    keywordsEn: ["lookup warranty", "claim", "verify warranty", "check serial", "warranty status"],
    keywordsNe: ["वारेन्टी हेर्ने", "दाबी", "म्याद जाँच"],
    relatedIds: ["war_add", "pb_serial", "war_start"],
  },

  // --- F. Credit / Udhaar (4) ---
  {
    id: "cr_record",
    category: "credit_udhaar",
    questionEn: "How do I record customer credit?",
    questionNe: "ग्राहकको उधारो (Credit / Udhaar) कसरी दर्ता गर्ने?",
    answerEn:
      "Record customer credit by selecting a saved customer party during POS billing and choosing Credit / Udhaar (or leaving a remaining due balance) on the invoice (Business & Enterprise tiers).",
    answerNe:
      "POS बिलिङ गर्दा दर्ता भएको ग्राहक छान्नुहोस् र भुक्तानी माध्यममा उधारो (Credit / Udhaar) वा आंशिक भुक्तानीपछि बाँकी रकम छानी बिल सुरक्षित गर्नुहोस्।",
    stepsEn: [
      "Select or create the Customer / Party record for the buyer.",
      "Add the purchased items in POS Billing.",
      "Choose Credit / Udhaar (or enter the partial upfront amount) and save the invoice so the due balance posts to their ledger.",
    ],
    stepsNe: [
      "ग्राहक (Customer / Party) छान्नुहोस् वा नयाँ दर्ता गर्नुहोस्।",
      "POS बिलमा सामानहरू थप्नुहोस्।",
      "भुक्तानीमा Credit / Udhaar छान्नुहोस् र बिल सुरक्षित गर्नुहोस्—बाँकी रकम तिनको खातामा चढ्छ।",
    ],
    keywordsEn: ["udhaar", "udharo", "credit sale", "khata", "due", "baki", "party ledger"],
    keywordsNe: ["उधारो", "बाँकी", "खाता", "क्रेडिट"],
    relatedIds: ["cr_partial", "cr_balances", "cr_statements"],
  },
  {
    id: "cr_partial",
    category: "credit_udhaar",
    questionEn: "How do I record partial payments?",
    questionNe: "उधारोको आंशिक भुक्तानी (Partial Payment) कसरी दर्ता गर्ने?",
    answerEn:
      "When a credit customer pays part of their balance, record the collection in their Credit / Udhaar ledger rather than editing old invoices.",
    answerNe:
      "ग्राहकले उधारोमध्ये केही रकम मात्र बुझाउँदा पुरानो बिल सच्याउनुको सट्टा तिनको उधारो खातामा Receive Payment बाट आंशिक भुक्तानी दर्ता गर्नुहोस्।",
    stepsEn: [
      "Open Credit / Udhaar > Customers and select the customer party.",
      "Click Receive Payment / Record Receipt.",
      "Enter the partial amount paid, payment method (Cash or Bank/QR), and date, then save.",
    ],
    stepsNe: [
      "Credit / Udhaar > Customers मा गई ग्राहक छान्नुहोस्।",
      "Receive Payment / Record Receipt मा क्लिक गर्नुहोस्।",
      "प्राप्त आंशिक रकम, माध्यम (नगद वा बैंक/QR) र मिति राखी सुरक्षित गर्नुहोस्।",
    ],
    keywordsEn: ["partial payment", "installment", "receive payment", "settle udhaar", "recovery"],
    keywordsNe: ["आंशिक भुक्तानी", "किस्ता", "पैसा असुली"],
    relatedIds: ["cr_record", "cr_balances", "cr_statements"],
  },
  {
    id: "cr_balances",
    category: "credit_udhaar",
    questionEn: "How do I check outstanding balances?",
    questionNe: "ग्राहकको कुल बाँकी उधारो (Outstanding Balance) कसरी हेर्ने?",
    answerEn:
      "View the total shop receivable and each customer's current due balance inside the Credit / Udhaar overview.",
    answerNe:
      "Credit / Udhaar मुख्य सूचीमा पसलले उठाउनुपर्ने कुल उधारो र प्रत्येक ग्राहकको बाँकी रकम तुरुन्त देख्न सकिन्छ।",
    stepsEn: [
      "Navigate to Credit / Udhaar in BYAPARSUTRA.",
      "Review the customer list sorted by highest balance or overdue status.",
    ],
    stepsNe: [
      "BYAPARSUTRA मा Credit / Udhaar खण्ड खोल्नुहोस्।",
      "बाँकी रकम वा म्याद नाघेको आधारमा ग्राहक सूची जाँच गर्नुहोस्।",
    ],
    keywordsEn: ["outstanding", "receivable", "total due", "who owes", "udhaar list"],
    keywordsNe: ["उठ्न बाँकी", "बक्यौता", "कुल उधारो"],
    relatedIds: ["cr_statements", "cr_partial", "cr_record"],
  },
  {
    id: "cr_statements",
    category: "credit_udhaar",
    questionEn: "How do I view customer statements?",
    questionNe: "ग्राहकको खाता विवरण (Customer Statement) कसरी हेर्ने?",
    answerEn:
      "Open any customer's ledger page to see a chronological statement of all credit invoices, partial payments, and running balance.",
    answerNe:
      "कुनै पनि ग्राहकको खाता खोल्दा मिति अनुसारका सबै उधारो बिल, प्राप्त भुक्तानी र हालको बाँकी रकमको पूरा विवरण देखिन्छ।",
    stepsEn: [
      "Open Credit / Udhaar > Customers and click the customer's name.",
      "Filter by date range if needed and print or share the statement summary.",
    ],
    stepsNe: [
      "Credit / Udhaar > Customers बाट ग्राहकको नाममा क्लिक गर्नुहोस्।",
      "चाहिएको मिति अवधि छानी खाता विवरण हेर्नुहोस् वा प्रिन्ट गर्नुहोस्।",
    ],
    keywordsEn: ["statement", "ledger", "customer history", "passbook", "khata details"],
    keywordsNe: ["खाता विवरण", "स्टेटमेन्ट", "इतिहास"],
    relatedIds: ["cr_balances", "cr_partial", "rep_history"],
  },

  // --- G. Staff & Permissions (6) ---
  {
    id: "st_add",
    category: "staff_permissions",
    questionEn: "How do I add staff?",
    questionNe: "नयाँ कर्मचारी (Staff) कसरी थप्ने?",
    answerEn:
      "Shop Owners and authorized admins can add staff accounts from Staff & Permissions, assigning a role and shop/branch scope.",
    answerNe:
      "Shop Owner वा अधिकार प्राप्त एडमिनले Staff & Permissions खण्डबाट भूमिका र शाखा तोकेर नयाँ कर्मचारी थप्न सक्छन्।",
    stepsEn: [
      "Open Settings / Staff & Permissions while signed in as Shop Owner.",
      "Click Add Staff, enter their name and login details, and assign their role (e.g., Cashier or Manager).",
      "Save the account so the staff member can log in with their own credentials.",
    ],
    stepsNe: [
      "Shop Owner बाट लगइन गरी Staff & Permissions खोल्नुहोस्।",
      "Add Staff क्लिक गरी नाम, लगइन विवरण र भूमिका (जस्तै Cashier वा Manager) छान्नुहोस्।",
      "खाता सुरक्षित गर्नुहोस् ताकि कर्मचारीले आफ्नै विवरणबाट लगइन गर्न सकून्।",
    ],
    keywordsEn: ["add user", "cashier", "employee", "create staff", "team member"],
    keywordsNe: ["कर्मचारी थप्ने", "क्यासियर", "युजर"],
    relatedIds: ["st_edit", "st_deactivate", "st_owner"],
  },
  {
    id: "st_edit",
    category: "staff_permissions",
    questionEn: "How do I edit staff permissions?",
    questionNe: "कर्मचारीको पहुँच अनुमति (Permissions) कसरी सच्याउने?",
    answerEn:
      "Edit any staff profile in Staff & Permissions to grant or restrict access to POS billing, discounts, stock edits, credit ledgers, or profit reports.",
    answerNe:
      "Staff & Permissions मा गई कर्मचारीको खाता खोलेर बिलिङ, छुट, स्टक, उधारो वा नाफा रिपोर्ट हेर्ने अनुमति थप्न वा हटाउन सकिन्छ।",
    stepsEn: [
      "Go to Staff & Permissions and open the staff member's profile.",
      "Toggle module permissions (view, create, edit, delete, reports) as required.",
      "Save changes—the updated permissions apply to their account.",
    ],
    stepsNe: [
      "Staff & Permissions बाट सम्बन्धित कर्मचारी छान्नुहोस्।",
      "आवश्यक मोड्युल अनुमति (हेर्ने, थप्ने, सच्याउने, रिपोर्ट) परिवर्तन गर्नुहोस्।",
      "परिवर्तन सुरक्षित गर्नुहोस्।",
    ],
    keywordsEn: ["role", "permissions", "access control", "restrict", "privileges"],
    keywordsNe: ["अनुमति", "अधिकार", "रोल"],
    relatedIds: ["st_add", "st_no_access", "st_owner"],
  },
  {
    id: "st_deactivate",
    category: "staff_permissions",
    questionEn: "How do I deactivate staff?",
    questionNe: "कर्मचारीको खाता कसरी निष्क्रिय (Deactivate) गर्ने?",
    answerEn:
      "Deactivating a staff account immediately blocks their future login access while keeping past invoices and audit history intact.",
    answerNe:
      "कर्मचारी खाता निष्क्रिय (Deactivate) गर्दा तिनको लगइन तुरुन्त बन्द हुन्छ, तर पहिले काटेका बिल र कारोबार इतिहास सुरक्षित नै रहन्छ।",
    stepsEn: [
      "Open Staff & Permissions and locate the staff member.",
      "Switch their status from Active to Inactive / Deactivated and confirm.",
    ],
    stepsNe: [
      "Staff & Permissions मा गई कर्मचारी छान्नुहोस्।",
      "Status लाई Active बाट Inactive / Deactivated मा बदली पुष्टि गर्नुहोस्।",
    ],
    keywordsEn: ["remove staff", "disable user", "block staff", "inactive"],
    keywordsNe: ["निष्क्रिय", "हटाउने", "बन्द गर्ने"],
    relatedIds: ["st_add", "st_edit", "sec_logout"],
  },
  {
    id: "st_owner",
    category: "staff_permissions",
    questionEn: "What can a Shop Owner access?",
    questionNe: "Shop Owner ले के-के पहुँच पाउँछन्?",
    answerEn:
      "A Shop Owner has full operational control over their shop workspace: POS billing, inventory, purchases, customer credit, staff account management, and shop financial/profit reports.",
    answerNe:
      "Shop Owner ले आफ्नो पसलको सम्पूर्ण सञ्चालन—POS बिलिङ, स्टक, खरिद, उधारो, कर्मचारी व्यवस्थापन र नाफा/बिक्री प्रतिवेदनमा पूर्ण पहुँच पाउँछन्।",
    stepsEn: [],
    stepsNe: [],
    keywordsEn: ["shop owner", "owner role", "admin access", "owner permissions"],
    keywordsNe: ["पसल धनी", "सञ्चालक", "Owner"],
    relatedIds: ["st_super_admin", "st_add", "st_edit"],
  },
  {
    id: "st_super_admin",
    category: "staff_permissions",
    questionEn: "What can a Super Admin access?",
    questionNe: "Super Admin ले के-के पहुँच पाउँछन्?",
    answerEn:
      "A Super Admin oversees top-level administration across the organization or multi-branch workspace, including branch setup, global role policies, and subscription/system-level controls.",
    answerNe:
      "Super Admin सँग सम्पूर्ण संस्था वा बहु-शाखा प्रणालीको उच्चस्तरीय नियन्त्रण हुन्छ—जसमा शाखा व्यवस्थापन, भूमिका नीति र प्रणाली/सदस्यता सेटिङ समावेश हुन्छन्।",
    stepsEn: [],
    stepsNe: [],
    keywordsEn: ["super admin", "organization admin", "multi branch admin", "master role"],
    keywordsNe: ["सुपर एडमिन", "उच्च पहुँच"],
    relatedIds: ["st_owner", "inv_warehouses", "st_no_access"],
  },
  {
    id: "st_no_access",
    category: "staff_permissions",
    questionEn: "Why am I unable to access a page?",
    questionNe: "कुनै पृष्ठ वा मेनु किन खुल्दैन (Access Denied)?",
    answerEn:
      "Pages or actions are hidden or blocked when your assigned staff role does not include permission for that module, or when a feature belongs to a higher plan tier.",
    answerNe:
      "तपाईंको कर्मचारी भूमिकामा उक्त मोड्युलको अनुमति नतोकिएको वा त्यो सुविधा माथिल्लो योजनामा मात्र उपलब्ध भएको अवस्थामा पृष्ठ नखुल्न सक्छ।",
    stepsEn: [
      "Verify you are signed in to the right shop/branch account.",
      "Ask your Shop Owner or Super Admin to review your role permissions in Staff & Permissions.",
      "If the feature is tier-specific (such as multi-branch or warranty), confirm your current subscription plan.",
    ],
    stepsNe: [
      "तपाईं सही पसल वा शाखा खाताबाट लगइन हुनुभएको छ भनी जाँच गर्नुहोस्।",
      "आफ्नो Shop Owner वा एडमिनलाई Staff & Permissions मा अनुमति जाँच गर्न अनुरोध गर्नुहोस्।",
      "योजना अनुसारको सुविधा भए हालको सदस्यता योजना जाँच गर्नुहोस्।",
    ],
    keywordsEn: ["permission denied", "403", "blocked", "cannot open", "restricted page"],
    keywordsNe: ["खुल्दैन", "अनुमति छैन", "ब्लक", "रोकिएको"],
    relatedIds: ["st_edit", "st_owner", "sub_plans"],
  },

  // --- H. Reports & Accounting (5) ---
  {
    id: "rep_daily",
    category: "reports_accounting",
    questionEn: "How do I see daily sales?",
    questionNe: "दैनिक बिक्री (Daily Sales) कसरी हेर्ने?",
    answerEn:
      "Check today's turnover, bill count, and payment breakdown (Cash, QR/Bank, Credit) from the Dashboard summary or Reports > Daily Sales.",
    answerNe:
      "ड्यासबोर्ड सारांश वा Reports > Daily Sales बाट आजको कुल बिक्री, बिल संख्या र भुक्तानी विभाजन (नगद, QR/बैंक, उधारो) हेर्न सकिन्छ।",
    stepsEn: [
      "Open Dashboard for a quick daily summary, or go to Reports > Daily Sales.",
      "Select today's date (or a custom date) and branch filter to inspect totals and invoices.",
    ],
    stepsNe: [
      "छिटो झलकका लागि Dashboard वा विस्तृत विवरणका लागि Reports > Daily Sales खोल्नुहोस्।",
      "आजको वा चाहेको मिति छानी जम्मा बिक्री र बिल सूची हेर्नुहोस्।",
    ],
    keywordsEn: ["today sales", "daily turnover", "closing summary", "daily report"],
    keywordsNe: ["आजको बिक्री", "दैनिक हिसाब", "दैनिक रिपोर्ट"],
    relatedIds: ["rep_monthly", "rep_history", "pos_cash"],
  },
  {
    id: "rep_monthly",
    category: "reports_accounting",
    questionEn: "How do I view monthly reports?",
    questionNe: "मासिक प्रतिवेदन (Monthly Reports) कसरी हेर्ने?",
    answerEn: "Open Reports and set the date range to your target month to review monthly sales, purchases, and collection summaries.",
    answerNe: "Reports खण्डमा चाहेको महिनाको मिति अवधि छान्दा मासिक बिक्री, खरिद र भुक्तानी सारांश देखिन्छ।",
    stepsEn: [
      "Navigate to Reports in BYAPARSUTRA.",
      "Select the Monthly preset or pick the first and last date of the month.",
      "Compare revenue, purchase cost, and pending credit totals.",
    ],
    stepsNe: [
      "BYAPARSUTRA मा Reports खोल्नुहोस्।",
      "Monthly विकल्प वा महिनाको सुरु र अन्तिम मिति छान्नुहोस्।",
      "बिक्री, खरिद लागत र उधारो सारांश तुलना गर्नुहोस्।",
    ],
    keywordsEn: ["monthly sales", "month summary", "monthly turnover", "date range"],
    keywordsNe: ["मासिक रिपोर्ट", "महिनाको हिसाब"],
    relatedIds: ["rep_daily", "rep_profit", "rep_export"],
  },
  {
    id: "rep_profit",
    category: "reports_accounting",
    questionEn: "How do I calculate profit?",
    questionNe: "नाफा (Profit) कसरी हेर्ने वा गणना गर्ने?",
    answerEn:
      "Gross profit is calculated from your recorded selling prices minus the recorded product purchase/cost prices across completed invoices in the selected period.",
    answerNe:
      "छानिएको अवधिका बिक्री बिलहरूको कुल बिक्री मूल्यबाट सामानको दर्ता गरिएको खरिद लागत घटाएर कुल नाफा (Gross Profit) देखाइन्छ।",
    stepsEn: [
      "Ensure accurate purchase/cost prices are entered on products and purchase bills.",
      "Open Reports > Profit & Margin (available to authorized Owner/Admin roles).",
      "Select the desired date range to inspect gross sales, cost of goods, and gross profit.",
    ],
    stepsNe: [
      "सामान र खरिद बिलमा सही खरिद मूल्य (Cost Price) प्रविष्ट भएको निश्चित गर्नुहोस्।",
      "अधिकार प्राप्त Owner/Admin खाताबाट Reports > Profit & Margin खोल्नुहोस्।",
      "मिति छानी कुल बिक्री, लागत र नाफा रकम हेर्नुहोस्।",
    ],
    keywordsEn: ["profit", "margin", "gross profit", "loss", "earnings", "nafa"],
    keywordsNe: ["नाफा", "फाइदा", "मार्जिन", "नोक्सान"],
    relatedIds: ["rep_monthly", "inv_update_stock", "st_owner"],
  },
  {
    id: "rep_history",
    category: "reports_accounting",
    questionEn: "How do I check purchase and sales history?",
    questionNe: "खरिद र बिक्री इतिहास (Purchase & Sales History) कसरी हेर्ने?",
    answerEn:
      "Review past customer bills in Sales History and supplier bills in Purchase History, searchable by invoice number, date, or party name.",
    answerNe:
      "ग्राहक बिलहरू Sales History मा र आपूर्तिकर्ता बिलहरू Purchase History मा बिल नम्बर, मिति वा पार्टीको नामबाट खोज्न सकिन्छ।",
    stepsEn: [
      "Open Sales > Sales History or Purchase > Purchase History.",
      "Filter by date range, party/supplier, or payment status to inspect individual bills.",
    ],
    stepsNe: [
      "Sales > Sales History वा Purchase > Purchase History खोल्नुहोस्।",
      "मिति, ग्राहक/आपूर्तिकर्ता वा भुक्तानी अवस्था अनुसार बिलहरू खोज्नुहोस्।",
    ],
    keywordsEn: ["history", "past bills", "purchase bills", "supplier bills", "audit trail"],
    keywordsNe: ["इतिहास", "पुरानो बिल", "खरिद विवरण"],
    relatedIds: ["rep_daily", "pos_return", "pos_print"],
  },
  {
    id: "rep_export",
    category: "reports_accounting",
    questionEn: "How do I export reports?",
    questionNe: "रिपोर्टहरू कसरी Export वा प्रिन्ट गर्ने?",
    answerEn:
      "Use the Export (CSV/Excel) or Print / Save as PDF controls available on supported report screens inside your BYAPARSUTRA workspace. Custom report formats are supported on the Enterprise plan.",
    answerNe:
      "तपाईंको BYAPARSUTRA प्रणालीका रिपोर्ट पृष्ठमा उपलब्ध Export (CSV/Excel) वा Print / Save as PDF विकल्पबाट रिपोर्ट निकाल्न सकिन्छ। विशेष अनुकूलित रिपोर्ट Enterprise योजनामा उपलब्ध हुन्छ।",
    stepsEn: [
      "Open the report you want to save and apply your date/branch filters.",
      "Click Export (where available) or Print > Save as PDF.",
    ],
    stepsNe: [
      "चाहिएको रिपोर्ट खोली मिति र शाखा फिल्टर लगाउनुहोस्।",
      "उपलब्ध Export बटन थिच्नुहोस् वा Print > Save as PDF प्रयोग गर्नुहोस्।",
    ],
    keywordsEn: ["export", "download csv", "excel report", "pdf report", "accountant"],
    keywordsNe: ["डाउनलोड", "एक्सेल", "पीडीएफ", "एक्सपोर्ट"],
    relatedIds: ["rep_monthly", "rep_profit", "sub_plans"],
  },

  // --- I. Account & Security (5) ---
  {
    id: "sec_change_pw",
    category: "account_security",
    questionEn: "How do I change my password?",
    questionNe: "मेरो पासवर्ड (Password) कसरी परिवर्तन गर्ने?",
    answerEn: "Update your password anytime from your Account Profile / Security settings inside BYAPARSUTRA.",
    answerNe: "BYAPARSUTRA भित्र Account Profile / Security सेटिङबाट जुनसुकै बेला पासवर्ड परिवर्तन गर्न सकिन्छ।",
    stepsEn: [
      "Log in to https://app.byaparsutra.cv and open your Profile / Account Settings.",
      "Enter your current password, followed by a strong new password.",
      "Save the update and use the new password on your next login.",
    ],
    stepsNe: [
      "https://app.byaparsutra.cv मा लगइन गरी Profile / Account Settings खोल्नुहोस्।",
      "हालको पासवर्ड र नयाँ बलियो पासवर्ड प्रविष्ट गर्नुहोस्।",
      "सुरक्षित गर्नुहोस् र अर्को पटक नयाँ पासवर्डले लगइन गर्नुहोस्।",
    ],
    keywordsEn: ["change password", "update password", "new password", "security settings"],
    keywordsNe: ["पासवर्ड बदल्ने", "परिवर्तन", "सुरक्षा"],
    relatedIds: ["sec_forgot_pw", "sec_logout", "sec_locked"],
  },
  {
    id: "sec_forgot_pw",
    category: "account_security",
    questionEn: "What should I do if I forget my password?",
    questionNe: "पासवर्ड बिर्सेमा (Forgot Password) के गर्ने?",
    answerEn:
      "Staff users should ask their Shop Owner or Admin to reset their credentials in Staff & Permissions. Shop Owners can use the login page reset option (if enabled) or contact BYAPARSUTRA Support for verified account recovery.",
    answerNe:
      "कर्मचारीले पासवर्ड बिर्सेमा Shop Owner वा एडमिनसँग रिसेट अनुरोध गर्न सक्नुहुन्छ। Shop Owner ले लगइन पृष्ठको रिसेट विकल्प वा प्रमाणित पहिचानसहित BYAPARSUTRA Support मा सम्पर्क गर्न सक्नुहुन्छ।",
    stepsEn: [
      "If you are a staff member, contact your Shop Owner to issue a password reset.",
      "If you are the Shop Owner, check 'Forgot Password' on https://app.byaparsutra.cv or reach out via Contact Support.",
    ],
    stepsNe: [
      "कर्मचारी हुनुहुन्छ भने आफ्नो Shop Owner सँग पासवर्ड रिसेट माग्नुहोस्।",
      "Shop Owner हुनुहुन्छ भने लगइन पृष्ठको 'Forgot Password' जाँच गर्नुहोस् वा Contact Support मा सम्पर्क गर्नुहोस्।",
    ],
    keywordsEn: ["forgot password", "reset password", "cant login", "lost password"],
    keywordsNe: ["पासवर्ड बिर्सिएँ", "रिसेट", "लगइन भएन"],
    relatedIds: ["sec_change_pw", "sec_locked", "gs_login"],
  },
  {
    id: "sec_locked",
    category: "account_security",
    questionEn: "Why is my account locked?",
    questionNe: "मेरो खाता किन लक (Locked) भयो?",
    answerEn:
      "An account may be temporarily locked or inaccessible due to repeated failed password attempts, a deactivated staff profile, or an expired shop subscription.",
    answerNe:
      "धेरै पटक गलत पासवर्ड हान्दा सुरक्षाका कारण, कर्मचारी खाता निष्क्रिय गरिँदा, वा पसलको सदस्यता अवधि सकिँदा खाता लक वा रोकिन सक्छ।",
    stepsEn: [
      "Wait briefly if temporary brute-force lockout was triggered, or verify Caps Lock and username.",
      "If you are staff, confirm with your Shop Owner that your account is still Active.",
      "For owner account lockouts or subscription holds, contact BYAPARSUTRA Support.",
    ],
    stepsNe: [
      "गलत पासवर्डका कारण अस्थायी रोक भए केही समय पर्खनुहोस् र सही विवरण जाँच गर्नुहोस्।",
      "कर्मचारी भए Shop Owner सँग खाता Active छ भनी बुझ्नुहोस्।",
      "सञ्चालक खाता वा सदस्यता सम्बन्धी समस्या भए BYAPARSUTRA Support मा सम्पर्क गर्नुहोस्।",
    ],
    keywordsEn: ["locked", "disabled", "suspended", "login error", "blocked account"],
    keywordsNe: ["लक", "बन्द", "खाता रोकिनु"],
    relatedIds: ["sec_forgot_pw", "st_deactivate", "sub_expire"],
  },
  {
    id: "sec_logout",
    category: "account_security",
    questionEn: "How do I log out securely?",
    questionNe: "सुरक्षित रूपमा लगआउट (Log out) कसरी गर्ने?",
    answerEn:
      "Always use the Logout button inside your profile/navigation menu on shared shop counter computers rather than simply closing the browser tab.",
    answerNe:
      "साझा पसल काउन्टर कम्प्युटरमा काम सकिएपछि ब्राउजर ट्याब सिधै बन्द नगरी सधैँ मेनु वा प्रोफाइलभित्रको Logout बटन प्रयोग गर्नुहोस्।",
    stepsEn: [
      "Open your user profile menu or sidebar footer inside BYAPARSUTRA.",
      "Click Log Out and confirm you return to the login screen.",
    ],
    stepsNe: [
      "BYAPARSUTRA भित्र आफ्नो प्रोफाइल मेनु वा साइडबार खोल्नुहोस्।",
      "Log Out मा क्लिक गरी लगइन स्क्रिन फर्किएको पक्का गर्नुहोस्।",
    ],
    keywordsEn: ["sign out", "logout", "shared pc", "counter security"],
    keywordsNe: ["लगआउट", "बाहिरिने", "सुरक्षित"],
    relatedIds: ["sec_change_pw", "gs_login", "st_owner"],
  },
  {
    id: "sec_backup",
    category: "account_security",
    questionEn: "How do I back up my data?",
    questionNe: "व्यापारको डेटा ब्याकअप (Backup) कसरी राख्ने?",
    answerEn:
      "Keep periodic local copies by exporting key sales, purchase, inventory, and customer ledger reports (where export is available). Workspace backup schedules depend on your hosting setup—ask technical support for details.",
    answerNe:
      "आवश्यक बिक्री, खरिद, स्टक र उधारो रिपोर्टहरू नियमित रूपमा Export गरी सुरक्षित प्रतिलिपि राख्नुहोस्। प्रणाली स्तरको ब्याकअप नीतिबारे प्राविधिक सहयोगसँग बुझ्न सक्नुहुन्छ।",
    stepsEn: [
      "Export monthly sales, inventory, and customer balance reports regularly for offline safekeeping.",
      "Contact BYAPARSUTRA Technical Support if you need guidance on backup policies for your deployment.",
    ],
    stepsNe: [
      "नियमित रूपमा मासिक बिक्री, स्टक र ग्राहक बाँकी विवरण Export गरी सुरक्षित राख्नुहोस्।",
      "तपाईंको प्रणालीको स्वचालित ब्याकअप व्यवस्थाबारे प्राविधिक सहयोगसँग जानकारी लिनुहोस्।",
    ],
    keywordsEn: ["backup", "data safety", "export data", "restore", "protect data"],
    keywordsNe: ["ब्याकअप", "डेटा सुरक्षा", "सुरक्षित राख्ने"],
    relatedIds: ["rep_export", "sub_tech_support", "sec_logout"],
  },

  // --- J. Subscription & Renewal (5) ---
  {
    id: "sub_plans",
    category: "subscription_renewal",
    questionEn: "What plans are available?",
    questionNe: "कुन-कुन योजना (Plans) उपलब्ध छन्?",
    answerEn:
      "BYAPARSUTRA offers three tiers on the Pricing page: Starter (Free for single-shop basic POS & stock), Business (Price TBD — adds advanced inventory, barcode, warranty/serial, udhaar, and planned AI insights), and Enterprise (Custom Pricing for multi-branch, permissions, and custom integrations).",
    answerNe:
      "BYAPARSUTRA मा तीन योजना छन्: Starter (निःशुल्क — एकल पसलको आधारभूत POS र स्टक), Business (मूल्य TBD — उन्नत स्टक, बारकोड, वारेन्टी, उधारो र योजनाबद्ध AI), र Enterprise (आवश्यकता अनुसार — बहु-शाखा, विशेष अनुमति र कस्टम इन्टिग्रेसन)।",
    stepsEn: [],
    stepsNe: [],
    keywordsEn: ["pricing", "plans", "starter", "business", "enterprise", "free", "cost", "tbd"],
    keywordsNe: ["योजना", "मूल्य", "स्टार्टर", "बिजनेस", "निःशुल्क"],
    relatedIds: ["sub_purchase", "gs_small_shops", "inv_warehouses"],
  },
  {
    id: "sub_purchase",
    category: "subscription_renewal",
    questionEn: "How do I purchase a plan?",
    questionNe: "योजना (Plan) कसरी खरिद वा सुरु गर्ने?",
    answerEn:
      "Online automated payment gateway checkout is not enabled on this public website. Start free on Starter via the Login portal, or use Contact Sales on the Pricing page / Contact Support here to arrange Business or Enterprise onboarding.",
    answerNe:
      "यस सार्वजनिक वेबसाइटमा अनलाइन भुक्तानी गेटवे जोडिएको छैन। Starter योजना Login बाट सुरु गर्न सकिन्छ, र Business वा Enterprise योजनाका लागि मूल्य योजना पृष्ठको Contact Sales वा यहाँको Contact Support मार्फत सम्पर्क गर्नुपर्छ।",
    stepsEn: [
      "Review plan features on the Pricing page.",
      "Submit your shop details via Contact Sales or reach out directly by email/phone.",
      "Our team confirms onboarding and billing terms before activating paid tiers.",
    ],
    stepsNe: [
      "Pricing पृष्ठमा योजनाका सुविधाहरू तुलना गर्नुहोस्।",
      "Contact Sales वा इमेल/फोनमार्फत पसलको विवरण पठाउनुहोस्।",
      "टिमले अनबोर्डिङ र शुल्क प्रक्रिया पुष्टि गरेपछि योजना सक्रिय हुन्छ।",
    ],
    keywordsEn: ["buy", "subscribe", "upgrade", "payment", "activate plan"],
    keywordsNe: ["खरिद", "किन्ने", "अपग्रेड", "सदस्यता लिने"],
    relatedIds: ["sub_plans", "sub_renew", "gs_contact_seller"],
  },
  {
    id: "sub_renew",
    category: "subscription_renewal",
    questionEn: "How do I renew my subscription?",
    questionNe: "सदस्यता नवीकरण (Renewal) कसरी गर्ने?",
    answerEn:
      "Contact BYAPARSUTRA Support or your seller before your billing period ends to confirm renewal terms and extend your shop workspace access.",
    answerNe:
      "सदस्यता अवधि सकिनुअघि नै BYAPARSUTRA Support वा आफ्नो बिक्रेतासँग सम्पर्क गरी नवीकरण प्रक्रिया पूरा गर्नुहोस्।",
    stepsEn: [
      "Reach out via Email Support or Contact Seller with your shop name and registered email.",
      "Complete the agreed renewal arrangement with your seller so your workspace remains active uninterrupted.",
    ],
    stepsNe: [
      "पसलको नाम र दर्ता इमेल सहित Email Support वा बिक्रेतासँग सम्पर्क गर्नुहोस्।",
      "तोकिएको नवीकरण प्रक्रिया पूरा भएपछि तपाईंको पहुँच निरन्तर रहन्छ।",
    ],
    keywordsEn: ["renew", "extend", "subscription renewal", "billing cycle"],
    keywordsNe: ["नवीकरण", "थप्ने", "म्याद थप्ने"],
    relatedIds: ["sub_expire", "sub_purchase", "sub_tech_support"],
  },
  {
    id: "sub_expire",
    category: "subscription_renewal",
    questionEn: "What happens when my plan expires?",
    questionNe: "योजनाको म्याद सकिएमा (Expire) के हुन्छ?",
    answerEn:
      "If a commercial subscription expires without renewal, active shop operations or new billing access may be paused until renewed, while your stored business records are preserved according to account terms. Contact support to renew promptly.",
    answerNe:
      "नवीकरण नगरी व्यावसायिक योजनाको म्याद सकिएमा सक्रिय बिलिङ पहुँच रोकिन सक्छ, तर खाताका अभिलेख नियमअनुसार सुरक्षित राखिन्छन्। तुरुन्त पुनः सुचारु गर्न Support मा सम्पर्क गर्नुहोस्।",
    stepsEn: [],
    stepsNe: [],
    keywordsEn: ["expired", "expiry", "suspended", "data after expiry", "renewal overdue"],
    keywordsNe: ["म्याद सकिएमा", "एक्सपायर", "रोकिन्छ"],
    relatedIds: ["sub_renew", "sec_locked", "sub_tech_support"],
  },
  {
    id: "sub_tech_support",
    category: "subscription_renewal",
    questionEn: "How do I contact technical support?",
    questionNe: "प्राविधिक सहयोग (Technical Support) सँग कसरी सम्पर्क गर्ने?",
    answerEn:
      "Use the configured channels in the Contact Support section on this page (Email Support or Phone/Seller Contact) and include your shop name, page name, and a brief description of the issue.",
    answerNe:
      "यस पृष्ठको Contact Support खण्डमा रहेका इमेल वा फोन माध्यमबाट पसलको नाम, समस्या देखिएको खण्ड र छोटो विवरण सहित सम्पर्क गर्नुहोस्।",
    stepsEn: [
      "Check the FAQ knowledge base or Support Assistant first for instant setup answers.",
      "If the issue persists, go to Contact Support on this page and email or call using the configured details.",
    ],
    stepsNe: [
      "पहिलो चरणमा FAQ ज्ञान आधार वा सहयोग सहायकमा उत्तर खोज्नुहोस्।",
      "समाधान नभएमा यसै पृष्ठको Contact Support मा दिइएको इमेल वा फोनमा सम्पर्क गर्नुहोस्।",
    ],
    keywordsEn: ["technical support", "helpdesk", "customer care", "contact support", "bug"],
    keywordsNe: ["प्राविधिक सहयोग", "हेल्पडेस्क", "सम्पर्क"],
    relatedIds: ["gs_contact_seller", "sub_renew", "sec_forgot_pw"],
  },
];

/* ==========================================================================
   5. PURE LOGIC HELPERS (Exported for unit tests & shared by Hero/FAQ/Chatbot)
   ========================================================================== */

const ROMANIZED_SYNONYMS = {
  udharo: ["udhaar", "credit", "due", "ledger", "उधारो"],
  udhar: ["udhaar", "credit", "due", "उधारो"],
  baki: ["outstanding", "due", "balance", "बाँकी"],
  khata: ["ledger", "statement", "credit", "खाता"],
  nafa: ["profit", "margin", "नाफा"],
  bill: ["invoice", "pos", "receipt", "बिल"],
  pasal: ["shop", "store", "पसल"],
  saman: ["product", "stock", "inventory", "सामान"],
  karmachari: ["staff", "user", "cashier", "कर्मचारी"],
  kinnu: ["purchase", "buy", "खरिद"],
  bechnu: ["sale", "sell", "बिक्री"],
  bechne: ["sale", "sell", "बिक्री"],
  hisab: ["report", "accounting", "statement", "हिसाब"],
  bhuktani: ["payment", "cash", "qr", "भुक्तानी"],
};

function getNextTheme(currentTheme) {
  return currentTheme === "dark" ? "light" : "dark";
}

function getNextLang(currentLang) {
  return currentLang === "ne" ? "en" : "ne";
}

function getSupportTranslation(lang, key) {
  const dict = SUPPORT_TRANSLATIONS[lang] || SUPPORT_TRANSLATIONS.en;
  if (Object.prototype.hasOwnProperty.call(dict, key)) {
    return dict[key];
  }
  return SUPPORT_TRANSLATIONS.en[key] || "";
}

function normalizeQueryText(input) {
  return String(input || "")
    .toLowerCase()
    .replace(/[?।!,.:;"'()[\]{}]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenizeQuery(input) {
  const stopWords = new Set([
    "how",
    "do",
    "i",
    "can",
    "to",
    "a",
    "an",
    "the",
    "is",
    "are",
    "in",
    "on",
    "for",
    "of",
    "what",
    "when",
    "why",
    "my",
    "me",
    "with",
    "and",
    "or",
    "कसरी",
    "के",
    "म",
    "मेरो",
    "हो",
    "छ",
    "छन्",
    "गर्ने",
    "मा",
    "र",
    "वा",
    "लागि",
  ]);
  const normalized = normalizeQueryText(input);
  if (!normalized) return [];
  const rawTokens = normalized.split(" ").filter((t) => t.length >= 2 && !stopWords.has(t));
  const expanded = new Set(rawTokens);
  for (const token of rawTokens) {
    if (Object.prototype.hasOwnProperty.call(ROMANIZED_SYNONYMS, token)) {
      ROMANIZED_SYNONYMS[token].forEach((syn) => expanded.add(syn));
    }
  }
  return Array.from(expanded);
}

function scoreFaqEntry(faq, rawQuery) {
  const queryNorm = normalizeQueryText(rawQuery);
  if (!queryNorm || queryNorm.length < 2) return 0;

  const qEn = normalizeQueryText(faq.questionEn);
  const qNe = normalizeQueryText(faq.questionNe);
  const aEn = normalizeQueryText(faq.answerEn);
  const aNe = normalizeQueryText(faq.answerNe);
  const kwEn = (faq.keywordsEn || []).map(normalizeQueryText);
  const kwNe = (faq.keywordsNe || []).map(normalizeQueryText);

  let score = 0;

  if (qEn === queryNorm || qNe === queryNorm) {
    score += 120;
  } else if (qEn.includes(queryNorm) || qNe.includes(queryNorm)) {
    score += 60;
  }

  for (const kw of [...kwEn, ...kwNe]) {
    if (kw && queryNorm === kw) score += 50;
    else if (kw && queryNorm.includes(kw)) score += 26;
    else if (kw && kw.includes(queryNorm) && queryNorm.length >= 3) score += 20;
  }

  const tokens = tokenizeQuery(rawQuery);
  if (tokens.length === 0) return score;

  let matchedTokenCount = 0;
  for (const tok of tokens) {
    let tokenMatched = false;
    if (qEn.includes(tok) || qNe.includes(tok)) {
      score += 18;
      tokenMatched = true;
    }
    if (kwEn.some((k) => k.includes(tok)) || kwNe.some((k) => k.includes(tok))) {
      score += 15;
      tokenMatched = true;
    }
    if (aEn.includes(tok) || aNe.includes(tok)) {
      score += 6;
      tokenMatched = true;
    }
    if (tokenMatched) matchedTokenCount += 1;
  }

  if (matchedTokenCount >= 2) {
    score += matchedTokenCount * 8;
  }

  return score;
}

function searchFaqs(query, options = {}) {
  const category = options.category || "all";
  const limit = typeof options.limit === "number" ? options.limit : FAQ_DATASET.length;
  const trimmed = String(query || "").trim();

  const pool =
    category && category !== "all"
      ? FAQ_DATASET.filter((item) => item.category === category)
      : FAQ_DATASET;

  if (!trimmed) {
    return pool.slice(0, limit).map((item) => ({ item, score: 1 }));
  }

  const scored = pool
    .map((item) => ({ item, score: scoreFaqEntry(item, trimmed) }))
    .filter((entry) => entry.score >= 16)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit);
}

function answerChatbotQuery(query, lang = "en") {
  const currentLang = lang === "ne" ? "ne" : "en";
  const trimmed = String(query || "").trim();
  if (!trimmed) {
    return {
      matched: false,
      faq: null,
      replyText: UNKNOWN_FALLBACK[currentLang],
      relatedFaqs: [],
    };
  }

  const results = searchFaqs(trimmed, { limit: 3 });
  if (results.length === 0 || results[0].score < 18) {
    return {
      matched: false,
      faq: null,
      replyText: UNKNOWN_FALLBACK[currentLang],
      relatedFaqs: [],
    };
  }

  const best = results[0].item;
  const relatedFaqs = (best.relatedIds || [])
    .map((id) => FAQ_DATASET.find((f) => f.id === id))
    .filter(Boolean);

  return {
    matched: true,
    faq: best,
    replyText: currentLang === "ne" ? best.answerNe : best.answerEn,
    steps: currentLang === "ne" ? best.stepsNe || [] : best.stepsEn || [],
    relatedFaqs,
  };
}

function getCategoryArticleCounts() {
  const counts = {};
  for (const cat of HELP_CATEGORIES) {
    counts[cat.id] = 0;
  }
  for (const item of FAQ_DATASET) {
    if (Object.prototype.hasOwnProperty.call(counts, item.category)) {
      counts[item.category] += 1;
    }
  }
  return counts;
}

function resolveContactChannels(config = SUPPORT_CONFIG) {
  const waRaw = (config.whatsappNumber || "").trim();
  const waDigits = waRaw.replace(/\D/g, "");
  const email = (config.email || "").trim();
  const phone = (config.phone || "").trim();
  const hoursEn = (config.businessHoursEn || "").trim();
  const hoursNe = (config.businessHoursNe || "").trim();

  return {
    whatsapp: {
      configured: waDigits.length >= 7,
      display: waRaw,
      href: waDigits.length >= 7 ? `https://wa.me/${waDigits}` : "",
    },
    email: {
      configured: email.includes("@"),
      display: email,
      href: email.includes("@") ? `mailto:${config.emailAddressForMailto || email}` : "",
    },
    phone: {
      configured: phone.replace(/\D/g, "").length >= 7,
      display: phone,
      href: config.phoneHref || (phone ? `tel:${phone.replace(/[^+\d]/g, "")}` : ""),
    },
    hours: {
      configured: Boolean(hoursEn || hoursNe),
      en: hoursEn,
      ne: hoursNe || hoursEn,
    },
  };
}

function validateSupportTicketForm(fields, lang = "en") {
  const errors = {};
  const name = (fields.name || "").trim();
  const email = (fields.email || "").trim();
  const subject = (fields.subject || "").trim();
  const description = (fields.description || "").trim();

  if (name.length < 2) {
    errors.name = getSupportTranslation(lang, "err_tk_name");
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    errors.email = getSupportTranslation(lang, "err_tk_email");
  }
  if (subject.length < 4) {
    errors.subject = getSupportTranslation(lang, "err_tk_subject");
  }
  if (description.length < 12) {
    errors.description = getSupportTranslation(lang, "err_tk_desc");
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

function buildTicketMailtoHref(fields) {
  const subject = encodeURIComponent(
    `[BYAPARSUTRA Support] ${(fields.subject || "Support Request").trim()}`
  );
  const bodyLines = [
    `Name: ${(fields.name || "").trim()}`,
    `Email: ${(fields.email || "").trim()}`,
    `Category: ${(fields.category || "getting_started").trim()}`,
    "",
    (fields.description || "").trim(),
  ];
  const body = encodeURIComponent(bodyLines.join("\n"));
  return `mailto:${SUPPORT_CONFIG.emailAddressForMailto}?subject=${subject}&body=${body}`;
}

/* ==========================================================================
   6. SVG ICON HELPER (Safe static paths, no external icon CDN dependency)
   ========================================================================== */

function getCategorySvg(iconName) {
  const paths = {
    rocket:
      '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>',
    receipt:
      '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/>',
    boxes:
      '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    barcode:
      '<path d="M3 5v14"/><path d="M8 5v14"/><path d="M12 5v14"/><path d="M17 5v14"/><path d="M21 5v14"/>',
    users:
      '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    shield:
      '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    ledger:
      '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h6"/><path d="M8 11h8"/>',
    chart:
      '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    lock:
      '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    card:
      '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>',
  };
  return `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[iconName] || paths.receipt}</svg>`;
}

/* ==========================================================================
   7. DOM INITIALIZATION & INTERACTIONS
   ========================================================================== */

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    let currentLang = "en";
    let activeCategory = "all";
    let faqSearchQuery = "";
    let openFaqId = FAQ_DATASET[0].id;
    let openGuideId = POPULAR_GUIDES[0].id;
    let lastSubmittedTicket = null;
    let chatHistory = [];

    try {
      const savedLang = localStorage.getItem("byaparsutra_lang");
      if (savedLang === "ne" || savedLang === "en") {
        currentLang = savedLang;
      }
    } catch (e) {
      // Ignore storage restrictions
    }

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Login links & year
    document.querySelectorAll("[data-login-link]").forEach((el) => {
      el.setAttribute("href", ERP_LOGIN_URL);
    });
    const yearEl = document.getElementById("copyright-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // DOM refs
    const categoriesGrid = document.getElementById("categories-grid");
    const guidesGrid = document.getElementById("guides-grid");
    const faqCategoryTabs = document.getElementById("faq-category-tabs");
    const faqAccordionList = document.getElementById("faq-accordion-list");
    const faqCountNote = document.getElementById("faq-count-note");
    const faqFilterInput = document.getElementById("faq-filter-input");
    const heroSearchInput = document.getElementById("hero-search-input");
    const heroSearchClear = document.getElementById("hero-search-clear");
    const heroSearchResults = document.getElementById("hero-search-results");
    const heroSuggested = document.getElementById("hero-suggested-questions");
    const kbSummaryEl = document.getElementById("kb-article-summary");
    const contactCardsGrid = document.getElementById("contact-cards-grid");
    const ticketCategorySelect = document.getElementById("ticket-category");
    const ticketFeedback = document.getElementById("ticket-feedback");

    // Chatbot DOM refs
    const chatbotPanel = document.getElementById("chatbot-panel");
    const chatbotLauncher = document.getElementById("chatbot-launcher");
    const chatbotClose = document.getElementById("chatbot-close");
    const chatbotClear = document.getElementById("chatbot-clear");
    const chatbotShortcuts = document.getElementById("chatbot-shortcuts");
    const chatbotMessages = document.getElementById("chatbot-messages");
    const chatbotSuggestions = document.getElementById("chatbot-suggestions");
    const chatbotForm = document.getElementById("chatbot-form");
    const chatbotInput = document.getElementById("chatbot-input");

    function getCategoryTitle(catId, lang) {
      const cat = HELP_CATEGORIES.find((c) => c.id === catId);
      if (!cat) return "";
      return lang === "ne" ? cat.titleNe : cat.titleEn;
    }

    function openFaqInAccordion(faqId) {
      const faq = FAQ_DATASET.find((f) => f.id === faqId);
      if (!faq) return;
      activeCategory = "all";
      faqSearchQuery = "";
      if (faqFilterInput) faqFilterInput.value = "";
      openFaqId = faq.id;
      renderCategories();
      renderFaqCategoryTabs();
      renderFaqAccordion(faq.id);
      const targetEl = document.getElementById(`faq-item-${faq.id}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
      }
    }

    // 2. Render Hero Suggested Questions & Live Search Results
    const HERO_SUGGESTED_IDS = [
      "pos_create_invoice",
      "inv_add_product",
      "cr_record",
      "pb_scan",
      "war_check",
      "sec_forgot_pw",
    ];

    function renderHeroSuggested() {
      if (!heroSuggested) return;
      heroSuggested.innerHTML = "";
      HERO_SUGGESTED_IDS.forEach((id) => {
        const faq = FAQ_DATASET.find((f) => f.id === id);
        if (!faq) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "suggested-btn";
        btn.textContent = currentLang === "ne" ? faq.questionNe : faq.questionEn;
        btn.addEventListener("click", () => {
          if (heroSearchResults) heroSearchResults.hidden = true;
          openFaqInAccordion(faq.id);
        });
        heroSuggested.appendChild(btn);
      });
    }

    function renderHeroSearchResults(query) {
      if (!heroSearchResults) return;
      const trimmed = String(query || "").trim();
      if (heroSearchClear) {
        heroSearchClear.hidden = trimmed.length === 0;
      }
      if (!trimmed) {
        heroSearchResults.hidden = true;
        heroSearchResults.innerHTML = "";
        return;
      }

      const matches = searchFaqs(trimmed, { limit: 6 });
      heroSearchResults.innerHTML = "";
      heroSearchResults.hidden = false;

      const head = document.createElement("div");
      head.className = "search-results-head tabular-nums";
      head.textContent = `${getSupportTranslation(currentLang, "bot_search_matches_hdr")} · ${matches.length}`;
      heroSearchResults.appendChild(head);

      if (matches.length === 0) {
        const empty = document.createElement("div");
        empty.className = "search-empty-state";
        const msg = document.createElement("span");
        msg.textContent = getSupportTranslation(currentLang, "bot_search_no_match");
        const askBtn = document.createElement("button");
        askBtn.type = "button";
        askBtn.className = "btn btn-secondary";
        askBtn.textContent = getSupportTranslation(currentLang, "bot_ask_assistant_cta");
        askBtn.addEventListener("click", () => {
          openChatbot();
          submitChatQuestion(trimmed);
        });
        empty.appendChild(msg);
        empty.appendChild(askBtn);
        heroSearchResults.appendChild(empty);
        return;
      }

      matches.forEach(({ item }) => {
        const row = document.createElement("button");
        row.type = "button";
        row.className = "search-result-item";

        const meta = document.createElement("span");
        meta.className = "search-result-meta";
        meta.textContent = getCategoryTitle(item.category, currentLang);

        const title = document.createElement("span");
        title.className = "search-result-title";
        title.textContent = currentLang === "ne" ? item.questionNe : item.questionEn;

        const snippet = document.createElement("span");
        snippet.className = "search-result-snippet";
        const ans = currentLang === "ne" ? item.answerNe : item.answerEn;
        snippet.textContent = ans.length > 130 ? `${ans.slice(0, 127)}...` : ans;

        row.appendChild(meta);
        row.appendChild(title);
        row.appendChild(snippet);
        row.addEventListener("click", () => {
          heroSearchResults.hidden = true;
          openFaqInAccordion(item.id);
        });
        heroSearchResults.appendChild(row);
      });
    }

    if (heroSearchInput) {
      heroSearchInput.addEventListener("input", () => {
        renderHeroSearchResults(heroSearchInput.value);
      });
    }
    if (heroSearchClear && heroSearchInput) {
      heroSearchClear.addEventListener("click", () => {
        heroSearchInput.value = "";
        renderHeroSearchResults("");
        heroSearchInput.focus();
      });
    }
    const heroSearchForm = document.getElementById("hero-search-form");
    if (heroSearchForm && heroSearchInput) {
      heroSearchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        renderHeroSearchResults(heroSearchInput.value);
      });
    }

    // 3. Render 10 Help Categories
    function renderCategories() {
      if (!categoriesGrid) return;
      const counts = getCategoryArticleCounts();
      const unitLabel = getSupportTranslation(currentLang, "cat_articles_unit");
      categoriesGrid.innerHTML = "";

      HELP_CATEGORIES.forEach((cat) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `category-card${activeCategory === cat.id ? " is-selected" : ""}`;
        btn.setAttribute("data-category-card", cat.id);

        const iconBox = document.createElement("span");
        iconBox.className = "category-icon-box";
        iconBox.innerHTML = getCategorySvg(cat.icon);

        const title = document.createElement("h3");
        title.className = "category-card-title";
        title.textContent = currentLang === "ne" ? cat.titleNe : cat.titleEn;

        const desc = document.createElement("p");
        desc.className = "category-card-desc";
        desc.textContent = currentLang === "ne" ? cat.descNe : cat.descEn;

        const count = document.createElement("span");
        count.className = "category-card-count tabular-nums";
        count.textContent = `${counts[cat.id] || 0} ${unitLabel}`;

        btn.appendChild(iconBox);
        btn.appendChild(title);
        btn.appendChild(desc);
        btn.appendChild(count);

        btn.addEventListener("click", () => {
          activeCategory = cat.id;
          faqSearchQuery = "";
          if (faqFilterInput) faqFilterInput.value = "";
          const firstMatch = FAQ_DATASET.find((f) => f.category === cat.id);
          if (firstMatch) openFaqId = firstMatch.id;
          renderCategories();
          renderFaqCategoryTabs();
          renderFaqAccordion(firstMatch ? firstMatch.id : null);
          const faqSection = document.getElementById("faq-knowledge-base");
          if (faqSection) {
            faqSection.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
          }
        });

        categoriesGrid.appendChild(btn);
      });
    }

    // 4. Render 8 Popular Guides
    function renderGuides() {
      if (!guidesGrid) return;
      guidesGrid.innerHTML = "";
      const stepsWord = getSupportTranslation(currentLang, "guides_steps_lbl");

      POPULAR_GUIDES.forEach((guide) => {
        const isExpanded = openGuideId === guide.id;
        const card = document.createElement("article");
        card.className = "guide-card";

        const trigger = document.createElement("button");
        trigger.type = "button";
        trigger.className = "guide-trigger";
        trigger.setAttribute("aria-expanded", String(isExpanded));
        trigger.setAttribute("aria-controls", `guide-panel-${guide.id}`);

        const copy = document.createElement("div");
        copy.className = "guide-head-copy";

        const meta = document.createElement("span");
        meta.className = "guide-meta tabular-nums";
        const steps = currentLang === "ne" ? guide.stepsNe : guide.stepsEn;
        meta.textContent = `${getCategoryTitle(guide.category, currentLang)} · ${steps.length} ${stepsWord}`;

        const title = document.createElement("h3");
        title.className = "guide-title";
        title.textContent = currentLang === "ne" ? guide.titleNe : guide.titleEn;

        const summary = document.createElement("p");
        summary.className = "guide-summary";
        summary.textContent = currentLang === "ne" ? guide.summaryNe : guide.summaryEn;

        copy.appendChild(meta);
        copy.appendChild(title);
        copy.appendChild(summary);

        const chev = document.createElement("span");
        chev.className = "guide-chevron";
        chev.innerHTML =
          '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

        trigger.appendChild(copy);
        trigger.appendChild(chev);

        const panel = document.createElement("div");
        panel.className = "guide-panel";
        panel.id = `guide-panel-${guide.id}`;
        panel.hidden = !isExpanded;

        const ol = document.createElement("ol");
        ol.className = "guide-steps";
        steps.forEach((stepText) => {
          const li = document.createElement("li");
          li.textContent = stepText;
          ol.appendChild(li);
        });
        panel.appendChild(ol);

        const plannedText = currentLang === "ne" ? guide.plannedNoteNe : guide.plannedNoteEn;
        if (plannedText) {
          const note = document.createElement("p");
          note.className = "guide-planned-note";
          note.textContent = plannedText;
          panel.appendChild(note);
        }

        trigger.addEventListener("click", () => {
          const willOpen = openGuideId !== guide.id;
          openGuideId = willOpen ? guide.id : null;
          renderGuides();
        });

        card.appendChild(trigger);
        card.appendChild(panel);
        guidesGrid.appendChild(card);
      });
    }

    // 5. Render FAQ Category Tabs & Accordion (Shared FAQ_DATASET)
    function renderFaqCategoryTabs() {
      if (!faqCategoryTabs) return;
      faqCategoryTabs.innerHTML = "";

      const allBtn = document.createElement("button");
      allBtn.type = "button";
      allBtn.role = "tab";
      allBtn.className = `faq-cat-tab${activeCategory === "all" ? " is-active" : ""}`;
      allBtn.setAttribute("aria-selected", String(activeCategory === "all"));
      allBtn.textContent = getSupportTranslation(currentLang, "faq_all_categories");
      allBtn.addEventListener("click", () => {
        activeCategory = "all";
        renderCategories();
        renderFaqCategoryTabs();
        renderFaqAccordion(null);
      });
      faqCategoryTabs.appendChild(allBtn);

      HELP_CATEGORIES.forEach((cat) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.role = "tab";
        btn.className = `faq-cat-tab${activeCategory === cat.id ? " is-active" : ""}`;
        btn.setAttribute("aria-selected", String(activeCategory === cat.id));
        btn.textContent = currentLang === "ne" ? cat.titleNe : cat.titleEn;
        btn.addEventListener("click", () => {
          activeCategory = cat.id;
          const first = FAQ_DATASET.find((f) => f.category === cat.id);
          openFaqId = first ? first.id : null;
          renderCategories();
          renderFaqCategoryTabs();
          renderFaqAccordion(openFaqId);
        });
        faqCategoryTabs.appendChild(btn);
      });
    }

    function renderFaqAccordion(highlightId = null) {
      if (!faqAccordionList) return;
      const results = searchFaqs(faqSearchQuery, { category: activeCategory });
      faqAccordionList.innerHTML = "";

      if (faqCountNote) {
        faqCountNote.textContent = `${getSupportTranslation(currentLang, "faq_showing_prefix")} ${results.length} ${getSupportTranslation(currentLang, "faq_of")} ${FAQ_DATASET.length} ${getSupportTranslation(currentLang, "faq_questions_unit")}`;
      }

      if (results.length === 0) {
        const empty = document.createElement("div");
        empty.className = "faq-empty-box";
        const p = document.createElement("p");
        p.textContent = getSupportTranslation(currentLang, "faq_no_results");
        const resetBtn = document.createElement("button");
        resetBtn.type = "button";
        resetBtn.className = "btn btn-secondary";
        resetBtn.textContent = getSupportTranslation(currentLang, "faq_reset_filter");
        resetBtn.addEventListener("click", () => {
          activeCategory = "all";
          faqSearchQuery = "";
          if (faqFilterInput) faqFilterInput.value = "";
          openFaqId = FAQ_DATASET[0].id;
          renderCategories();
          renderFaqCategoryTabs();
          renderFaqAccordion(null);
        });
        empty.appendChild(p);
        empty.appendChild(resetBtn);
        faqAccordionList.appendChild(empty);
        return;
      }

      results.forEach(({ item }) => {
        const isOpen = openFaqId === item.id;
        const card = document.createElement("article");
        card.className = `faq-item${highlightId === item.id ? " is-highlighted" : ""}`;
        card.id = `faq-item-${item.id}`;

        const trigger = document.createElement("button");
        trigger.type = "button";
        trigger.className = "faq-trigger";
        trigger.setAttribute("aria-expanded", String(isOpen));
        trigger.setAttribute("aria-controls", `faq-panel-${item.id}`);

        const qWrap = document.createElement("div");
        qWrap.className = "faq-q-wrap";

        const meta = document.createElement("span");
        meta.className = "faq-q-meta";
        meta.textContent = getCategoryTitle(item.category, currentLang);

        const qTitle = document.createElement("span");
        qTitle.className = "faq-q-title";
        qTitle.textContent = currentLang === "ne" ? item.questionNe : item.questionEn;

        qWrap.appendChild(meta);
        qWrap.appendChild(qTitle);

        const chev = document.createElement("span");
        chev.className = "faq-chevron";
        chev.innerHTML =
          '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

        trigger.appendChild(qWrap);
        trigger.appendChild(chev);

        const panel = document.createElement("div");
        panel.className = "faq-panel";
        panel.id = `faq-panel-${item.id}`;
        panel.hidden = !isOpen;

        const ansP = document.createElement("p");
        ansP.className = "faq-answer-text";
        ansP.textContent = currentLang === "ne" ? item.answerNe : item.answerEn;
        panel.appendChild(ansP);

        const steps = currentLang === "ne" ? item.stepsNe : item.stepsEn;
        if (steps && steps.length > 0) {
          const ol = document.createElement("ol");
          ol.className = "faq-steps-list";
          steps.forEach((step) => {
            const li = document.createElement("li");
            li.textContent = step;
            ol.appendChild(li);
          });
          panel.appendChild(ol);
        }

        const footer = document.createElement("div");
        footer.className = "faq-panel-footer";

        const relatedWrap = document.createElement("div");
        relatedWrap.className = "faq-related-wrap";
        const relatedIds = item.relatedIds || [];
        if (relatedIds.length > 0) {
          const lbl = document.createElement("span");
          lbl.className = "faq-related-lbl";
          lbl.textContent = getSupportTranslation(currentLang, "faq_related_lbl");
          relatedWrap.appendChild(lbl);

          relatedIds.forEach((relId) => {
            const relFaq = FAQ_DATASET.find((f) => f.id === relId);
            if (!relFaq) return;
            const relBtn = document.createElement("button");
            relBtn.type = "button";
            relBtn.className = "faq-related-btn";
            relBtn.textContent = currentLang === "ne" ? relFaq.questionNe : relFaq.questionEn;
            relBtn.addEventListener("click", () => {
              openFaqInAccordion(relFaq.id);
            });
            relatedWrap.appendChild(relBtn);
          });
        }

        const askBotBtn = document.createElement("button");
        askBotBtn.type = "button";
        askBotBtn.className = "faq-ask-bot-btn";
        askBotBtn.textContent = getSupportTranslation(currentLang, "faq_ask_bot");
        askBotBtn.addEventListener("click", () => {
          openChatbot();
          pushUserAndFaqToChat(item);
        });

        footer.appendChild(relatedWrap);
        footer.appendChild(askBotBtn);
        panel.appendChild(footer);

        trigger.addEventListener("click", () => {
          const willOpen = openFaqId !== item.id;
          openFaqId = willOpen ? item.id : null;
          renderFaqAccordion(null);
        });

        card.appendChild(trigger);
        card.appendChild(panel);
        faqAccordionList.appendChild(card);
      });
    }

    if (faqFilterInput) {
      faqFilterInput.addEventListener("input", () => {
        faqSearchQuery = faqFilterInput.value;
        const first = searchFaqs(faqSearchQuery, { category: activeCategory, limit: 1 })[0];
        openFaqId = first ? first.item.id : null;
        renderFaqAccordion(null);
      });
    }

    // 6. Render Configurable Contact Support Cards
    function renderContactCards() {
      if (!contactCardsGrid) return;
      const channels = resolveContactChannels(SUPPORT_CONFIG);
      contactCardsGrid.innerHTML = "";

      const cards = [
        {
          title: getSupportTranslation(currentLang, "cs_wa_title"),
          desc: getSupportTranslation(currentLang, "cs_wa_desc"),
          configured: channels.whatsapp.configured,
          value: channels.whatsapp.configured
            ? channels.whatsapp.display
            : getSupportTranslation(currentLang, "cs_wa_unconfigured"),
          ctaLabel: getSupportTranslation(currentLang, "cs_wa_cta"),
          href: channels.whatsapp.href,
          external: true,
        },
        {
          title: getSupportTranslation(currentLang, "cs_email_title"),
          desc: getSupportTranslation(currentLang, "cs_email_desc"),
          configured: channels.email.configured,
          value: channels.email.configured
            ? channels.email.display
            : getSupportTranslation(currentLang, "cs_unconfigured_action"),
          ctaLabel: getSupportTranslation(currentLang, "cs_email_cta"),
          href: channels.email.href,
          external: false,
        },
        {
          title: getSupportTranslation(currentLang, "cs_hours_title"),
          desc: getSupportTranslation(currentLang, "cs_hours_desc"),
          configured: channels.hours.configured,
          value: channels.hours.configured
            ? currentLang === "ne"
              ? channels.hours.ne
              : channels.hours.en
            : getSupportTranslation(currentLang, "cs_hours_unconfigured"),
          ctaLabel: "",
          href: "",
          external: false,
        },
        {
          title: getSupportTranslation(currentLang, "cs_seller_title"),
          desc: getSupportTranslation(currentLang, "cs_seller_desc"),
          configured: channels.phone.configured,
          value: channels.phone.configured
            ? `${channels.phone.display} · ${currentLang === "ne" ? SUPPORT_CONFIG.addressNe : SUPPORT_CONFIG.addressEn}`
            : getSupportTranslation(currentLang, "cs_unconfigured_action"),
          ctaLabel: getSupportTranslation(currentLang, "cs_seller_cta"),
          href: channels.phone.href,
          external: false,
        },
      ];

      cards.forEach((c) => {
        const card = document.createElement("article");
        card.className = "contact-card";

        const h3 = document.createElement("h3");
        h3.className = "contact-card-title";
        h3.textContent = c.title;

        const desc = document.createElement("p");
        desc.className = "contact-card-desc";
        desc.textContent = c.desc;

        const val = document.createElement("p");
        val.className = c.configured ? "contact-card-value tabular-nums" : "contact-card-muted";
        val.textContent = c.value;

        card.appendChild(h3);
        card.appendChild(desc);
        card.appendChild(val);

        if (c.configured && c.href && c.ctaLabel) {
          const link = document.createElement("a");
          link.className = "btn btn-secondary";
          link.href = c.href;
          link.textContent = c.ctaLabel;
          if (c.external) {
            link.target = "_blank";
            link.rel = "noopener noreferrer";
          }
          card.appendChild(link);
        }

        contactCardsGrid.appendChild(card);
      });
    }

    // 7. Support Ticket Category Options & Demo Form
    function renderTicketCategories() {
      if (!ticketCategorySelect) return;
      const previous = ticketCategorySelect.value;
      ticketCategorySelect.innerHTML = "";
      HELP_CATEGORIES.forEach((cat) => {
        const opt = document.createElement("option");
        opt.value = cat.id;
        opt.textContent = currentLang === "ne" ? cat.titleNe : cat.titleEn;
        ticketCategorySelect.appendChild(opt);
      });
      if (previous && HELP_CATEGORIES.some((c) => c.id === previous)) {
        ticketCategorySelect.value = previous;
      }
    }

    function renderTicketFeedback(data) {
      if (!ticketFeedback || !data) return;
      ticketFeedback.innerHTML = "";
      const p = document.createElement("p");
      if (data.delivered) {
        p.textContent = getSupportTranslation(currentLang, "tk_sent_prefix");
        ticketFeedback.appendChild(p);
      } else {
        p.textContent = getSupportTranslation(currentLang, "tk_send_error_prefix");
        const actionWrap = document.createElement("div");
        actionWrap.style.marginTop = "10px";
        const mailtoLink = document.createElement("a");
        mailtoLink.className = "text-link";
        mailtoLink.href = buildTicketMailtoHref(data);
        mailtoLink.textContent = `${getSupportTranslation(currentLang, "tk_mailto_cta")} (${SUPPORT_CONFIG.email})`;
        actionWrap.appendChild(mailtoLink);
        ticketFeedback.appendChild(p);
        ticketFeedback.appendChild(actionWrap);
      }
      ticketFeedback.hidden = false;
    }

    function setTicketError(inputId, errorId, msg) {
      const inp = document.getElementById(inputId);
      const err = document.getElementById(errorId);
      if (inp) inp.setAttribute("aria-invalid", msg ? "true" : "false");
      if (err) err.textContent = msg || "";
    }

    const ticketForm = document.getElementById("support-ticket-form");
    const ticketSubmitBtn = document.getElementById("ticket-submit-btn");
    if (ticketForm) {
      ticketForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const formData = {
          name: document.getElementById("ticket-name")?.value || "",
          email: document.getElementById("ticket-email")?.value || "",
          subject: document.getElementById("ticket-subject")?.value || "",
          category: ticketCategorySelect?.value || "getting_started",
          description: document.getElementById("ticket-description")?.value || "",
        };

        const res = validateSupportTicketForm(formData, currentLang);
        setTicketError("ticket-name", "ticket-error-name", res.errors.name || "");
        setTicketError("ticket-email", "ticket-error-email", res.errors.email || "");
        setTicketError("ticket-subject", "ticket-error-subject", res.errors.subject || "");
        setTicketError("ticket-description", "ticket-error-description", res.errors.description || "");

        if (!res.valid) {
          lastSubmittedTicket = null;
          if (ticketFeedback) ticketFeedback.hidden = true;
          return;
        }

        if (ticketSubmitBtn) {
          ticketSubmitBtn.disabled = true;
          ticketSubmitBtn.textContent = getSupportTranslation(currentLang, "tk_sending");
        }

        let delivered = false;
        try {
          if (window.ByaparsutraInbox && typeof window.ByaparsutraInbox.submitPublicInquiry === "function") {
            await window.ByaparsutraInbox.submitPublicInquiry({
              source: "support",
              name: formData.name,
              email: formData.email,
              subject: formData.subject,
              category: formData.category,
              message: formData.description,
            });
            delivered = true;
          }
        } catch (err) {
          console.error("Support ticket delivery error:", err);
        } finally {
          if (ticketSubmitBtn) {
            ticketSubmitBtn.disabled = false;
            ticketSubmitBtn.textContent = getSupportTranslation(currentLang, "tk_submit");
          }
        }

        lastSubmittedTicket = { ...formData, delivered };
        renderTicketFeedback(lastSubmittedTicket);
        if (delivered) {
          ticketForm.reset();
        }
      });
    }

    // 8. Floating FAQ Chatbot ("BYAPARSUTRA Support Assistant")
    const BOT_SUGGESTION_IDS = [
      "pos_create_invoice",
      "inv_add_product",
      "cr_record",
      "sub_plans",
    ];

    function renderChatShortcuts() {
      if (!chatbotShortcuts) return;
      chatbotShortcuts.innerHTML = "";
      HELP_CATEGORIES.slice(0, 6).forEach((cat) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "bot-shortcut-btn";
        btn.textContent = currentLang === "ne" ? cat.titleNe : cat.titleEn;
        btn.addEventListener("click", () => {
          const firstFaq = FAQ_DATASET.find((f) => f.category === cat.id);
          if (firstFaq) pushUserAndFaqToChat(firstFaq);
        });
        chatbotShortcuts.appendChild(btn);
      });
    }

    function renderChatSuggestions() {
      if (!chatbotSuggestions) return;
      chatbotSuggestions.innerHTML = "";
      BOT_SUGGESTION_IDS.forEach((id) => {
        const faq = FAQ_DATASET.find((f) => f.id === id);
        if (!faq) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "chat-followup-btn";
        btn.textContent = currentLang === "ne" ? faq.questionNe : faq.questionEn;
        btn.addEventListener("click", () => {
          pushUserAndFaqToChat(faq);
        });
        chatbotSuggestions.appendChild(btn);
      });
    }

    function renderChatMessages() {
      if (!chatbotMessages) return;
      chatbotMessages.innerHTML = "";

      if (chatHistory.length === 0) {
        chatHistory.push({ type: "welcome" });
      }

      chatHistory.forEach((entry) => {
        const wrap = document.createElement("div");
        wrap.className = `chat-msg ${entry.type === "user" ? "chat-msg-user" : "chat-msg-bot"}`;

        const bubble = document.createElement("div");
        bubble.className = "chat-bubble";

        if (entry.type === "welcome") {
          bubble.textContent = getSupportTranslation(currentLang, "bot_welcome");
          wrap.appendChild(bubble);
        } else if (entry.type === "user") {
          bubble.textContent = entry.text;
          wrap.appendChild(bubble);
        } else if (entry.type === "faq") {
          const faq = FAQ_DATASET.find((f) => f.id === entry.faqId);
          if (faq) {
            const heading = document.createElement("p");
            heading.className = "chat-bubble-heading";
            heading.textContent = currentLang === "ne" ? faq.questionNe : faq.questionEn;

            const ans = document.createElement("p");
            ans.textContent = currentLang === "ne" ? faq.answerNe : faq.answerEn;

            bubble.appendChild(heading);
            bubble.appendChild(ans);

            const steps = currentLang === "ne" ? faq.stepsNe : faq.stepsEn;
            if (steps && steps.length > 0) {
              const ol = document.createElement("ol");
              ol.className = "chat-bubble-steps";
              steps.forEach((s) => {
                const li = document.createElement("li");
                li.textContent = s;
                ol.appendChild(li);
              });
              bubble.appendChild(ol);
            }
            wrap.appendChild(bubble);

            const actions = document.createElement("div");
            actions.className = "chat-msg-actions";

            (faq.relatedIds || []).forEach((relId) => {
              const relFaq = FAQ_DATASET.find((f) => f.id === relId);
              if (!relFaq) return;
              const relBtn = document.createElement("button");
              relBtn.type = "button";
              relBtn.className = "chat-followup-btn";
              relBtn.textContent = currentLang === "ne" ? relFaq.questionNe : relFaq.questionEn;
              relBtn.addEventListener("click", () => {
                pushUserAndFaqToChat(relFaq);
              });
              actions.appendChild(relBtn);
            });

            const jumpBtn = document.createElement("button");
            jumpBtn.type = "button";
            jumpBtn.className = "chat-followup-btn";
            jumpBtn.textContent = getSupportTranslation(currentLang, "bot_view_in_faq");
            jumpBtn.addEventListener("click", () => {
              openFaqInAccordion(faq.id);
            });
            actions.appendChild(jumpBtn);

            wrap.appendChild(actions);
          }
        } else if (entry.type === "fallback") {
          bubble.textContent = UNKNOWN_FALLBACK[currentLang];
          wrap.appendChild(bubble);

          const actions = document.createElement("div");
          actions.className = "chat-msg-actions";
          const contactBtn = document.createElement("a");
          contactBtn.className = "chat-followup-btn";
          contactBtn.href = "#contact-support";
          contactBtn.textContent = getSupportTranslation(currentLang, "bot_contact_cta");
          contactBtn.addEventListener("click", () => {
            closeChatbot();
          });
          actions.appendChild(contactBtn);
          wrap.appendChild(actions);
        }

        chatbotMessages.appendChild(wrap);
      });

      chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function pushUserAndFaqToChat(faq) {
      chatHistory.push({
        type: "user",
        text: currentLang === "ne" ? faq.questionNe : faq.questionEn,
      });
      chatHistory.push({ type: "faq", faqId: faq.id });
      renderChatMessages();
    }

    function submitChatQuestion(rawText) {
      const trimmed = String(rawText || "").trim();
      if (!trimmed) return;
      chatHistory.push({ type: "user", text: trimmed });
      const res = answerChatbotQuery(trimmed, currentLang);
      if (res.matched && res.faq) {
        chatHistory.push({ type: "faq", faqId: res.faq.id });
      } else {
        chatHistory.push({ type: "fallback" });
      }
      renderChatMessages();
    }

    function openChatbot() {
      if (!chatbotPanel || !chatbotLauncher) return;
      chatbotPanel.hidden = false;
      document.body.classList.add("chatbot-open");
      chatbotLauncher.setAttribute("aria-expanded", "true");
      renderChatMessages();
      if (chatbotInput) {
        setTimeout(() => chatbotInput.focus(), 60);
      }
    }

    function closeChatbot() {
      if (!chatbotPanel || !chatbotLauncher) return;
      chatbotPanel.hidden = true;
      document.body.classList.remove("chatbot-open");
      chatbotLauncher.setAttribute("aria-expanded", "false");
    }

    if (chatbotLauncher) {
      chatbotLauncher.addEventListener("click", () => {
        const isOpen = !chatbotPanel?.hidden;
        if (isOpen) closeChatbot();
        else openChatbot();
      });
    }
    if (chatbotClose) {
      chatbotClose.addEventListener("click", closeChatbot);
    }
    if (chatbotClear) {
      chatbotClear.addEventListener("click", () => {
        chatHistory = [{ type: "welcome" }];
        renderChatMessages();
      });
    }
    if (chatbotForm && chatbotInput) {
      chatbotForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = chatbotInput.value;
        chatbotInput.value = "";
        submitChatQuestion(text);
      });
    }
    const heroOpenBotBtn = document.getElementById("hero-open-chatbot");
    if (heroOpenBotBtn) {
      heroOpenBotBtn.addEventListener("click", openChatbot);
    }

    // 9. Language Toggle
    const langToggleBtn = document.getElementById("lang-toggle");
    const langToggleLabel = document.getElementById("lang-toggle-label");
    const mobileLangBtn = document.getElementById("mobile-lang-toggle");
    const mobileLangLabel = document.getElementById("mobile-lang-label");

    function applyLanguage(lang) {
      currentLang = lang === "ne" ? "ne" : "en";
      document.documentElement.setAttribute("lang", currentLang);

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (key) el.textContent = getSupportTranslation(currentLang, key);
      });
      document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (key) el.setAttribute("placeholder", getSupportTranslation(currentLang, key));
      });
      document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
        const key = el.getAttribute("data-i18n-aria");
        if (key) el.setAttribute("aria-label", getSupportTranslation(currentLang, key));
      });
      document.querySelectorAll("[data-i18n-title]").forEach((el) => {
        const key = el.getAttribute("data-i18n-title");
        if (key) el.setAttribute("title", getSupportTranslation(currentLang, key));
      });

      document.querySelectorAll("[data-contact-email]").forEach((el) => {
        el.textContent = SUPPORT_CONFIG.email;
        if (el.tagName === "A") el.setAttribute("href", `mailto:${SUPPORT_CONFIG.emailAddressForMailto}`);
      });
      document.querySelectorAll("[data-contact-phone]").forEach((el) => {
        el.textContent = SUPPORT_CONFIG.phone;
        if (el.tagName === "A") el.setAttribute("href", SUPPORT_CONFIG.phoneHref);
      });
      document.querySelectorAll("[data-contact-address]").forEach((el) => {
        el.textContent = currentLang === "ne" ? SUPPORT_CONFIG.addressNe : SUPPORT_CONFIG.addressEn;
      });

      if (langToggleLabel) langToggleLabel.textContent = getSupportTranslation(currentLang, "lang_toggle_btn");
      if (langToggleBtn) langToggleBtn.setAttribute("aria-label", getSupportTranslation(currentLang, "lang_toggle_aria"));
      if (mobileLangLabel) mobileLangLabel.textContent = getSupportTranslation(currentLang, "mobile_lang_btn");
      if (kbSummaryEl) {
        kbSummaryEl.textContent = `${FAQ_DATASET.length} ${getSupportTranslation(currentLang, "faq_questions_unit")}`;
      }

      renderHeroSuggested();
      renderCategories();
      renderGuides();
      renderFaqCategoryTabs();
      renderFaqAccordion(null);
      renderContactCards();
      renderTicketCategories();
      renderChatShortcuts();
      renderChatSuggestions();
      renderChatMessages();
      if (heroSearchInput && heroSearchInput.value.trim()) {
        renderHeroSearchResults(heroSearchInput.value);
      }
      if (lastSubmittedTicket) {
        renderTicketFeedback(lastSubmittedTicket);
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
    if (langToggleBtn) langToggleBtn.addEventListener("click", handleLanguageToggle);

    // 10. Light / Dark Theme Toggle
    const themeToggleBtn = document.getElementById("theme-toggle");
    function syncThemeButtonState() {
      if (!themeToggleBtn) return;
      const activeTheme = document.documentElement.getAttribute("data-theme") || "light";
      const isDark = activeTheme === "dark";
      themeToggleBtn.setAttribute("aria-pressed", String(isDark));
      themeToggleBtn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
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

    // 11. Mobile Navigation Drawer
    const mobileMenuBtn = document.getElementById("mobile-menu-toggle");
    const mobileDrawer = document.getElementById("mobile-drawer");

    function openMobileMenu() {
      if (!mobileMenuBtn || !mobileDrawer) return;
      mobileDrawer.hidden = false;
      requestAnimationFrame(() => mobileDrawer.classList.add("is-open"));
      mobileMenuBtn.setAttribute("aria-expanded", "true");
      mobileMenuBtn.setAttribute("aria-label", "Close navigation menu");
    }

    function closeMobileMenu() {
      if (!mobileMenuBtn || !mobileDrawer) return;
      mobileDrawer.classList.remove("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileMenuBtn.setAttribute("aria-label", "Open navigation menu");
      setTimeout(() => {
        if (!mobileDrawer.classList.contains("is-open")) mobileDrawer.hidden = true;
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
        if (isOpen) closeMobileMenu();
        else openMobileMenu();
      });
      mobileDrawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          if (mobileMenuBtn.getAttribute("aria-expanded") === "true") {
            closeMobileMenu();
            mobileMenuBtn.focus();
          } else if (chatbotPanel && !chatbotPanel.hidden) {
            closeChatbot();
            chatbotLauncher?.focus();
          }
        }
      });
    }

    // 12. Back-to-top visibility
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
    SUPPORT_CONFIG,
    UNKNOWN_FALLBACK,
    SUPPORT_TRANSLATIONS,
    HELP_CATEGORIES,
    POPULAR_GUIDES,
    FAQ_DATASET,
    getNextTheme,
    getNextLang,
    getSupportTranslation,
    normalizeQueryText,
    tokenizeQuery,
    searchFaqs,
    answerChatbotQuery,
    getCategoryArticleCounts,
    resolveContactChannels,
    validateSupportTicketForm,
    buildTicketMailtoHref,
  };
}
