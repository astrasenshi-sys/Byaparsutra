/**
 * BYAPARSUTRA (व्यापारसूत्र) — Homepage Configuration & Interactions
 * Standalone Vanilla JavaScript (no external dependencies).
 */

/* ==========================================================================
   1. CONFIGURATION (Edit these values before deploying)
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

/* ==========================================================================
   2. BILINGUAL DICTIONARY (English / नेपाली)
   ========================================================================== */

const TRANSLATIONS = {
  en: {
    skip_link: "Skip to main content",
    brand_ne_name: "व्यापारसूत्र",
    nav_home: "Home",
    nav_features: "Features",
    nav_pricing: "Pricing",
    nav_support: "Support",
    nav_solutions: "Solutions",
    nav_about: "About Us",
    nav_contact: "Contact",
    nav_login: "Login",
    lang_toggle_btn: "नेपाली",
    lang_toggle_aria: "Switch language to Nepali",
    mobile_lang_btn: "नेपाली भाषामा हेर्नुहोस्",

    hero_kicker: "व्यापारसूत्र · Business Management ERP",
    hero_title: "Your Entire Business, One Smart System.",
    hero_slogan_alt: "तपाईंको सम्पूर्ण व्यापार, एउटै प्रणालीमा।",
    hero_desc:
      "Manage sales, inventory, billing and daily business operations from one powerful platform.",
    hero_cta_start: "सुरु गर्नुहोस्",
    hero_cta_login: "Login",
    hero_explore_preview: "Explore dashboard preview",
    hero_explore_ai: "Explore AI & dashboard preview",
    hero_meta_note: "Built for Retail, Wholesale & Distributors",

    mock_org: "Himalayan Traders · Kathmandu",
    mock_demo_note: "Sample Demonstration View",
    mock_date: "Mangsir 2083",
    mock_kpi_today: "Today's Sales",
    mock_kpi_today_sub: "+14.2% vs yesterday",
    mock_kpi_month: "Monthly Revenue",
    mock_kpi_month_sub: "248 invoices issued",
    mock_kpi_stock: "Stock Valuation",
    mock_kpi_stock_sub: "412 active SKUs",
    mock_chart_title: "Weekly Sales Summary",
    mock_chart_meta: "Sun – Sat",
    day_sun: "Sun",
    day_mon: "Mon",
    day_tue: "Tue",
    day_wed: "Wed",
    day_thu: "Thu",
    day_fri: "Fri",
    day_sat: "Sat",
    mock_inv_title: "Inventory Overview",
    mock_inv_meta: "3 items",
    mock_inv_item1: '43" Smart LED TV',
    mock_inv_qty1: "18 units",
    mock_inv_item2: "20W Fast Charger",
    mock_inv_qty2: "64 units",
    mock_inv_item3: "80mm Thermal Roll",
    mock_inv_qty3: "Low · 6 left",
    mock_tx_title: "Recent Transactions",
    mock_tx_meta: "Demo ledger entries",
    th_invoice: "Invoice",
    th_party: "Customer / Party",
    th_type: "Mode",
    th_amount: "Amount",
    tx_party_1: "Nabin Electronics",
    tx_party_2: "Patan Wholesale Mart",
    tx_party_3: "Aarav Retail Counter",
    tx_mode_paid: "Paid · Cash",
    tx_mode_credit: "Credit · Udhaar",
    tx_mode_qr: "Paid · QR",

    hl_billing_title: "Smart Billing",
    hl_billing_desc: "Clean invoices and instant daily checkout",
    hl_inventory_title: "Inventory Control",
    hl_inventory_desc: "Live stock tracking and reorder visibility",
    hl_reports_title: "Business Reports",
    hl_reports_desc: "Clear sales, purchase, and credit insights",
    hl_security_title: "Secure Access",
    hl_security_desc: "Role-based staff accounts and control",

    features_kicker: "Core Capabilities",
    features_title: "व्यापार व्यवस्थापनका सबै आवश्यक सुविधा",
    features_subtitle:
      "Practical tools built for everyday Nepalese shop counters, warehouses, and multi-branch operations.",
    feat_1_title: "POS & Billing",
    feat_1_desc:
      "Fast and organized sales billing with instant receipts, discounts, and multi-mode payment recording.",
    feat_2_title: "Inventory Management",
    feat_2_desc:
      "Monitor stock quantities, inward purchases, product movement, and low-stock items at a glance.",
    feat_3_title: "Barcode Scanning",
    feat_3_desc:
      "Simplify product lookup, price checks, and counter checkout using standard barcode workflows.",
    feat_4_title: "Staff Management",
    feat_4_desc:
      "Manage staff accounts and role-based access so cashiers, managers, and owners see what they need.",
    feat_5_title: "Credit / Udhaar Management",
    feat_5_desc:
      "Track customer credit balances, partial settlements, and due payment histories without paper ledgers.",
    feat_6_title: "Warranty Management",
    feat_6_desc:
      "Record device serial numbers, warranty periods, and service claim dates for electronics and appliances.",
    feat_7_title: "Sales & Purchase Reports",
    feat_7_desc:
      "Understand daily turnover, supplier purchases, margins, and top-moving items with clear reports.",
    feat_8_title: "Multiple Shop Management",
    feat_8_desc:
      "Oversee multiple store branches, counters, and stock transfers from one unified owner dashboard.",

    preview_kicker: "Product Preview",
    preview_title: "Designed for clarity across every desk",
    preview_subtitle:
      "Switch through the core BYAPARSUTRA modules below to inspect how billing, stock, and reporting fit together.",
    tab_analytics: "Sales Analytics",
    tab_billing: "POS Billing",
    tab_inventory: "Inventory & Warranty",
    tab_reports: "Business Reports",
    side_dash: "Dashboard",
    side_pos: "POS Counter",
    side_inv: "Stock & Serials",
    side_rep: "Reports & Udhaar",
    side_branch_lbl: "Active Branch",
    side_branch_val: "New Road Main",

    p1_heading: "Sales & Branch Overview",
    p1_caption: "Static demonstration interface · Sample Nepalese trading data",
    p1_period: "Fiscal Year 2083/84",
    p1_m1_lbl: "Net Sales (30 Days)",
    p1_m2_lbl: "Gross Profit Margin",
    p1_m3_lbl: "Udhaar Receivable",
    p1_m4_lbl: "Active Branches",
    p1_m4_val: "3 Locations",
    p1_chart_title: "Monthly Sales vs Purchase Trend",
    p1_chart_legend: "Sales · Purchase",
    p1_branch_title: "Branch Performance",
    p1_branch_meta: "Today",
    br_1: "New Road Main",
    br_2: "Patan Counter",
    br_3: "Pokhara Depot",

    p2_heading: "POS & Counter Billing",
    p2_caption: "Barcode scan lookup, serial assignment, and split payment summary",
    p2_scan_hint: "Scan barcode or search SKU: 8901425001...",
    p2_col_item: "Item",
    p2_col_qty: "Qty",
    p2_col_rate: "Rate",
    p2_col_total: "Total",
    p2_item_1: "Induction Cooktop 2000W",
    p2_item_2: "Surge Protector 6-Socket",
    p2_item_3: "HDMI 2.1 Braided Cable",
    p2_sub: "Subtotal",
    p2_disc: "Discount (5%)",
    p2_grand: "Grand Total",
    p2_modes: "Cash · QR Pay · Customer Udhaar",

    p3_heading: "Product Inventory & Serial Warranty",
    p3_caption: "Track batch stock levels, serial numbers, and warranty validity",
    p3_period: "412 SKUs Tracked",
    p3_col_sku: "SKU / Serial",
    p3_col_prod: "Product Name",
    p3_col_war: "Warranty",
    p3_col_stock: "Available",
    p3_r1_name: '43" Smart LED TV',
    p3_r1_war: "24 Months · Serialized",
    p3_r2_name: "1200VA Sinewave Inverter",
    p3_r2_war: "18 Months · Serialized",
    p3_r3_name: "20W USB-C Adapter",
    p3_r3_war: "6 Months · Standard",
    p3_r4_name: "80mm Thermal Paper Pack",
    p3_r4_war: "Consumable",
    p3_r4_qty: "6 (Reorder)",

    p4_heading: "Sales, Purchase & Udhaar Reports",
    p4_caption: "Actionable aging breakdown and settlement tracking",
    p4_period: "Daily · Monthly · Party-wise",
    p4_c1_lbl: "0–15 Days Credit",
    p4_c1_sub: "14 regular wholesale parties",
    p4_c2_lbl: "16–30 Days Credit",
    p4_c2_sub: "6 accounts due this week",
    p4_c3_lbl: "30+ Days Overdue",
    p4_c3_sub: "2 follow-up reminders flagged",

    why_kicker: "Why BYAPARSUTRA",
    why_title: "Built around how Nepalese businesses actually work",
    why_subtitle:
      "Replace scattered notebooks, spreadsheets, and guesswork with structured workflows your whole team can learn in minutes.",
    why_1_title: "Easy Business Management",
    why_1_desc:
      "Clean workflows without confusing clutter, so owners and counter staff work comfortably from day one.",
    why_2_title: "Organized Records",
    why_2_desc:
      "Every bill, supplier purchase, credit entry, and warranty serial stays searchable in one place.",
    why_3_title: "Faster Billing",
    why_3_desc:
      "Scan barcodes, select items rapidly, and close customer checkouts even during peak shop hours.",
    why_4_title: "Better Stock Control",
    why_4_desc:
      "Know what is selling fast, what needs restocking, and what sits in each branch warehouse.",
    why_5_title: "Role-Based Access",
    why_5_desc:
      "Assign tailored permissions for cashiers, inventory clerks, and managers while protecting owner reports.",
    why_6_title: "Desktop and Mobile Friendly",
    why_6_desc:
      "Operate smoothly on counter desktops, laptops, tablets, and mobile browsers wherever you check in.",

    sol_kicker: "Business Solutions",
    sol_title: "Tailored for diverse trading & retail models",
    sol_subtitle:
      "Whether you operate a single neighborhood counter or manage multiple wholesale depots, BYAPARSUTRA adapts cleanly to your workflow.",
    sol_1_title: "Electronics Shops",
    sol_1_desc:
      "Track serial numbers, IMEI or batch details, warranty durations, and fast accessory billing at the counter.",
    sol_2_title: "Retail Businesses",
    sol_2_desc:
      "Speed up everyday checkout with barcode lookup, clear item pricing, and end-of-day cash reconciliation.",
    sol_3_title: "Wholesale Businesses",
    sol_3_desc:
      "Manage bulk purchase invoices, party-wise credit ledgers, and structured udhaar collections effortlessly.",
    sol_4_title: "Distributors",
    sol_4_desc:
      "Coordinate warehouse stock across branches, monitor party dues, and review sales performance by location.",
    sol_5_title: "General Trading Businesses",
    sol_5_desc:
      "Unify purchasing, stock valuation, staff permissions, and daily sales reporting in a dependable platform built for growing trading houses across Nepal.",

    about_kicker: "About BYAPARSUTRA",
    about_title: "व्यापारलाई डिजिटल बनाउने हाम्रो उद्देश्य",
    about_p1:
      "BYAPARSUTRA (व्यापारसूत्र) is built with a straightforward mission: to simplify everyday business operations in Nepal through organized, dependable digital management.",
    about_p2:
      "Many local retail stores, electronics dealers, and wholesale suppliers still juggle manual bill books, scattered stock notes, and separate udhaar registers. BYAPARSUTRA brings billing, inventory, warranty records, staff roles, and multi-shop reporting together in one clear system—helping business owners make informed decisions with confidence.",
    about_pil1_t: "Practical Local Focus",
    about_pil1_d:
      "Designed around Nepalese trading habits, udhaar credit flows, and multi-counter teams.",
    about_pil2_t: "Clarity Over Complexity",
    about_pil2_d:
      "Clean interfaces in both Nepali and English so every team member stays aligned.",

    cta_kicker: "आजै सुरु गर्नुहोस् · Get Started Today",
    cta_title: "आजै आफ्नो व्यापारलाई व्यवस्थित बनाउनुहोस्।",
    cta_subtitle: "Take Your Business Management to the Next Level.",
    cta_button: "Login to BYAPARSUTRA",

    contact_kicker: "Contact Us",
    contact_title: "Questions about setting up BYAPARSUTRA?",
    contact_subtitle:
      "Reach out to our team for onboarding details, multi-shop setup guidance, or a walkthrough for your business.",
    contact_email_lbl: "Email",
    contact_phone_lbl: "Phone",
    contact_office_lbl: "Office Location",

    form_name_lbl: "Full Name",
    form_name_ph: "e.g. Ramesh Adhikari",
    form_biz_lbl: "Business Name",
    form_biz_ph: "e.g. Sagarmatha Traders",
    form_email_lbl: "Email Address",
    form_email_ph: "name@business.com",
    form_phone_lbl: "Phone Number",
    form_phone_ph: "+977 98XXXXXXXX",
    form_msg_lbl: "Message",
    form_msg_ph: "Tell us about your shop or business needs...",
    form_static_note:
      "Your inquiry is validated and sent directly to the BYAPARSUTRA Owner Inbox.",
    form_submit: "Send Inquiry",
    form_sending: "Sending...",

    footer_desc:
      "व्यापार व्यवस्थापन प्रणाली — Modern, organized ERP software for sales, inventory, billing, and credit management in Nepal.",
    footer_quick: "Quick Links",
    footer_modules: "Key Features",
    footer_contact: "Contact",
    footer_owner_inbox: "Owner Inbox (Locked)",
    footer_rights: "All rights reserved.",
    footer_tagline: "व्यापार व्यवस्थापन प्रणाली",
    footer_ai: "AI Assistant Demo",
    footer_pricing_sec: "Pricing & Plans",
    footer_knowledge: "Nepal Knowledge Center",
    footer_shop_int: "Shop Intelligence",
    footer_prod_int: "Product Intelligence",
    footer_credit_ai: "Credit & Finance AI",
    footer_news: "Official Business News",

    ai_kicker: "Planned AI Feature · DEMO Preview",
    ai_title: "BYAPARSUTRA AI Business Assistant",
    ai_subtitle:
      "Ask questions about stock, daily sales, customer udhaar, or supplier dues in natural Nepali or English. Below is an interactive demonstration using fictional shop data until connected to your live ERP ledger.",
    ai_illus_caption:
      "Planned ERP AI Assistant · Click any sample question below to inspect a fictional DEMO answer",
    ai_win_title: "BYAPARSUTRA AI Assistant",
    ai_win_meta: "DEMO · Fictional Sample Ledger",
    demo_label: "DEMO",
    ai_role_owner: "Shop Owner",
    ai_role_bot: "BYAPARSUTRA AI · DEMO",
    ai_m1_default: "Active SKUs (Demo)",
    ai_m2_default: "Total Units (Demo)",
    ai_m3_default: "Low Stock Alerts",
    ai_disclaimer:
      "Planned feature preview: All figures above are fictional DEMO examples. Real answers will read from your connected BYAPARSUTRA ERP backend.",

    si_kicker: "Shop Intelligence · DEMO DATA",
    si_title: "Complete Shop Health in One Intelligence View",
    si_subtitle:
      "Planned real-time KPI monitoring across inventory, customer credit, daily turnover, and gross margin (fictional demonstration figures).",
    si_demo_badge: "DEMO DATA · Planned ERP Capability",
    si_k1: "Total Products",
    si_k1_sub: "Active catalog SKUs (Demo)",
    si_k2: "Available Stock",
    si_k2_sub: "Units across 2 counters (Demo)",
    si_k3: "Low Stock Alerts",
    si_k3_sub: "Needs reorder review (Demo)",
    si_k4: "Customer Outstanding Credit",
    si_k4_sub: "22 udhaar accounts (Demo)",
    si_k5: "Today's Sales",
    si_k5_sub: "19 bills · Demo value",
    si_k6: "Monthly Revenue",
    si_k6_sub: "Mangsir demo cycle",
    si_k7: "Gross Profit",
    si_k7_sub: "18.4% estimated margin (Demo)",
    si_chart1_title: "Weekly Sales vs Gross Profit (Demo)",
    si_chart1_leg: "Revenue · Gross Profit",
    si_chart2_title: "Stock Distribution by Category (Demo)",
    si_cat1: "Chargers & Power",
    si_cat2: "Smartphones & Devices",
    si_cat3: "Headphones & Audio",
    si_cat4: "Cables & Accessories",

    pi_kicker: "Product Intelligence · DEMO DATA",
    pi_title: "Smart Product Visibility & Reorder Warnings",
    pi_subtitle:
      "Sample electronics inventory cards demonstrating how BYAPARSUTRA highlights selling prices, stock counts, and low-stock risks (all values are DEMO DATA).",
    pi_f_all: "All Demo Items",
    pi_f_ok: "In Stock",
    pi_f_low: "Low Stock Warning",
    pi_demo_meta_phone: "DEMO DATA · Smartphones",
    pi_p1_name: "Pro X 5G Smartphone (128GB)",
    pi_price_lbl: "Selling Price",
    pi_stock_lbl: "Stock Qty",
    pi_p1_qty: "14 units",
    pi_status_ok: "In Stock · Healthy Level",
    pi_demo_meta_charger: "DEMO DATA · Chargers",
    pi_p2_name: "65W GaN USB-C Fast Charger",
    pi_p2_qty: "4 units",
    pi_status_low: "Low Stock Warning · Reorder Soon",
    pi_demo_meta_audio: "DEMO DATA · Headphones",
    pi_p3_name: "Studio Wireless ANC Headphones",
    pi_p3_qty: "22 units",
    pi_demo_meta_acc: "DEMO DATA · Accessories",
    pi_p4_name: "10000mAh Power Bank & Hub Kit",
    pi_p4_qty: "5 units",

    cf_kicker: "Credit & Finance AI · DEMO Preview",
    cf_title: "Intelligent Udhaar, Supplier Dues & Profit Tracking",
    cf_subtitle:
      "Planned AI finance summaries across customer credit balances, supplier payables, payment history, and monthly profitability (fictional demonstration figures).",
    cf_t1: "Customer Credit",
    cf_t2: "Supplier Dues",
    cf_t3: "Payment History",
    cf_t4: "Sales & Profit Analysis",
    cf_p1_h: "Customer Outstanding Balances (DEMO)",
    cf_p1_c: "Sample AI summary highlighting overdue udhaar reminders",
    cf_p1_total: "Total: NPR 4,12,000",
    cf_col_party: "Customer / Party",
    cf_col_aging: "Aging",
    cf_col_note: "AI Reminder Note",
    cf_col_bal: "Outstanding",
    cf_r1_note: "Within 15-day credit cycle",
    cf_r2_note: "Follow-up suggested (30+ days)",
    cf_r3_note: "Partial settlement received",
    cf_p2_h: "Supplier Payment Dues (DEMO)",
    cf_p2_c: "Upcoming distributor payables and invoice schedules",
    cf_p2_total: "Total Due: NPR 2,85,000",
    cf_col_sup: "Supplier",
    cf_col_bill: "Purchase Ref",
    cf_col_due: "Due Window",
    cf_col_amt: "Payable",
    cf_s1_due: "Due in 3 days",
    cf_s2_due: "Due in 11 days",
    cf_s3_due: "Scheduled",
    cf_p3_h: "Recent Payment History (DEMO)",
    cf_p3_c: "Sample cash, QR, and bank transfer settlements",
    cf_p3_tag: "Fictional Ledger Log",
    cf_col_ref: "Receipt",
    cf_col_method: "Channel",
    cf_h1_ch: "Received · Bank QR",
    cf_h2_ch: "Paid · ConnectIPS",
    cf_h3_ch: "Received · Cash",
    cf_p4_h: "Monthly Sales & Profit Analysis (DEMO)",
    cf_p4_c: "Planned AI financial summary comparing monthly revenue and gross margin",
    cf_p4_tag: "Margin: 18.4% (Demo)",
    cf_a1_lbl: "Monthly Sales (Demo)",
    cf_a1_sub: "+9.6% vs prior demo month",
    cf_a2_lbl: "Purchase Cost (Demo)",
    cf_a2_sub: "81.6% cost of goods",
    cf_a3_lbl: "Estimated Gross Profit (Demo)",
    cf_a3_sub: "Top contributor: Smartphones & Chargers",

    kc_kicker: "Official Portal Directory · Nepal",
    kc_title: "Nepal Business Knowledge Center",
    kc_subtitle:
      "Direct links to official Government of Nepal and Nepal Rastra Bank portals for tax, registration, labour, customs, and regulatory guidance. We link directly to primary sources rather than inventing rules or rates.",
    kc_src_ird: "Inland Revenue Department · ird.gov.np",
    kc_1_t: "PAN and VAT",
    kc_1_d:
      "Official portal for Permanent Account Number (PAN), Value Added Tax registration, e-filing, and taxpayer notices.",
    kc_2_t: "Income Tax",
    kc_2_d:
      "Access official income tax acts, annual finance act provisions, and official return filing portals.",
    kc_src_ocr: "Company Registrar · ocr.gov.np",
    kc_3_t: "Business Registration",
    kc_3_d:
      "Official portal of the Office of the Company Registrar for company incorporation, updates, and statutory filings.",
    kc_src_moless: "Ministry of Labour · moless.gov.np",
    kc_4_t: "Labour Law",
    kc_4_d:
      "Ministry of Labour, Employment and Social Security notices on labour policies, workplace standards, and social security.",
    kc_src_nrb: "Nepal Rastra Bank · nrb.org.np",
    kc_5_t: "Banking Regulations",
    kc_5_d:
      "Central bank directives, digital payment circulars, foreign exchange notices, and monetary policy publications.",
    kc_src_cust: "Dept. of Customs · customs.gov.np",
    kc_6_t: "Import and Export",
    kc_6_d:
      "Official customs tariff schedules, Harmonized System codes, import/export procedures, and border notices.",
    kc_src_doc: "Dept. of Commerce · doc.gov.np",
    kc_7_t: "Consumer Protection",
    kc_7_d:
      "Department of Commerce, Supplies and Consumer Protection guidelines on market compliance, pricing transparency, and trade.",
    kc_src_gov: "Nepal Portal & Gazette · nepal.gov.np",
    kc_8_t: "Government Notices",
    kc_8_d:
      "Central gateway for official Government of Nepal announcements, ministries, and Nepal Gazette publications.",
    kc_visit: "Visit Official Source ↗",

    bn_kicker: "Official Source Directory · Static Preview",
    bn_title: "Nepal Business News & Official Circulars",
    bn_subtitle:
      "Live news feeds are not connected in this static homepage. Filter verified official government portals below to check current circulars and public notices directly.",
    bn_f_all: "All",
    bn_f_tax: "Tax & Fiscal",
    bn_f_bank: "Banking",
    bn_f_trade: "Trade & Customs",
    bn_f_reg: "Registration & Labour",
    bn_cat_tax: "Tax & Fiscal",
    bn_cat_bank: "Banking",
    bn_cat_trade: "Trade & Customs",
    bn_cat_reg: "Registration & Labour",
    bn_live_note: "Official Directory (Check live portal)",
    bn_1_t: "Inland Revenue Department — Public Tax Notices & Circulars",
    bn_1_d:
      "Verify official announcements on PAN, VAT filing schedules, income tax circulars, and taxpayer advisories.",
    bn_2_t: "Nepal Rastra Bank — Monetary Policy, FX & Payment Circulars",
    bn_2_d:
      "Review central bank notices covering QR/digital payments, SME credit guidelines, and daily exchange rates.",
    bn_3_t: "Ministry of Finance — Budget & Fiscal Policy Updates",
    bn_3_d:
      "Access official federal budget speeches, economic surveys, and Ministry of Finance press releases.",
    bn_4_t: "Department of Customs — Trade & Tariff Circulars",
    bn_4_d:
      "Official border customs updates, import/export documentation circulars, and customs tariff publications.",
    bn_5_t: "Department of Commerce — Market & Consumer Notices",
    bn_5_d:
      "Public notices regarding retail compliance, invoicing rules, and consumer protection updates.",
    bn_6_t: "OCR, MoLESS & Nepal Gazette — Statutory Announcements",
    bn_6_d:
      "Check corporate registration announcements (ocr.gov.np) and official Nepal Gazette releases (dop.gov.np).",
    bn_read_more: "Read More ↗",

    err_name_req: "Please enter your full name (at least 2 characters).",
    err_email_req: "Please enter a valid email address.",
    err_phone_fmt: "Please enter a valid phone number (at least 7 digits).",
    err_msg_req: "Please enter a brief message (at least 10 characters).",
    form_ready_prefix:
      "Inquiry validated locally (this static homepage has no backend email server). You can reach out directly using the configured contact details or open your email app:",
    form_sent_prefix:
      "Thank you! Your inquiry has been delivered directly to the BYAPARSUTRA Owner Inbox. We will follow up via your email or phone.",
    form_send_error_prefix:
      "Could not save your inquiry online right now. Please send it directly via email app or phone:",
    form_mailto_cta: "Open in Email App",

    hp_pr_kicker: "Pricing & Plans",
    hp_pr_title: "Simple, Transparent Pricing",
    hp_pr_subtitle:
      "Choose a plan built for your shop size and workflow. Commercial rates for paid tiers are coming soon—no hidden charges or lock-in.",
    hp_bill_monthly: "Monthly",
    hp_bill_yearly: "Yearly",
    hp_bill_note_monthly: "Monthly billing view · Paid tier pricing coming soon.",
    hp_bill_note_yearly: "Yearly billing view · Annual rates coming soon (contact sales for details).",

    hp_plan_starter_name: "Starter",
    hp_plan_starter_tag: "For single-counter retail shops",
    hp_price_free: "FREE",
    hp_starter_cycle_monthly: "Starter access · Single shop · Monthly view",
    hp_starter_cycle_yearly: "Starter access · Single shop · Yearly view",
    hp_plan_starter_desc:
      "Essential POS billing, stock control, and daily reports to digitize everyday counter operations.",
    hp_cta_get_started: "Get Started",
    hp_inc_starter: "Included in Starter",
    hp_sf_1: "Basic POS & Billing",
    hp_sf_2: "Product & Stock Management",
    hp_sf_3: "Basic Reports",
    hp_sf_4: "Single Shop",
    hp_sf_5: "Limited Staff Accounts",

    hp_most_popular: "Most Popular",
    hp_plan_biz_name: "Business",
    hp_plan_biz_tag: "For active electronics, retail & wholesale traders",
    hp_price_tbd: "Price TBD",
    hp_biz_cycle_monthly: "Price Coming Soon · Monthly view",
    hp_biz_cycle_yearly: "Price Coming Soon · Yearly view",
    hp_plan_biz_desc:
      "Complete inventory, barcode, serial warranty, udhaar ledgers, and planned AI business insights for growing teams.",
    hp_cta_choose_plan: "Choose Plan",
    hp_inc_biz: "Everything in Starter, plus",
    hp_bf_1: "All Starter features",
    hp_bf_2: "Advanced Inventory",
    hp_bf_3: "Barcode Management",
    hp_bf_4: "Warranty & Serial Number Tracking",
    hp_bf_5: "Credit / Udhaar Management",
    hp_bf_6: "AI Business Assistant (Planned / Demo)",
    hp_bf_7: "Advanced Reports",
    hp_bf_8: "Multiple Staff Accounts",

    hp_plan_ent_name: "Enterprise",
    hp_plan_ent_tag: "For multi-branch & distributor networks",
    hp_price_custom: "Custom Pricing",
    hp_ent_cycle_monthly: "Tailored quote · Monthly billing option",
    hp_ent_cycle_yearly: "Tailored quote · Yearly billing option",
    hp_plan_ent_desc:
      "Built for multi-location trading houses, depots, and businesses needing tailored permissions and custom integrations.",
    hp_cta_contact_sales: "Contact Sales",
    hp_inc_ent: "Everything in Business, plus",
    hp_ef_1: "All Business features",
    hp_ef_2: "Multiple Shops / Branches",
    hp_ef_3: "Advanced Permissions",
    hp_ef_4: "Custom Reports",
    hp_ef_5: "Priority Support",
    hp_ef_6: "Custom Integrations",

    hp_cmp_title: "Feature comparison across plans",
    hp_full_pricing_link: "Open full Pricing page →",
    hp_cmp_col_feat: "Capability",
    hp_cmp_yes: "Included",
    hp_cmp_basic: "Basic",
    hp_cmp_multi_wh: "Multi-Branch Inventory",
    hp_cmp_ai_row: "AI Business Assistant",
    hp_cmp_ai_planned: "Planned / Demo",
    hp_cmp_shops: "Shop Locations",
    hp_cmp_staff: "Staff & Permissions",
    hp_cmp_std: "Standard",

    hp_faq_kicker: "Plan Questions",
    hp_faq_title: "Frequently Asked Questions",
    hp_faq_sub:
      "Everything you need to know about switching plans, staff training, multi-shop support, and data security.",
    hp_faq_q1: "Can I change plans?",
    hp_faq_a1:
      "Yes. You can start on Starter and move to Business or Enterprise as your inventory, barcode, udhaar, or branch requirements grow—without losing existing records.",
    hp_faq_q2: "Is training available?",
    hp_faq_a2:
      "Yes. Guided onboarding and walkthrough training are available in both Nepali and English for shop owners, cashiers, and store managers.",
    hp_faq_q3: "Can I use it for multiple shops?",
    hp_faq_a3:
      "Starter covers a single shop counter. For multiple shops, branch stock transfers, and consolidated owner reports, choose our Enterprise plan.",
    hp_faq_q4: "Is my data secure?",
    hp_faq_a4:
      "Yes. Role-based permissions protect purchase costs, customer udhaar ledgers, and branch reports, and this public homepage never connects to private shop records.",
  },

  ne: {
    skip_link: "मुख्य सामग्रीमा जानुहोस्",
    brand_ne_name: "व्यापारसूत्र",
    nav_home: "गृहपृष्ठ",
    nav_features: "सुविधाहरू",
    nav_pricing: "मूल्य योजना",
    nav_support: "सहयोग",
    nav_solutions: "समाधानहरू",
    nav_about: "हाम्रो बारेमा",
    nav_contact: "सम्पर्क",
    nav_login: "लगइन",
    lang_toggle_btn: "English",
    lang_toggle_aria: "Switch language to English",
    mobile_lang_btn: "Switch to English",

    hero_kicker: "BYAPARSUTRA · व्यापार व्यवस्थापन प्रणाली",
    hero_title: "तपाईंको सम्पूर्ण व्यापार, एउटै प्रणालीमा।",
    hero_slogan_alt: "Your Entire Business, One Smart System.",
    hero_desc:
      "बिक्री, स्टक, हिसाबकिताब र दैनिक व्यापार व्यवस्थापन अब पहिलेभन्दा सरल, व्यवस्थित र प्रभावकारी।",
    hero_cta_start: "सुरु गर्नुहोस्",
    hero_cta_login: "लगइन",
    hero_explore_preview: "प्रणालीको प्रत्यक्ष झलक हेर्नुहोस्",
    hero_explore_ai: "AI र ड्यासबोर्ड झलक हेर्नुहोस्",
    hero_meta_note: "खुद्रा, थोक र वितरक व्यापारका लागि उपयुक्त",

    mock_org: "हिमालयन ट्रेडर्स · काठमाडौं",
    mock_demo_note: "नमुना प्रदर्शनी दृश्य",
    mock_date: "मंसिर २०८३",
    mock_kpi_today: "आजको बिक्री",
    mock_kpi_today_sub: "हिजोको तुलनामा +१४.२%",
    mock_kpi_month: "मासिक आम्दानी",
    mock_kpi_month_sub: "२४८ बिल जारी",
    mock_kpi_stock: "स्टक मूल्याङ्कन",
    mock_kpi_stock_sub: "४१२ सक्रिय सामग्री",
    mock_chart_title: "साप्ताहिक बिक्री सारांश",
    mock_chart_meta: "आइत – शनि",
    day_sun: "आइत",
    day_mon: "सोम",
    day_tue: "मंगल",
    day_wed: "बुध",
    day_thu: "बिही",
    day_fri: "शुक्र",
    day_sat: "शनि",
    mock_inv_title: "स्टक विवरण",
    mock_inv_meta: "३ सामग्री",
    mock_inv_item1: '४३" स्मार्ट एलईडी टिभी',
    mock_inv_qty1: "१८ थान",
    mock_inv_item2: "२०W फास्ट चार्जर",
    mock_inv_qty2: "६४ थान",
    mock_inv_item3: "८०mm थर्मल रोल",
    mock_inv_qty3: "न्यून · ६ बाँकी",
    mock_tx_title: "हालका कारोबारहरू",
    mock_tx_meta: "नमुना खाता प्रविष्टि",
    th_invoice: "बिल नं.",
    th_party: "ग्राहक / पार्टी",
    th_type: "भुक्तानी",
    th_amount: "रकम",
    tx_party_1: "नबिन इलेक्ट्रोनिक्स",
    tx_party_2: "पाटन होलसेल मार्ट",
    tx_party_3: "आरभ खुद्रा काउन्टर",
    tx_mode_paid: "नगद भुक्तानी",
    tx_mode_credit: "उधारो खाता",
    tx_mode_qr: "क्यूआर भुक्तानी",

    hl_billing_title: "स्मार्ट बिलिङ",
    hl_billing_desc: "छिटो र व्यवस्थित दैनिक बिल काट्ने सुविधा",
    hl_inventory_title: "स्टक नियन्त्रण",
    hl_inventory_desc: "सामानको मौज्दात र न्यून स्टक जानकारी",
    hl_reports_title: "व्यापार प्रतिवेदन",
    hl_reports_desc: "बिक्री, खरिद र उधारोको स्पष्ट विवरण",
    hl_security_title: "सुरक्षित पहुँच",
    hl_security_desc: "कर्मचारी भूमिकाअनुसारको नियन्त्रित खाता",

    features_kicker: "मुख्य सुविधाहरू",
    features_title: "व्यापार व्यवस्थापनका सबै आवश्यक सुविधा",
    features_subtitle:
      "नेपाली पसल काउन्टर, गोदाम र बहु-शाखा व्यापारको दैनिक काम सहज बनाउन तयार पारिएका व्यावहारिक उपकरणहरू।",
    feat_1_title: "पीओएस र बिलिङ (POS & Billing)",
    feat_1_desc:
      "छुट, रसिद र विभिन्न भुक्तानी माध्यमसहित छिटो र व्यवस्थित बिक्री बिलिङ।",
    feat_2_title: "स्टक व्यवस्थापन (Inventory)",
    feat_2_desc:
      "सामानको मौज्दात, खरिद प्रवेश, आवतजावत र घट्दो स्टक तुरुन्तै अनुगमन गर्नुहोस्।",
    feat_3_title: "बारकोड स्क्यानिङ",
    feat_3_desc:
      "सामान खोज्न, मूल्य हेर्न र काउन्टर चेकआउट छिटो बनाउन बारकोड प्रणाली प्रयोग गर्नुहोस्।",
    feat_4_title: "कर्मचारी व्यवस्थापन",
    feat_4_desc:
      "क्यासियर, म्यानेजर र सञ्चालकका लागि छुट्टाछुट्टै भूमिका र पहुँच अधिकार तोक्नुहोस्।",
    feat_5_title: "उधारो र खाता व्यवस्थापन",
    feat_5_desc:
      "कागजी ढड्डा बिना नै ग्राहकको उधारो बाँकी, आंशिक भुक्तानी र इतिहास सुरक्षित राख्नुहोस्।",
    feat_6_title: "वारेन्टी व्यवस्थापन",
    feat_6_desc:
      "इलेक्ट्रोनिक्स र उपकरणहरूको सिरियल नम्बर, वारेन्टी अवधि र दाबी मिति अभिलेख राख्नुहोस्।",
    feat_7_title: "बिक्री र खरिद प्रतिवेदन",
    feat_7_desc:
      "दैनिक कारोबार, आपूर्तिकर्ता खरिद, नाफा र बढी बिक्री हुने सामानको स्पष्ट रिपोर्ट हेर्नुहोस्।",
    feat_8_title: "बहु-शाखा व्यवस्थापन",
    feat_8_desc:
      "एउटै ड्यासबोर्डबाट धेरै पसल शाखा, काउन्टर र स्टक स्थानान्तरणको निगरानी गर्नुहोस्।",

    preview_kicker: "प्रणाली झलक",
    preview_title: "हरेक काउन्टर र डेस्कका लागि स्पष्ट डिजाइन",
    preview_subtitle:
      "बिलिङ, स्टक र रिपोर्ट कसरी सँगै काम गर्छन् हेर्न तलका मुख्य खण्डहरू क्लिक गर्नुहोस्।",
    tab_analytics: "बिक्री विश्लेषण",
    tab_billing: "पीओएस बिलिङ",
    tab_inventory: "स्टक र वारेन्टी",
    tab_reports: "व्यापार प्रतिवेदन",
    side_dash: "ड्यासबोर्ड",
    side_pos: "पीओएस काउन्टर",
    side_inv: "स्टक र सिरियल",
    side_rep: "रिपोर्ट र उधारो",
    side_branch_lbl: "सक्रिय शाखा",
    side_branch_val: "न्युरोड मुख्य शाखा",

    p1_heading: "बिक्री र शाखा सारांश",
    p1_caption: "स्थिर प्रदर्शनी दृश्य · नमुना नेपाली व्यापार विवरण",
    p1_period: "आर्थिक वर्ष २०८३/८४",
    p1_m1_lbl: "खुद बिक्री (३० दिन)",
    p1_m2_lbl: "कुल नाफा मार्जिन",
    p1_m3_lbl: "उठ्न बाँकी उधारो",
    p1_m4_lbl: "सक्रिय शाखाहरू",
    p1_m4_val: "३ स्थान",
    p1_chart_title: "मासिक बिक्री र खरिद प्रवृत्ति",
    p1_chart_legend: "बिक्री · खरिद",
    p1_branch_title: "शाखा अनुसार कारोबार",
    p1_branch_meta: "आज",
    br_1: "न्युरोड मुख्य",
    br_2: "पाटन काउन्टर",
    br_3: "पोखरा डिपो",

    p2_heading: "पीओएस र काउन्टर बिलिङ",
    p2_caption: "बारकोड स्क्यान, सिरियल प्रविष्टि र भुक्तानी सारांश",
    p2_scan_hint: "बारकोड स्क्यान वा SKU खोज्नुहोस्: 8901425001...",
    p2_col_item: "सामान",
    p2_col_qty: "परिमाण",
    p2_col_rate: "दर",
    p2_col_total: "जम्मा",
    p2_item_1: "इन्डक्सन कुकटप २०००W",
    p2_item_2: "सर्ज प्रोटेक्टर ६-सकेट",
    p2_item_3: "HDMI २.१ केबल",
    p2_sub: "उप-जम्मा",
    p2_disc: "छुट (५%)",
    p2_grand: "कुल जम्मा",
    p2_modes: "नगद · क्यूआर भुक्तानी · ग्राहक उधारो",

    p3_heading: "सामान स्टक र सिरियल वारेन्टी",
    p3_caption: "मौज्दात संख्या, सिरियल नम्बर र वारेन्टी अवधि हेर्नुहोस्",
    p3_period: "४१२ सामग्री सूचीबद्ध",
    p3_col_sku: "SKU / सिरियल",
    p3_col_prod: "सामानको नाम",
    p3_col_war: "वारेन्टी",
    p3_col_stock: "उपलब्ध",
    p3_r1_name: '४३" स्मार्ट एलईडी टिभी',
    p3_r1_war: "२४ महिना · सिरियल सहित",
    p3_r2_name: "१२००VA साइनवेभ इन्भर्टर",
    p3_r2_war: "१८ महिना · सिरियल सहित",
    p3_r3_name: "२०W USB-C एडाप्टर",
    p3_r3_war: "६ महिना · सामान्य",
    p3_r4_name: "८०mm थर्मल पेपर प्याक",
    p3_r4_war: "उपभोग्य सामग्री",
    p3_r4_qty: "६ (मगाउनुहोस्)",

    p4_heading: "बिक्री, खरिद र उधारो प्रतिवेदन",
    p4_caption: "उधारो अवधि वर्गीकरण र भुक्तानी ट्र्याकिङ",
    p4_period: "दैनिक · मासिक · पार्टीगत",
    p4_c1_lbl: "०–१५ दिनको उधारो",
    p4_c1_sub: "१४ नियमित थोक ग्राहक",
    p4_c2_lbl: "१६–३० दिनको उधारो",
    p4_c2_sub: "६ खाता यस हप्ता भुक्तानी म्याद",
    p4_c3_lbl: "३०+ दिन नाघेको",
    p4_c3_sub: "२ फलो-अप सूचीबद्ध",

    why_kicker: "किन BYAPARSUTRA?",
    why_title: "नेपाली व्यापारको वास्तविक कार्यशैली अनुरूप निर्मित",
    why_subtitle:
      "छरिएका कापी, स्प्रेडसिट र अनुमानको सट्टा सम्पूर्ण टिमले छिट्टै सिक्न सक्ने व्यवस्थित प्रणाली अपनाउनुहोस्।",
    why_1_title: "सजिलो व्यापार व्यवस्थापन",
    why_1_desc:
      "अनावश्यक जटिलता बिनाको सफा डिजाइन, जसले सञ्चालक र कर्मचारी दुवैलाई पहिलो दिनदेखि सहज बनाउँछ।",
    why_2_title: "व्यवस्थित अभिलेख",
    why_2_desc:
      "प्रत्येक बिल, खरिद खाता, उधारो प्रविष्टि र वारेन्टी सिरियल एउटै खोज्न मिल्ने स्थानमा रहन्छ।",
    why_3_title: "छिटो बिलिङ प्रक्रिया",
    why_3_desc:
      "भीडभाड हुने समयमा पनि बारकोड स्क्यान र द्रुत छनोटमार्फत ग्राहकको बिल छिटो तयार पार्नुहोस्।",
    why_4_title: "उत्कृष्ट स्टक नियन्त्रण",
    why_4_desc:
      "कुन सामान छिटो बिक्री भइरहेको छ र कुन शाखामा कति मौज्दात बाँकी छ स्पष्ट देख्नुहोस्।",
    why_5_title: "भूमिका अनुसारको पहुँच",
    why_5_desc:
      "क्यासियर, स्टोर किपर र म्यानेजरलाई आवश्यक अनुमति दिई मुख्य वित्तीय विवरण सुरक्षित राख्नुहोस्।",
    why_6_title: "डेस्कटप र मोबाइलमैत्री",
    why_6_desc:
      "काउन्टरको डेस्कटप, ल्यापटप, ट्याब्लेट वा मोबाइल ब्राउजरबाट जुनसुकै बेला सहजै सञ्चालन गर्नुहोस्।",

    sol_kicker: "व्यापार समाधानहरू",
    sol_title: "विभिन्न किसिमका व्यापार र पसलका लागि उपयुक्त",
    sol_subtitle:
      "तपाईंको एकल खुद्रा पसल होस् वा बहु-शाखा थोक डिपो, BYAPARSUTRA तपाईंको कार्यशैलीसँग सहजै मिल्छ।",
    sol_1_title: "इलेक्ट्रोनिक्स पसल",
    sol_1_desc:
      "सिरियल नम्बर, IMEI विवरण, वारेन्टी अवधि र एसेसरिजको छिटो बिलिङ व्यवस्थित गर्नुहोस्।",
    sol_2_title: "खुद्रा व्यापार (Retail)",
    sol_2_desc:
      "बारकोड स्क्यानिङ, स्पष्ट मूल्य निर्धारण र दैनिक नगद मिलानमार्फत पसल छिटो सञ्चालन गर्नुहोस्।",
    sol_3_title: "थोक व्यापार (Wholesale)",
    sol_3_desc:
      "थोक खरिद बिल, पार्टीगत खाता र उधारो संकलनको हिसाबकिताब सहजै राख्नुहोस्।",
    sol_4_title: "वितरकहरू (Distributors)",
    sol_4_desc:
      "शाखा अनुसार गोदामको स्टक समन्वय, बक्यौता निगरानी र क्षेत्रगत बिक्री विश्लेषण गर्नुहोस्।",
    sol_5_title: "सामान्य व्यापारिक संस्थाहरू",
    sol_5_desc:
      "खरिद, स्टक मूल्याङ्कन, कर्मचारी अनुमति र दैनिक बिक्री प्रतिवेदन एउटै भरपर्दो प्रणालीमा एकीकृत गर्नुहोस्।",

    about_kicker: "BYAPARSUTRA को बारेमा",
    about_title: "व्यापारलाई डिजिटल बनाउने हाम्रो उद्देश्य",
    about_p1:
      "BYAPARSUTRA (व्यापारसूत्र) नेपालका व्यवसायहरूको दैनिक सञ्चालनलाई व्यवस्थित डिजिटल व्यवस्थापनमार्फत सरल बनाउने स्पष्ट उद्देश्यका साथ निर्माण गरिएको हो।",
    about_p2:
      "अझै पनि धेरै खुद्रा पसल, इलेक्ट्रोनिक्स बिक्रेता र थोक व्यापारीहरू कागजी बिल बुक, छरिएका स्टक नोट र छुट्टै उधारो खातामा निर्भर छन्। BYAPARSUTRA ले बिलिङ, स्टक, वारेन्टी, कर्मचारी भूमिका र बहु-शाखा प्रतिवेदनलाई एउटै स्पष्ट प्रणालीमा ल्याई व्यवसायीलाई सही निर्णय लिन मद्दत गर्छ।",
    about_pil1_t: "स्थानीय व्यापार केन्द्रित",
    about_pil1_d:
      "नेपाली व्यापारिक अभ्यास, उधारो कारोबार र काउन्टर कार्यप्रणालीलाई ध्यानमा राखी डिजाइन गरिएको।",
    about_pil2_t: "सरल र स्पष्ट अनुभव",
    about_pil2_d:
      "नेपाली र अङ्ग्रेजी दुवै भाषामा सहज इन्टरफेस, ताकि हरेक कर्मचारीले सजिलै प्रयोग गर्न सकून्।",

    cta_kicker: "आजै सुरु गर्नुहोस् · Get Started Today",
    cta_title: "आजै आफ्नो व्यापारलाई व्यवस्थित बनाउनुहोस्।",
    cta_subtitle: "Take Your Business Management to the Next Level.",
    cta_button: "BYAPARSUTRA मा लगइन गर्नुहोस्",

    contact_kicker: "सम्पर्क गर्नुहोस्",
    contact_title: "BYAPARSUTRA सुरु गर्ने बारे जिज्ञासा छ?",
    contact_subtitle:
      "प्रणाली सेटअप, बहु-शाखा व्यवस्थापन वा डेमो जानकारीका लागि हाम्रो टिमसँग सम्पर्क गर्नुहोस्।",
    contact_email_lbl: "इमेल",
    contact_phone_lbl: "फोन",
    contact_office_lbl: "कार्यालय ठेगाना",

    form_name_lbl: "पूरा नाम",
    form_name_ph: "उदा. रमेश अधिकारी",
    form_biz_lbl: "व्यापारको नाम",
    form_biz_ph: "उदा. सगरमाथा ट्रेडर्स",
    form_email_lbl: "इमेल ठेगाना",
    form_email_ph: "name@business.com",
    form_phone_lbl: "फोन नम्बर",
    form_phone_ph: "+977 98XXXXXXXX",
    form_msg_lbl: "सन्देश",
    form_msg_ph: "आफ्नो पसल वा व्यापारिक आवश्यकता बारे लेख्नुहोस्...",
    form_static_note:
      "तपाईंको सन्देश प्रमाणित गरी सिधै BYAPARSUTRA मालिक इनबक्स (Owner Inbox) मा पठाइनेछ।",
    form_submit: "सन्देश पठाउनुहोस्",
    form_sending: "पठाउँदै छ...",

    footer_desc:
      "व्यापार व्यवस्थापन प्रणाली — नेपालमा बिक्री, स्टक, बिलिङ र उधारो व्यवस्थापनका लागि आधुनिक ईआरपी सफ्टवेयर।",
    footer_quick: "द्रुत लिङ्कहरू",
    footer_modules: "मुख्य सुविधाहरू",
    footer_contact: "सम्पर्क",
    footer_owner_inbox: "मालिक इनबक्स (लक गरिएको)",
    footer_rights: "सर्वाधिकार सुरक्षित।",
    footer_tagline: "व्यापार व्यवस्थापन प्रणाली",
    footer_ai: "AI सहायक डेमो",
    footer_pricing_sec: "मूल्य र योजनाहरू",
    footer_knowledge: "नेपाल ज्ञान केन्द्र",
    footer_shop_int: "पसल विश्लेषण (Intelligence)",
    footer_prod_int: "सामान विश्लेषण",
    footer_credit_ai: "उधारो र वित्त AI",
    footer_news: "आधिकारिक व्यापार सूचना",

    ai_kicker: "योजनाबद्ध AI सुविधा · DEMO झलक",
    ai_title: "BYAPARSUTRA AI व्यापार सहायक",
    ai_subtitle:
      "स्टक, दैनिक बिक्री, ग्राहकको उधारो वा सप्लायरलाई दिन बाँकी रकमबारे सरल नेपाली वा अङ्ग्रेजीमा प्रश्न सोध्नुहोस्। वास्तविक ERP सँग नजोडिएसम्म तल काल्पनिक डेमो उत्तर देखाइएको छ।",
    ai_illus_caption:
      "योजनाबद्ध ERP AI सहायक · काल्पनिक DEMO उत्तर हेर्न तलका प्रश्नहरूमा क्लिक गर्नुहोस्",
    ai_win_title: "BYAPARSUTRA AI सहायक",
    ai_win_meta: "DEMO · काल्पनिक नमुना खाता",
    demo_label: "DEMO",
    ai_role_owner: "पसल सञ्चालक",
    ai_role_bot: "BYAPARSUTRA AI · DEMO",
    ai_m1_default: "सक्रिय सामग्री (Demo)",
    ai_m2_default: "कुल थान स्टक (Demo)",
    ai_m3_default: "न्यून स्टक चेतावनी",
    ai_disclaimer:
      "योजनाबद्ध सुविधा झलक: माथिका सबै तथ्याङ्क काल्पनिक DEMO उदाहरण हुन्। वास्तविक उत्तर पछि तपाईंको BYAPARSUTRA ERP ब्याकएन्डबाट आउनेछ।",

    si_kicker: "पसल विश्लेषण · DEMO DATA",
    si_title: "एउटै इन्टेलिजेन्स दृश्यमा पसलको सम्पूर्ण अवस्था",
    si_subtitle:
      "स्टक, ग्राहक उधारो, दैनिक कारोबार र कुल नाफाको योजनाबद्ध प्रत्यक्ष अनुगमन (काल्पनिक नमुना तथ्याङ्क)।",
    si_demo_badge: "DEMO DATA · योजनाबद्ध ERP क्षमता",
    si_k1: "कुल सामग्री (Products)",
    si_k1_sub: "सक्रिय सूचीबद्ध SKUs (Demo)",
    si_k2: "उपलब्ध स्टक",
    si_k2_sub: "२ काउन्टरमा कुल थान (Demo)",
    si_k3: "न्यून स्टक चेतावनी",
    si_k3_sub: "थप मगाउनुपर्ने सामग्री (Demo)",
    si_k4: "ग्राहकको बाँकी उधारो",
    si_k4_sub: "२२ उधारो खाता (Demo)",
    si_k5: "आजको बिक्री",
    si_k5_sub: "१९ बिल · नमुना मान",
    si_k6: "मासिक आम्दानी",
    si_k6_sub: "मंसिर नमुना चक्र",
    si_k7: "कुल नाफा (Gross Profit)",
    si_k7_sub: "१८.४% अनुमानित मार्जिन (Demo)",
    si_chart1_title: "साप्ताहिक बिक्री र कुल नाफा (Demo)",
    si_chart1_leg: "आम्दानी · कुल नाफा",
    si_chart2_title: "वर्ग अनुसार स्टक वितरण (Demo)",
    si_cat1: "चार्जर र पावर",
    si_cat2: "स्मार्टफोन र उपकरण",
    si_cat3: "हेडफोन र अडियो",
    si_cat4: "केबल र एसेसरिज",

    pi_kicker: "सामान विश्लेषण · DEMO DATA",
    pi_title: "स्मार्ट सामग्री विवरण र न्यून स्टक चेतावनी",
    pi_subtitle:
      "BYAPARSUTRA ले बिक्री मूल्य, स्टक संख्या र न्यून स्टक जोखिम कसरी देखाउँछ भन्ने नमुना इलेक्ट्रोनिक्स कार्डहरू (सबै मान DEMO DATA हुन्)।",
    pi_f_all: "सबै डेमो सामग्री",
    pi_f_ok: "स्टक उपलब्ध",
    pi_f_low: "न्यून स्टक चेतावनी",
    pi_demo_meta_phone: "DEMO DATA · स्मार्टफोन",
    pi_p1_name: "प्रो X 5G स्मार्टफोन (128GB)",
    pi_price_lbl: "बिक्री मूल्य",
    pi_stock_lbl: "स्टक संख्या",
    pi_p1_qty: "१४ थान",
    pi_status_ok: "स्टक उपलब्ध · सामान्य अवस्था",
    pi_demo_meta_charger: "DEMO DATA · चार्जर",
    pi_p2_name: "६५W GaN USB-C फास्ट चार्जर",
    pi_p2_qty: "४ थान",
    pi_status_low: "न्यून स्टक चेतावनी · छिट्टै मगाउनुहोस्",
    pi_demo_meta_audio: "DEMO DATA · हेडफोन",
    pi_p3_name: "स्टुडियो वायरलेस ANC हेडफोन",
    pi_p3_qty: "२२ थान",
    pi_demo_meta_acc: "DEMO DATA · एसेसरिज",
    pi_p4_name: "१००००mAh पावर बैंक र हब किट",
    pi_p4_qty: "५ थान",

    cf_kicker: "उधारो र वित्त AI · DEMO झलक",
    cf_title: "स्मार्ट उधारो, सप्लायर बक्यौता र नाफा विश्लेषण",
    cf_subtitle:
      "ग्राहकको बाँकी उधारो, सप्लायरलाई दिनुपर्ने रकम, भुक्तानी इतिहास र मासिक नाफाको योजनाबद्ध AI सारांश (काल्पनिक नमुना तथ्याङ्क)।",
    cf_t1: "ग्राहक उधारो",
    cf_t2: "सप्लायर बक्यौता",
    cf_t3: "भुक्तानी इतिहास",
    cf_t4: "बिक्री र नाफा विश्लेषण",
    cf_p1_h: "ग्राहकको बाँकी उधारो (DEMO)",
    cf_p1_c: "म्याद नाघेका उधारो सम्झाउने नमुना AI सारांश",
    cf_p1_total: "जम्मा: NPR 4,12,000",
    cf_col_party: "ग्राहक / पार्टी",
    cf_col_aging: "अवधि",
    cf_col_note: "AI रिमाइन्डर नोट",
    cf_col_bal: "बाँकी रकम",
    cf_r1_note: "१५-दिने उधारो चक्रभित्र",
    cf_r2_note: "फलो-अप आवश्यक (३०+ दिन)",
    cf_r3_note: "आंशिक भुक्तानी प्राप्त",
    cf_p2_h: "सप्लायरलाई दिन बाँकी रकम (DEMO)",
    cf_p2_c: "आगामी वितरक भुक्तानी र खरिद तालिका",
    cf_p2_total: "जम्मा बाँकी: NPR 2,85,000",
    cf_col_sup: "सप्लायर",
    cf_col_bill: "खरिद नं.",
    cf_col_due: "भुक्तानी म्याद",
    cf_col_amt: "रकम",
    cf_s1_due: "३ दिनमा म्याद",
    cf_s2_due: "११ दिनमा म्याद",
    cf_s3_due: "तालिकाबद्ध",
    cf_p3_h: "हालको भुक्तानी इतिहास (DEMO)",
    cf_p3_c: "नगद, क्यूआर र बैंक ट्रान्सफर नमुना अभिलेख",
    cf_p3_tag: "काल्पनिक खाता लग",
    cf_col_ref: "रसिद",
    cf_col_method: "माध्यम",
    cf_h1_ch: "प्राप्त · बैंक क्यूआर",
    cf_h2_ch: "भुक्तानी · ConnectIPS",
    cf_h3_ch: "प्राप्त · नगद",
    cf_p4_h: "मासिक बिक्री र नाफा विश्लेषण (DEMO)",
    cf_p4_c: "मासिक आम्दानी र कुल मार्जिन तुलना गर्ने योजनाबद्ध AI सारांश",
    cf_p4_tag: "मार्जिन: १८.४% (Demo)",
    cf_a1_lbl: "मासिक बिक्री (Demo)",
    cf_a1_sub: "अघिल्लो नमुना महिनाभन्दा +९.६%",
    cf_a2_lbl: "खरिद लागत (Demo)",
    cf_a2_sub: "सामान लागत ८१.६%",
    cf_a3_lbl: "अनुमानित कुल नाफा (Demo)",
    cf_a3_sub: "मुख्य योगदान: स्मार्टफोन र चार्जर",

    kc_kicker: "आधिकारिक पोर्टल निर्देशिका · नेपाल",
    kc_title: "नेपाल व्यापार ज्ञान केन्द्र",
    kc_subtitle:
      "कर, दर्ता, श्रम, भन्सार र बैंकिङ नियमका लागि नेपाल सरकार र नेपाल राष्ट्र बैंकका आधिकारिक पोर्टलहरूको प्रत्यक्ष लिङ्क। हामी नियम वा कर दर अनुमान नगरी सिधै आधिकारिक स्रोतमा जोड्छौँ।",
    kc_src_ird: "आन्तरिक राजस्व विभाग · ird.gov.np",
    kc_1_t: "प्यान र भ्याट (PAN & VAT)",
    kc_1_d:
      "स्थायी लेखा नम्बर (PAN), मूल्य अभिवृद्धि कर दर्ता, ई-फाइलिङ र करदाता सूचनाका लागि आधिकारिक पोर्टल।",
    kc_2_t: "आयकर (Income Tax)",
    kc_2_d:
      "आधिकारिक आयकर ऐन, वार्षिक आर्थिक ऐनका प्रावधान र कर विवरण दाखिला पोर्टल हेर्नुहोस्।",
    kc_src_ocr: "कम्पनी रजिस्ट्रार · ocr.gov.np",
    kc_3_t: "व्यापार दर्ता (Registration)",
    kc_3_d:
      "कम्पनी दर्ता, अद्यावधिक र वैधानिक अभिलेखका लागि कम्पनी रजिस्ट्रारको कार्यालयको आधिकारिक पोर्टल।",
    kc_src_moless: "श्रम मन्त्रालय · moless.gov.np",
    kc_4_t: "श्रम कानुन (Labour Law)",
    kc_4_d:
      "श्रम, रोजगार तथा सामाजिक सुरक्षा मन्त्रालयका श्रम नीति, कार्यस्थल मापदण्ड र सामाजिक सुरक्षा सूचनाहरू।",
    kc_src_nrb: "नेपाल राष्ट्र बैंक · nrb.org.np",
    kc_5_t: "बैंकिङ नियमन",
    kc_5_d:
      "केन्द्रीय बैंकका निर्देशन, डिजिटल भुक्तानी परिपत्र, विदेशी विनिमय सूचना र मौद्रिक नीति प्रकाशनहरू।",
    kc_src_cust: "भन्सार विभाग · customs.gov.np",
    kc_6_t: "आयात र निर्यात",
    kc_6_d:
      "आधिकारिक भन्सार दरबन्दी, HS कोड, आयात/निर्यात प्रक्रिया र भन्सार कार्यालय सूचनाहरू।",
    kc_src_doc: "वाणिज्य विभाग · doc.gov.np",
    kc_7_t: "उपभोक्ता संरक्षण",
    kc_7_d:
      "वाणिज्य, आपूर्ति तथा उपभोक्ता संरक्षण विभागका बजार अनुगमन, मूल्य पारदर्शिता र व्यापार मापदण्डहरू।",
    kc_src_gov: "नेपाल पोर्टल र राजपत्र · nepal.gov.np",
    kc_8_t: "सरकारी सूचनाहरू",
    kc_8_d:
      "नेपाल सरकारका आधिकारिक घोषणा, मन्त्रालयहरू र नेपाल राजपत्र प्रकाशनहरूको केन्द्रीय प्रवेशद्वार।",
    kc_visit: "आधिकारिक स्रोत हेर्नुहोस् ↗",

    bn_kicker: "आधिकारिक स्रोत निर्देशिका · स्थिर झलक",
    bn_title: "नेपाल व्यापार समाचार र आधिकारिक परिपत्र",
    bn_subtitle:
      "यस स्थिर पृष्ठमा प्रत्यक्ष समाचार फिड जोडिएको छैन। हालका सूचना र परिपत्रहरू सिधै हेर्न तलका आधिकारिक सरकारी पोर्टलहरू छान्नुहोस्।",
    bn_f_all: "सबै",
    bn_f_tax: "कर र वित्त",
    bn_f_bank: "बैंकिङ",
    bn_f_trade: "व्यापार र भन्सार",
    bn_f_reg: "दर्ता र श्रम",
    bn_cat_tax: "कर र वित्त",
    bn_cat_bank: "बैंकिङ",
    bn_cat_trade: "व्यापार र भन्सार",
    bn_cat_reg: "दर्ता र श्रम",
    bn_live_note: "आधिकारिक निर्देशिका (प्रत्यक्ष पोर्टल जाँच गर्नुहोस्)",
    bn_1_t: "आन्तरिक राजस्व विभाग — कर सूचना र परिपत्रहरू",
    bn_1_d:
      "प्यान, भ्याट दाखिला तालिका, आयकर परिपत्र र करदाता सल्लाहबारे आधिकारिक सूचना जाँच गर्नुहोस्।",
    bn_2_t: "नेपाल राष्ट्र बैंक — मौद्रिक नीति, विनिमय र भुक्तानी परिपत्र",
    bn_2_d:
      "क्यूआर/डिजिटल भुक्तानी, SME कर्जा निर्देशन र दैनिक विनिमय दर सम्बन्धी केन्द्रीय बैंकका सूचनाहरू।",
    bn_3_t: "अर्थ मन्त्रालय — बजेट र वित्तीय नीति अद्यावधिक",
    bn_3_d:
      "संघीय बजेट वक्तव्य, आर्थिक सर्वेक्षण र अर्थ मन्त्रालयका आधिकारिक प्रेस विज्ञप्तिहरू हेर्नुहोस्।",
    bn_4_t: "भन्सार विभाग — व्यापार र भन्सार दरबन्दी परिपत्र",
    bn_4_d:
      "सीमा भन्सार अद्यावधिक, आयात/निर्यात कागजात परिपत्र र आधिकारिक भन्सार दर प्रकाशनहरू।",
    bn_5_t: "वाणिज्य विभाग — बजार र उपभोक्ता सूचना",
    bn_5_d:
      "खुद्रा अनुपालन, बिलिङ नियम र उपभोक्ता हित संरक्षण सम्बन्धी सार्वजनिक सूचनाहरू।",
    bn_6_t: "OCR, श्रम मन्त्रालय र नेपाल राजपत्र — वैधानिक सूचना",
    bn_6_d:
      "कम्पनी दर्ता सूचना (ocr.gov.np) र आधिकारिक नेपाल राजपत्र प्रकाशन (dop.gov.np) हेर्नुहोस्।",
    bn_read_more: "थप पढ्नुहोस् ↗",

    err_name_req: "कृपया कम्तीमा २ अक्षरको पूरा नाम लेख्नुहोस्।",
    err_email_req: "कृपया मान्य इमेल ठेगाना लेख्नुहोस्।",
    err_phone_fmt: "कृपया मान्य फोन नम्बर लेख्नुहोस् (कम्तीमा ७ अङ्क)।",
    err_msg_req: "कृपया कम्तीमा १० अक्षरको सन्देश लेख्नुहोस्।",
    form_ready_prefix:
      "तपाईंको विवरण स्थानीय रूपमा प्रमाणित भयो (यहाँ ब्याकएन्ड सर्भर छैन)। कृपया तल दिइएको इमेल वा फोनमार्फत सिधै सम्पर्क गर्नुहोस्:",
    form_sent_prefix:
      "धन्यवाद! तपाईंको सन्देश सिधै BYAPARSUTRA मालिक इनबक्स (Owner Inbox) मा सुरक्षित रूपमा पठाइयो। हामी छिट्टै तपाईंको इमेल वा फोनमा सम्पर्क गर्नेछौं।",
    form_send_error_prefix:
      "अहिले अनलाइन सन्देश पठाउन सकिएन। कृपया सिधै इमेल एप वा फोनमार्फत सम्पर्क गर्नुहोस्:",
    form_mailto_cta: "इमेल एपमा खोल्नुहोस्",

    hp_pr_kicker: "मूल्य र योजनाहरू",
    hp_pr_title: "तपाईंको व्यवसायका लागि सही योजना",
    hp_pr_subtitle:
      "तपाईंको पसलको आकार र कार्यप्रणाली अनुसार योजना छान्नुहोस्। सशुल्क योजनाको अन्तिम मूल्य छिट्टै सार्वजनिक गरिनेछ (कुनै लुकेको शुल्क छैन)।",
    hp_bill_monthly: "मासिक (Monthly)",
    hp_bill_yearly: "वार्षिक (Yearly)",
    hp_bill_note_monthly: "मासिक दृश्य · सशुल्क योजनाको मूल्य छिट्टै आउँदैछ।",
    hp_bill_note_yearly: "वार्षिक दृश्य · वार्षिक दर छिट्टै सार्वजनिक गरिनेछ (विवरणका लागि सम्पर्क गर्नुहोस्)।",

    hp_plan_starter_name: "Starter (स्टार्टर)",
    hp_plan_starter_tag: "एकल काउन्टर खुद्रा पसलका लागि",
    hp_price_free: "निःशुल्क (FREE)",
    hp_starter_cycle_monthly: "सुरुवाती पहुँच · एकल पसल · मासिक दृश्य",
    hp_starter_cycle_yearly: "सुरुवाती पहुँच · एकल पसल · वार्षिक दृश्य",
    hp_plan_starter_desc:
      "दैनिक काउन्टर बिलिङ, आधारभूत स्टक नियन्त्रण र सामान्य व्यापार प्रतिवेदनका लागि उपयुक्त।",
    hp_cta_get_started: "सुरु गर्नुहोस्",
    hp_inc_starter: "Starter मा समावेश सुविधाहरू",
    hp_sf_1: "आधारभूत पीओएस र बिलिङ (Basic POS)",
    hp_sf_2: "सामान र स्टक व्यवस्थापन",
    hp_sf_3: "आधारभूत प्रतिवेदन (Basic Reports)",
    hp_sf_4: "एकल पसल (Single Shop)",
    hp_sf_5: "सीमित कर्मचारी खाता",

    hp_most_popular: "सर्वाधिक लोकप्रिय",
    hp_plan_biz_name: "Business (बिजनेस)",
    hp_plan_biz_tag: "सक्रिय इलेक्ट्रोनिक्स, खुद्रा र थोक व्यापारीका लागि",
    hp_price_tbd: "मूल्य TBD",
    hp_biz_cycle_monthly: "मूल्य छिट्टै आउँदैछ · मासिक दृश्य",
    hp_biz_cycle_yearly: "मूल्य छिट्टै आउँदैछ · वार्षिक दृश्य",
    hp_plan_biz_desc:
      "उन्नत स्टक, बारकोड, वारेन्टी सिरियल नम्बर, उधारो खाता र योजनाबद्ध AI व्यापार सहायक सहितको पूर्ण समाधान।",
    hp_cta_choose_plan: "योजना छान्नुहोस्",
    hp_inc_biz: "Starter का सबै सुविधा सहित",
    hp_bf_1: "Starter का सबै सुविधाहरू",
    hp_bf_2: "उन्नत स्टक व्यवस्थापन",
    hp_bf_3: "बारकोड व्यवस्थापन",
    hp_bf_4: "वारेन्टी र सिरियल नम्बर ट्र्याकिङ",
    hp_bf_5: "उधारो र खाता व्यवस्थापन",
    hp_bf_6: "AI व्यापार सहायक (योजनाबद्ध / Demo)",
    hp_bf_7: "उन्नत प्रतिवेदन (Advanced Reports)",
    hp_bf_8: "बहु-कर्मचारी खाताहरू",

    hp_plan_ent_name: "Enterprise (इन्टरप्राइज)",
    hp_plan_ent_tag: "बहु-शाखा र वितरक सञ्जालका लागि",
    hp_price_custom: "आवश्यकता अनुसार",
    hp_ent_cycle_monthly: "अनुकूलित कोटेशन · मासिक विकल्प",
    hp_ent_cycle_yearly: "अनुकूलित कोटेशन · वार्षिक विकल्प",
    hp_plan_ent_desc:
      "धेरै शाखा, गोदाम, विशेष अनुमति र अनुकूलित इन्टिग्रेसन आवश्यक पर्ने व्यावसायिक संस्थाका लागि।",
    hp_cta_contact_sales: "सेल्ससँग सम्पर्क गर्नुहोस्",
    hp_inc_ent: "Business का सबै सुविधा सहित",
    hp_ef_1: "Business का सबै सुविधाहरू",
    hp_ef_2: "धेरै पसल / शाखाहरू (Multiple Branches)",
    hp_ef_3: "उन्नत पहुँच अनुमति (Advanced Permissions)",
    hp_ef_4: "अनुकूलित प्रतिवेदन (Custom Reports)",
    hp_ef_5: "प्राथमिकता सहयोग (Priority Support)",
    hp_ef_6: "कस्टम इन्टिग्रेसन",

    hp_cmp_title: "योजना अनुसार सुविधा तुलना",
    hp_full_pricing_link: "पूर्ण Pricing पृष्ठ खोल्नुहोस् →",
    hp_cmp_col_feat: "सुविधा / क्षमता",
    hp_cmp_yes: "समावेश",
    hp_cmp_basic: "आधारभूत",
    hp_cmp_multi_wh: "बहु-शाखा स्टक",
    hp_cmp_ai_row: "AI व्यापार सहायक",
    hp_cmp_ai_planned: "योजनाबद्ध / Demo",
    hp_cmp_shops: "पसल स्थान संख्या",
    hp_cmp_staff: "कर्मचारी र अनुमति",
    hp_cmp_std: "सामान्य",

    hp_faq_kicker: "योजना सम्बन्धी प्रश्नहरू",
    hp_faq_title: "बारम्बार सोधिने प्रश्नहरू",
    hp_faq_sub:
      "योजना परिवर्तन, तालिम, बहु-शाखा प्रयोग र डेटा सुरक्षाबारे स्पष्ट जानकारी।",
    hp_faq_q1: "के म योजना परिवर्तन गर्न सक्छु?",
    hp_faq_a1:
      "सक्नुहुन्छ। तपाईं Starter बाट सुरु गरी व्यापार विस्तारसँगै बिना डेटा हानि Business वा Enterprise योजनामा स्तरोन्नति गर्न सक्नुहुन्छ।",
    hp_faq_q2: "के प्रणाली प्रयोगका लागि तालिम उपलब्ध छ?",
    hp_faq_a2:
      "छ। पसल सञ्चालक, क्यासियर र स्टोर म्यानेजरका लागि नेपाली र अङ्ग्रेजी दुवैमा मार्गदर्शन तथा तालिम उपलब्ध छ।",
    hp_faq_q3: "के म धेरै पसलहरूको लागि प्रयोग गर्न सक्छु?",
    hp_faq_a3:
      "Starter ले एकल पसल समेट्छ। धेरै शाखा, गोदाम स्टक ट्रान्सफर र एकीकृत सञ्चालक प्रतिवेदनका लागि Enterprise योजना छान्नुहोस्।",
    hp_faq_q4: "के मेरो व्यापारिक डेटा सुरक्षित छ?",
    hp_faq_a4:
      "छ। भूमिका-आधारित अनुमतिले खरिद लागत, ग्राहक उधारो खाता र शाखा रिपोर्ट सुरक्षित राख्छ, र यो सार्वजनिक गृहपृष्ठले निजी पसल रेकर्ड देखाउँदैन।",
  },
};

/* ==========================================================================
   2B. AI BUSINESS ASSISTANT DEMO DATASET (Fictional Data Only)
   ========================================================================== */

const AI_DEMO_QA = {
  products: {
    question: "मेरो पसलमा कति वटा Product छन्?",
    scopeEn: "Sample Inventory Summary",
    scopeNe: "नमुना स्टक सारांश",
    headlineEn: "Your demo shop currently lists 412 active products (SKUs) totaling 4,860 units in stock.",
    headlineNe: "तपाईंको डेमो पसलमा हाल ४१२ वटा सक्रिय Product (SKUs) र जम्मा ४,८६० थान स्टक उपलब्ध छ।",
    detailEn:
      "Main categories: Smartphones (68), Chargers & Cables (1,420), Headphones & Audio (245), and Accessories (3,127). Seven items currently carry a low-stock warning.",
    detailNe:
      "प्रमुख वर्गहरू: स्मार्टफोन (६८), चार्जर र केबल (१,४२०), हेडफोन र अडियो (२४५), र अन्य एसेसरिज (३,१२७)। तीमध्ये ७ वटा सामान न्यून स्टक चेतावनीमा छन्।",
    metrics: [
      { labelEn: "Active SKUs (Demo)", labelNe: "सक्रिय सामग्री (Demo)", value: "412", warn: false },
      { labelEn: "Total Units (Demo)", labelNe: "कुल थान (Demo)", value: "4,860", warn: false },
      { labelEn: "Low Stock Alerts", labelNe: "न्यून स्टक चेतावनी", value: "7 Items", warn: true },
    ],
  },
  lowstock: {
    question: "कुन सामानको Stock कम छ?",
    scopeEn: "Sample Reorder Alert",
    scopeNe: "नमुना न्यून स्टक चेतावनी",
    headlineEn: "7 demo items are below reorder threshold, led by 65W GaN Chargers (4 left) and Power Bank Kits (5 left).",
    headlineNe: "७ वटा डेमो सामान न्यून स्टक सीमाभन्दा तल छन् — ६५W GaN चार्जर (४ थान) र पावर बैंक किट (५ थान) मुख्य छन्।",
    detailEn:
      "80mm Thermal Paper Rolls (6 packs left) and Type-C Braided Cables (8 units left) also need restocking based on recent demo sales speed.",
    detailNe:
      "८०mm थर्मल पेपर रोल (६ प्याक बाँकी) र Type-C केबल (८ थान बाँकी) पनि हालको नमुना बिक्री गतिअनुसार छिट्टै मगाउनुपर्ने देखिन्छ।",
    metrics: [
      { labelEn: "65W GaN Charger", labelNe: "६५W GaN चार्जर", value: "4 left", warn: true },
      { labelEn: "Power Bank Kit", labelNe: "पावर बैंक किट", value: "5 left", warn: true },
      { labelEn: "Thermal Roll Pack", labelNe: "थर्मल रोल प्याक", value: "6 left", warn: true },
    ],
  },
  udhaar: {
    question: "ग्राहकको कुल उधारो कति छ?",
    scopeEn: "Sample Customer Credit",
    scopeNe: "नमुना ग्राहक उधारो",
    headlineEn: "Total fictional customer outstanding credit (Udhaar) is NPR 4,12,000 across 22 party accounts.",
    headlineNe: "२२ ग्राहक खातामा कुल काल्पनिक उधारो बाँकी रकम NPR 4,12,000 रहेको छ।",
    detailEn:
      "NPR 2,45,000 is within 0–15 days, NPR 1,18,500 is between 16–30 days, and NPR 48,500 (2 accounts) is overdue beyond 30 days.",
    detailNe:
      "त्यसमध्ये NPR 2,45,000 ०–१५ दिनभित्र, NPR 1,18,500 १६–३० दिनभित्र, र NPR 48,500 (२ खाता) ३० दिनभन्दा बढी म्याद नाघेको छ।",
    metrics: [
      { labelEn: "Total Udhaar (Demo)", labelNe: "कुल उधारो (Demo)", value: "NPR 4,12,000", warn: false },
      { labelEn: "Overdue 30+ Days", labelNe: "३०+ दिन नाघेको", value: "NPR 48,500", warn: true },
      { labelEn: "Credit Accounts", labelNe: "उधारो खाता संख्या", value: "22", warn: false },
    ],
  },
  todaysales: {
    question: "आज कति बिक्री भयो?",
    scopeEn: "Sample Daily Turnover",
    scopeNe: "नमुना दैनिक बिक्री",
    headlineEn: "Today's demo sales total NPR 1,48,250 across 19 completed counter invoices.",
    headlineNe: "आज १९ वटा काउन्टर बिलमार्फत कुल NPR 1,48,250 बराबरको नमुना बिक्री भएको छ।",
    detailEn:
      "Payment split (Demo): Cash NPR 64,200, QR / Bank NPR 52,850, and Customer Credit NPR 31,200 across New Road & Patan counters.",
    detailNe:
      "भुक्तानी विवरण (Demo): नगद NPR 64,200, क्यूआर / बैंक NPR 52,850, र ग्राहक उधारो NPR 31,200 (न्युरोड र पाटन काउन्टर)।",
    metrics: [
      { labelEn: "Today's Sales (Demo)", labelNe: "आजको बिक्री (Demo)", value: "NPR 1,48,250", warn: false },
      { labelEn: "Bills Issued", labelNe: "जारी बिल", value: "19", warn: false },
      { labelEn: "Cash + QR Share", labelNe: "नगद + क्यूआर", value: "79%", warn: false },
    ],
  },
  profit: {
    question: "यो महिनाको नाफा कति भयो?",
    scopeEn: "Sample Profit Analysis",
    scopeNe: "नमुना मासिक नाफा",
    headlineEn: "Estimated demo gross profit for this month is NPR 6,40,850 on NPR 34,82,900 monthly revenue.",
    headlineNe: "यो महिनाको NPR 34,82,900 नमुना आम्दानीमा अनुमानित कुल नाफा (Gross Profit) NPR 6,40,850 रहेको छ।",
    detailEn:
      "Estimated gross margin stands at 18.4% (fictional demo calculation). Smartphones and fast chargers contributed the largest margin share.",
    detailNe:
      "अनुमानित नाफा मार्जिन १८.४% छ (काल्पनिक डेमो गणना)। स्मार्टफोन र फास्ट चार्जरले कुल नाफामा सबैभन्दा ठूलो योगदान दिएका छन्।",
    metrics: [
      { labelEn: "Monthly Sales (Demo)", labelNe: "मासिक बिक्री (Demo)", value: "NPR 34,82,900", warn: false },
      { labelEn: "Gross Profit (Demo)", labelNe: "कुल नाफा (Demo)", value: "NPR 6,40,850", warn: false },
      { labelEn: "Est. Margin", labelNe: "अनुमानित मार्जिन", value: "18.4%", warn: false },
    ],
  },
  bestseller: {
    question: "कुन सामान बढी बिक्री भयो?",
    scopeEn: "Sample Top Movers",
    scopeNe: "नमुना सर्वाधिक बिक्री",
    headlineEn: "Top-selling demo item by volume is 65W GaN USB-C Fast Charger (94 units sold this month).",
    headlineNe: "परिमाणका आधारमा सबैभन्दा बढी बिक्री भएको डेमो सामान ६५W GaN USB-C फास्ट चार्जर (यो महिना ९४ थान) हो।",
    detailEn:
      "By revenue, Pro X 5G Smartphone leads with 18 units sold (NPR 8,73,000), followed by Studio Wireless ANC Headphones (32 units).",
    detailNe:
      "रकमका आधारमा प्रो X 5G स्मार्टफोन (१८ थान · NPR 8,73,000) शीर्ष स्थानमा छ, र त्यसपछि स्टुडियो ANC हेडफोन (३२ थान) रहेको छ।",
    metrics: [
      { labelEn: "Top Volume SKU", labelNe: "बढी बिक्ने (थान)", value: "65W Charger (94)", warn: false },
      { labelEn: "Top Revenue SKU", labelNe: "बढी आम्दानी", value: "Pro X 5G (18)", warn: false },
      { labelEn: "Audio Units Sold", labelNe: "हेडफोन बिक्री", value: "32 units", warn: false },
    ],
  },
  supplier: {
    question: "Supplier लाई कति पैसा दिन बाँकी छ?",
    scopeEn: "Sample Supplier Payables",
    scopeNe: "नमुना सप्लायर बक्यौता",
    headlineEn: "Total demo supplier payable balance is NPR 2,85,000 across 3 active distributors.",
    headlineNe: "३ सक्रिय वितरकहरूलाई दिन बाँकी कुल काल्पनिक सप्लायर बक्यौता रकम NPR 2,85,000 छ।",
    detailEn:
      "Himalayan Tech Distributors has NPR 1,65,000 due in 3 days (PUR-882), Lumbini Accessories Supply NPR 78,000 due in 11 days, and Everest Power NPR 42,000.",
    detailNe:
      "हिमालयन टेक डिस्ट्रिब्युटर्सलाई ३ दिनभित्र NPR 1,65,000 (PUR-882), लुम्बिनी एसेसरिजलाई ११ दिनमा NPR 78,000 र एभरेस्ट पावरलाई NPR 42,000 तिर्न बाँकी छ।",
    metrics: [
      { labelEn: "Total Payable (Demo)", labelNe: "कुल बक्यौता (Demo)", value: "NPR 2,85,000", warn: false },
      { labelEn: "Due in 3 Days", labelNe: "३ दिनमा तिर्नुपर्ने", value: "NPR 1,65,000", warn: true },
      { labelEn: "Active Suppliers", labelNe: "सक्रिय सप्लायर", value: "3", warn: false },
    ],
  },
};

/* ==========================================================================
   3. PURE LOGIC HELPERS (Exported for unit tests & used by DOM layer)
   ========================================================================== */

function resolveLoginUrl(customUrl) {
  const candidate = typeof customUrl === "string" && customUrl.trim() ? customUrl.trim() : ERP_LOGIN_URL;
  return candidate;
}

function getNextTheme(currentTheme) {
  return currentTheme === "dark" ? "light" : "dark";
}

function getNextLang(currentLang) {
  return currentLang === "ne" ? "en" : "ne";
}

function getTranslation(lang, key) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  if (Object.prototype.hasOwnProperty.call(dict, key)) {
    return dict[key];
  }
  return TRANSLATIONS.en[key] || "";
}

function validateContactForm(fields, lang = "en") {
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

function buildMailtoHref(fields) {
  const subject = encodeURIComponent(
    `BYAPARSUTRA Inquiry${fields.business ? ` - ${fields.business.trim()}` : ""}`
  );
  const bodyLines = [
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

function getAiDemoAnswer(questionKey, lang = "en") {
  const entry = AI_DEMO_QA[questionKey] || AI_DEMO_QA.products;
  const isNe = lang === "ne";
  return {
    question: entry.question,
    scope: isNe ? entry.scopeNe : entry.scopeEn,
    headline: isNe ? entry.headlineNe : entry.headlineEn,
    detail: isNe ? entry.detailNe : entry.detailEn,
    metrics: entry.metrics.map((m) => ({
      label: isNe ? m.labelNe : m.labelEn,
      value: m.value,
      warn: Boolean(m.warn),
    })),
  };
}

function matchesFilterCategory(itemCategory, activeFilter) {
  if (!activeFilter || activeFilter === "all") return true;
  return itemCategory === activeFilter;
}

function getHomepagePricingCopy(cycle, lang = "en") {
  const normalizedCycle = cycle === "yearly" ? "yearly" : "monthly";
  return {
    cycle: normalizedCycle,
    billingNote: getTranslation(
      lang,
      normalizedCycle === "yearly" ? "hp_bill_note_yearly" : "hp_bill_note_monthly"
    ),
    starterPrice: getTranslation(lang, "hp_price_free"),
    starterCycle: getTranslation(
      lang,
      normalizedCycle === "yearly" ? "hp_starter_cycle_yearly" : "hp_starter_cycle_monthly"
    ),
    businessPrice: getTranslation(lang, "hp_price_tbd"),
    businessCycle: getTranslation(
      lang,
      normalizedCycle === "yearly" ? "hp_biz_cycle_yearly" : "hp_biz_cycle_monthly"
    ),
    enterprisePrice: getTranslation(lang, "hp_price_custom"),
    enterpriseCycle: getTranslation(
      lang,
      normalizedCycle === "yearly" ? "hp_ent_cycle_yearly" : "hp_ent_cycle_monthly"
    ),
  };
}

/* ==========================================================================
   4. DOM INITIALIZATION & INTERACTIONS
   ========================================================================== */

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    let currentLang = "en";
    try {
      const savedLang = localStorage.getItem("byaparsutra_lang");
      if (savedLang === "ne" || savedLang === "en") {
        currentLang = savedLang;
      }
    } catch (e) {
      // Ignore storage restrictions
    }

    // 1. Wire Login & Get Started URLs
    const loginUrl = resolveLoginUrl();
    document.querySelectorAll("[data-login-link]").forEach((el) => {
      el.setAttribute("href", loginUrl);
    });

    // 2. Populate configurable contact placeholders & copyright year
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

    // 3. Language switching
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
      if (typeof renderActiveAiQuestion === "function") {
        renderActiveAiQuestion();
      }
      if (typeof renderHomepagePricing === "function") {
        renderHomepagePricing();
      }

      try {
        localStorage.setItem("byaparsutra_lang", currentLang);
      } catch (e) {
        // Ignore storage errors
      }
    }

    let activeAiQuestionKey = "products";
    function renderActiveAiQuestion() {
      const qEl = document.getElementById("ai-active-question");
      const scopeEl = document.getElementById("ai-answer-scope");
      const headEl = document.getElementById("ai-answer-headline");
      const detailEl = document.getElementById("ai-answer-detail");
      const metricsEl = document.getElementById("ai-answer-metrics");
      if (!qEl || !scopeEl || !headEl || !detailEl || !metricsEl) return;

      const data = getAiDemoAnswer(activeAiQuestionKey, currentLang);
      qEl.textContent = data.question;
      scopeEl.textContent = data.scope;
      headEl.textContent = data.headline;
      detailEl.textContent = data.detail;

      metricsEl.innerHTML = "";
      data.metrics.forEach((m) => {
        const cell = document.createElement("div");
        cell.className = "ai-metric-cell";
        const lbl = document.createElement("span");
        lbl.textContent = m.label;
        const val = document.createElement("strong");
        val.className = `tabular-nums${m.warn ? " low-stock-text" : ""}`;
        val.textContent = m.value;
        cell.appendChild(lbl);
        cell.appendChild(val);
        metricsEl.appendChild(cell);
      });
    }

    let activeHpBillingCycle = "monthly";
    const hpBillingBtns = Array.from(document.querySelectorAll("[data-hp-billing]"));

    function renderHomepagePricing() {
      const copy = getHomepagePricingCopy(activeHpBillingCycle, currentLang);
      const noteEl = document.getElementById("hp-billing-note");
      const starterPriceEl = document.getElementById("hp-price-starter");
      const starterCycleEl = document.getElementById("hp-cycle-starter");
      const bizPriceEl = document.getElementById("hp-price-business");
      const bizCycleEl = document.getElementById("hp-cycle-business");
      const entPriceEl = document.getElementById("hp-price-enterprise");
      const entCycleEl = document.getElementById("hp-cycle-enterprise");

      if (noteEl) noteEl.textContent = copy.billingNote;
      if (starterPriceEl) starterPriceEl.textContent = copy.starterPrice;
      if (starterCycleEl) starterCycleEl.textContent = copy.starterCycle;
      if (bizPriceEl) bizPriceEl.textContent = copy.businessPrice;
      if (bizCycleEl) bizCycleEl.textContent = copy.businessCycle;
      if (entPriceEl) entPriceEl.textContent = copy.enterprisePrice;
      if (entCycleEl) entCycleEl.textContent = copy.enterpriseCycle;

      hpBillingBtns.forEach((btn) => {
        const isMatch = btn.getAttribute("data-hp-billing") === copy.cycle;
        btn.classList.toggle("is-active", isMatch);
        btn.setAttribute("aria-checked", String(isMatch));
      });
    }

    applyLanguage(currentLang);

    function handleLanguageToggle() {
      applyLanguage(getNextLang(currentLang));
    }

    if (langToggleBtn) {
      langToggleBtn.addEventListener("click", handleLanguageToggle);
    }
    if (mobileLangBtn) {
      mobileLangBtn.addEventListener("click", () => {
        handleLanguageToggle();
        closeMobileMenu();
      });
    }

    // 4. Light / Dark theme toggle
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

    // 5. Mobile navigation drawer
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

    // 6. Interactive Product Preview Tabs
    const previewTabs = Array.from(document.querySelectorAll("[data-preview-tab]"));
    const previewPanels = Array.from(document.querySelectorAll(".preview-panel"));
    const previewSidebarItems = Array.from(document.querySelectorAll("[data-preview-nav]"));

    function activatePreviewTab(tabKey) {
      previewTabs.forEach((tab) => {
        const active = tab.getAttribute("data-preview-tab") === tabKey;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
        tab.setAttribute("tabindex", active ? "0" : "-1");
      });

      previewPanels.forEach((panel) => {
        const active = panel.id === `panel-${tabKey}`;
        panel.classList.toggle("is-active", active);
        panel.hidden = !active;
      });

      previewSidebarItems.forEach((item) => {
        const active = item.getAttribute("data-preview-nav") === tabKey;
        item.classList.toggle("is-active", active);
      });
    }

    previewTabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        const key = tab.getAttribute("data-preview-tab");
        if (key) activatePreviewTab(key);
      });

      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const dir = e.key === "ArrowRight" ? 1 : -1;
          const nextIndex = (index + dir + previewTabs.length) % previewTabs.length;
          const nextTab = previewTabs[nextIndex];
          const key = nextTab.getAttribute("data-preview-tab");
          if (key) {
            activatePreviewTab(key);
            nextTab.focus();
          }
        }
      });
    });

    // 7. Scroll Reveal Animations (progressive enhancement)
    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

    // 8. Back-to-top button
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

    // 9. Contact form validation & direct delivery to locked Owner Inbox
    const contactForm = document.getElementById("contact-form");
    const feedbackBox = document.getElementById("form-feedback");
    const contactSubmitBtn = document.getElementById("contact-submit-btn");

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

    if (contactForm) {
      contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const formData = {
          name: document.getElementById("contact-name")?.value || "",
          business: document.getElementById("contact-business")?.value || "",
          email: document.getElementById("contact-email")?.value || "",
          phone: document.getElementById("contact-phone")?.value || "",
          message: document.getElementById("contact-message")?.value || "",
        };

        const result = validateContactForm(formData, currentLang);

        setFieldError("contact-name", "error-name", result.errors.name || "");
        setFieldError("contact-email", "error-email", result.errors.email || "");
        setFieldError("contact-phone", "error-phone", result.errors.phone || "");
        setFieldError("contact-message", "error-message", result.errors.message || "");

        if (!result.valid) {
          if (feedbackBox) feedbackBox.hidden = true;
          return;
        }

        if (contactSubmitBtn) {
          contactSubmitBtn.disabled = true;
          contactSubmitBtn.textContent = getTranslation(currentLang, "form_sending");
        }

        let delivered = false;
        try {
          if (window.ByaparsutraInbox && typeof window.ByaparsutraInbox.submitPublicInquiry === "function") {
            await window.ByaparsutraInbox.submitPublicInquiry({
              source: "contact",
              ...formData,
            });
            delivered = true;
          }
        } catch (err) {
          console.error("Contact form delivery error:", err);
        } finally {
          if (contactSubmitBtn) {
            contactSubmitBtn.disabled = false;
            contactSubmitBtn.textContent = getTranslation(currentLang, "form_submit");
          }
        }

        if (feedbackBox) {
          feedbackBox.innerHTML = "";
          const p = document.createElement("p");
          if (delivered) {
            p.textContent = getTranslation(currentLang, "form_sent_prefix");
            feedbackBox.appendChild(p);
            contactForm.reset();
            setFieldError("contact-name", "error-name", "");
            setFieldError("contact-email", "error-email", "");
            setFieldError("contact-phone", "error-phone", "");
            setFieldError("contact-message", "error-message", "");
          } else {
            p.textContent = getTranslation(currentLang, "form_send_error_prefix");
            const actionWrap = document.createElement("div");
            actionWrap.style.marginTop = "10px";
            const mailtoLink = document.createElement("a");
            mailtoLink.className = "text-link";
            mailtoLink.href = buildMailtoHref(formData);
            mailtoLink.textContent = `${getTranslation(currentLang, "form_mailto_cta")} (${CONTACT_CONFIG.email})`;
            actionWrap.appendChild(mailtoLink);
            feedbackBox.appendChild(p);
            feedbackBox.appendChild(actionWrap);
          }
          feedbackBox.hidden = false;
        }
      });
    }

    // 10. AI Business Assistant Demo Question Buttons
    const aiQuestionBtns = Array.from(document.querySelectorAll("[data-ai-q]"));
    aiQuestionBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-ai-q");
        if (!key) return;
        activeAiQuestionKey = key;
        aiQuestionBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderActiveAiQuestion();
      });
    });

    // 11. Product Intelligence Stock Filters
    const productFilterBtns = Array.from(document.querySelectorAll("[data-product-filter]"));
    const productCards = Array.from(document.querySelectorAll("#product-intelligence-grid [data-stock-state]"));
    productFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-product-filter") || "all";
        productFilterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        productCards.forEach((card) => {
          const state = card.getAttribute("data-stock-state") || "";
          card.hidden = !matchesFilterCategory(state, filter);
        });
      });
    });

    // 12. Credit & Finance AI Tabs
    const financeTabs = Array.from(document.querySelectorAll("[data-finance-tab]"));
    const financePanels = Array.from(document.querySelectorAll(".cf-panel"));
    function activateFinanceTab(key) {
      financeTabs.forEach((t) => {
        const active = t.getAttribute("data-finance-tab") === key;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
        t.setAttribute("tabindex", active ? "0" : "-1");
      });
      financePanels.forEach((panel) => {
        const active = panel.id === `cf-panel-${key}`;
        panel.classList.toggle("is-active", active);
        panel.hidden = !active;
      });
    }
    financeTabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        const key = tab.getAttribute("data-finance-tab");
        if (key) activateFinanceTab(key);
      });
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const dir = e.key === "ArrowRight" ? 1 : -1;
          const next = financeTabs[(index + dir + financeTabs.length) % financeTabs.length];
          const key = next.getAttribute("data-finance-tab");
          if (key) {
            activateFinanceTab(key);
            next.focus();
          }
        }
      });
    });

    // 13. Nepal Business News Category Filters
    const newsFilterBtns = Array.from(document.querySelectorAll("[data-news-filter]"));
    const newsCards = Array.from(document.querySelectorAll("#business-news-grid [data-news-cat]"));
    newsFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-news-filter") || "all";
        newsFilterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        newsCards.forEach((card) => {
          const cat = card.getAttribute("data-news-cat") || "";
          card.hidden = !matchesFilterCategory(cat, filter);
        });
      });
    });
    // 14. Homepage Pricing Billing Toggle, Plan Selection & FAQ Accordion
    hpBillingBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cycle = btn.getAttribute("data-hp-billing");
        activeHpBillingCycle = cycle === "yearly" ? "yearly" : "monthly";
        renderHomepagePricing();
      });
    });

    document.querySelectorAll("[data-hp-select-plan]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const planKey = btn.getAttribute("data-hp-select-plan") || "business";
        const planLabel =
          planKey === "enterprise"
            ? getTranslation(currentLang, "hp_plan_ent_name")
            : getTranslation(currentLang, "hp_plan_biz_name");
        const cycleLabel =
          activeHpBillingCycle === "yearly"
            ? getTranslation(currentLang, "hp_bill_yearly")
            : getTranslation(currentLang, "hp_bill_monthly");
        const msgInput = document.getElementById("contact-message");
        const contactSection = document.getElementById("contact");
        const nameInput = document.getElementById("contact-name");

        if (msgInput) {
          msgInput.value =
            currentLang === "ne"
              ? `म ${planLabel} (${cycleLabel}) योजना बारे जानकारी र डेमो चाहन्छु।`
              : `Interested in the ${planLabel} plan (${cycleLabel} billing preference). Please share onboarding details.`;
        }
        if (contactSection && typeof contactSection.scrollIntoView === "function") {
          contactSection.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
        }
        if (nameInput && typeof nameInput.focus === "function") {
          setTimeout(() => nameInput.focus({ preventScroll: true }), 320);
        }
      });
    });

    document.querySelectorAll("#hp-pricing-faq .hp-faq-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const expanded = trigger.getAttribute("aria-expanded") === "true";
        const targetId = trigger.getAttribute("aria-controls");
        const panel = targetId ? document.getElementById(targetId) : null;
        trigger.setAttribute("aria-expanded", String(!expanded));
        if (panel) {
          panel.hidden = expanded;
        }
      });
    });
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    ERP_LOGIN_URL,
    CONTACT_CONFIG,
    TRANSLATIONS,
    AI_DEMO_QA,
    resolveLoginUrl,
    getNextTheme,
    getNextLang,
    getTranslation,
    validateContactForm,
    buildMailtoHref,
    getAiDemoAnswer,
    matchesFilterCategory,
    getHomepagePricingCopy,
  };
}
