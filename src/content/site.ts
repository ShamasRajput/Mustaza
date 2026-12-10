/**
 * Single source of truth for Mustaza business content.
 * Every fact here is taken from the existing Flutter website
 * (lib/models/services_data.dart and lib/pages/*). Do not add
 * testimonials, client names, statistics or certifications that the
 * business has not supplied.
 */

export const site = {
  name: "Mustaza",
  legalName: "Mustaza Solutions",
  url: "https://www.mustaza.com",
  tagline: "Software that runs your business and keeps it tax-ready.",
  description:
    "FBR digital invoicing, SRB integration, ERPNext, billing and HR software for growing businesses. Set up, connected and supported by engineers in Karachi and London.",
  email: "info@mustaza.com",
  /** Shown beside the "Talk to us" form; enquiries are also emailed here */
  enquiryEmail: "mustaza796@gmail.com",
  phoneDisplay: "0325-6068305",
  phoneE164: "+923256068305",
  whatsappNumber: "923256068305",
  whatsappDefaultMessage:
    "Hi Mustaza, I would like to enquire about your services.",
  responseTime: "within one working day",
  social: {
    linkedin: "https://www.linkedin.com/company/mustaza/",
    instagram: "https://www.instagram.com/mustazasolutions/",
    facebook: "https://www.facebook.com/profile.php?id=61568464210692",
  },
} as const;

export type Office = {
  city: string;
  country: string;
  address: string;
  phone?: string;
  note: string;
};

export const offices: Office[] = [
  {
    city: "Karachi",
    country: "Pakistan",
    address: "28, BMCHS Block 3, Karachi",
    phone: "0325-6068305",
    note: "FBR and SRB integration, on-site setup and training in Urdu and English.",
  },
  {
    city: "London",
    country: "United Kingdom",
    address: "13, Greenwoods Road, London",
    note: "ERPNext, billing and custom software for UK and overseas clients, with remote setup.",
  },
];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type Feature = { title: string; desc: string };
export type Step = { title: string; desc: string };
export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  /** Short label used in navigation, form select and lists */
  name: string;
  title: string;
  h1: string;
  /** Shorter <title> when the H1 is too long for search results */
  metaTitle?: string;
  /** Search-result description when it should differ from the summary */
  metaDescription?: string;
  badge: string;
  summary: string;
  overview: string;
  features: Feature[];
  process: Step[];
  faq: Faq[];
  featured?: boolean;
  /** Where the service lives if it has a dedicated page */
  href: string;
};

export const services: Service[] = [
  {
    slug: "erp-solutions",
    name: "ERPNext",
    title: "ERPNext setup and customisation",
    h1: "ERPNext Setup and Custom ERP Solutions",
    badge: "Core specialty",
    featured: true,
    href: "/services/erp-solutions",
    summary:
      "Complete ERPNext deployment, custom workflows, multi-company setups and branch synchronisation, tuned for how businesses in Pakistan actually operate.",
    overview:
      "Move from spreadsheets and scattered ledgers to one system for purchasing, stock, billing and accounting. Mustaza sets up ERPNext for growing businesses, with no per-user licence fees, FBR and SRB connection, and training in Urdu and English. Try ERPNext free for 30 days.",
    features: [
      { title: "Complete ERPNext deployment", desc: "Cloud or on-premises servers with automated daily backups and SSL security." },
      { title: "Chart of accounts and ledgers", desc: "Customised to Pakistani accounting practice, sales tax filing structures and withholding tax regimes." },
      { title: "Inventory and multi-warehouse tracking", desc: "Batch numbers, expiry tracking, serialised items and automated reorder alerts." },
      { title: "FBR and SRB connectors", desc: "Native integration that pushes validated sales invoices straight from ERPNext to the revenue portals." },
    ],
    process: [
      { title: "Business analysis", desc: "We map your existing paper trails, inventory movements and departmental approvals." },
      { title: "Data migration", desc: "We clean and import item masters, customer balances, supplier ledgers and opening stock." },
      { title: "Custom workflows and tax setup", desc: "We configure print formats, withholding rules, FBR integration and role permissions." },
      { title: "Go-live and dedicated support", desc: "Direct WhatsApp and on-call developer support to keep operations moving." },
    ],
    faq: [
      { q: "Why choose ERPNext over proprietary foreign ERPs?", a: "ERPNext is an enterprise-grade, open-source ERP with no recurring per-user licence fees. It is easy to customise, supports multiple currencies, and can be hosted on your own infrastructure in Pakistan or in the cloud." },
      { q: "Does the ERP connect to FBR digital invoicing?", a: "Yes. Mustaza builds native Frappe hooks that validate, submit and sign invoices with FBR as soon as an invoice is submitted." },
    ],
  },
  {
    slug: "accounting-billing",
    name: "Easy Invoicing",
    title: "Accounting and billing software (Easy Invoicing)",
    h1: "Easy Invoicing: Accounting and Billing Software for Growing Businesses",
    metaTitle: "Easy Invoicing: Billing and Accounting Software",
    metaDescription:
      "Counter and wholesale billing, customer and supplier ledgers, WhatsApp invoices and statements, Excel upload and FBR sale types. Free 30-day trial.",
    badge: "Day-to-day operations",
    href: "/services/accounting-billing",
    summary:
      "Fast counter billing, customer ledgers, recovery reminders and sales tax invoicing built for local commerce.",
    overview:
      "Easy Invoicing gives retailers, distributors and service firms fast counter billing, customer ledgers and WhatsApp invoices, with FBR and SRB reporting built in. Try it free for 30 days.",
    features: [
      { title: "Everything on one page", desc: "Add a new customer or item right from the invoice screen. No switching between screens." },
      { title: "Point-of-sale and wholesale billing", desc: "Barcode scanning, quick search, item packing units and instant invoice printing on thermal, A4 or A5." },
      { title: "Customer and supplier ledgers", desc: "Running balances, ageing reports, debit and credit notes, and payment receipts with bank reconciliation." },
      { title: "Invoices and statements on WhatsApp", desc: "Send customer statements and invoice links to WhatsApp in one click." },
    ],
    process: [
      { title: "Workflow review", desc: "We understand your checkout speed, hardware and invoice layout requirements." },
      { title: "Installation", desc: "We deploy locally or in the cloud and configure thermal printers and scanners." },
      { title: "Staff rehearsal", desc: "We train cashiers and billing clerks for fast, error-free operation." },
    ],
    faq: [
      { q: "Does it work with standard barcode scanners and thermal printers?", a: "Yes. The software supports standard ESC/POS 80mm and 58mm thermal receipt printers, barcode guns and standard laser printers." },
    ],
  },
  {
    slug: "hr-software",
    name: "HR & payroll",
    title: "HR and payroll software",
    h1: "HR and Payroll Software for Growing Companies",
    badge: "Workforce management",
    href: "/services/hr-software",
    summary:
      "Biometric attendance sync, salary structures, Pakistani tax slab calculations, EOBI and SESSI reporting, and instant pay slips.",
    overview:
      "Stop calculating attendance, overtime and salary tax by hand. Our software syncs biometric devices, applies current salary tax slabs and produces EOBI and SESSI reports and pay slips.",
    features: [
      { title: "Biometric attendance integration", desc: "Direct sync with ZKTeco and standard fingerprint or face devices over your local network or the cloud." },
      { title: "Pakistan salaried income tax slabs", desc: "Monthly withholding tax computed automatically under the current federal budget brackets." },
      { title: "Digital pay slips and bank transfer sheets", desc: "Automated PDF salary slips and formatted bulk bank transfer sheets." },
    ],
    process: [
      { title: "Policy mapping", desc: "We configure shift hours, grace periods, overtime formulas and deductions." },
      { title: "Device connectivity", desc: "We link your biometric machines to our cloud or local sync agent." },
    ],
    faq: [
      { q: "Can it handle multiple shifts and overtime rules?", a: "Yes. You can configure multiple shifts, rotational rosters, weekend overtime multipliers and late-sitting allowances." },
    ],
  },
  {
    slug: "srb-integration",
    name: "SRB integration",
    title: "SRB invoicing integration",
    h1: "SRB Invoicing Integration for Karachi and Sindh Businesses",
    metaTitle: "SRB Invoicing Integration for Sindh Businesses",
    badge: "Provincial compliance",
    href: "/services/srb-integration",
    summary:
      "POS and e-invoicing for Karachi restaurants, hotels and service firms in Sindh, with the SRB verification code on every receipt.",
    overview:
      "The Sindh Revenue Board (SRB) collects sales tax on services in Sindh. If you run a restaurant, hotel, IT firm or another notified service business in Karachi, your invoices may need to be reported to SRB.",
    features: [
      { title: "SRB POS and electronic invoicing", desc: "Service sales invoices transmitted to SRB, with the verification code printed on every invoice." },
      { title: "Sindh tariff code mapping", desc: "Accurate tariff codes configured under the Sindh Sales Tax on Services Act." },
      { title: "Help from our Karachi team", desc: "Our team is based in Karachi and available by phone, WhatsApp and on site." },
    ],
    process: [
      { title: "Review", desc: "We check your SNTN, branch POS registrations and service category." },
      { title: "Connect", desc: "We connect your billing system to SRB." },
    ],
    faq: [
      { q: "Who needs SRB integration in Sindh?", a: "Restaurants, banquet halls, hotels, IT service companies and other notified service providers in Sindh." },
    ],
  },
  {
    slug: "dubai-e-invoicing",
    name: "UAE e-invoicing",
    title: "Dubai and UAE e-invoicing (FTA)",
    h1: "Dubai and UAE E-Invoicing Software and FTA Integration",
    badge: "UAE & GCC compliance",
    href: "/dubai-e-invoicing",
    summary:
      "Peppol-based e-invoicing for UAE businesses: 5% VAT calculated automatically, ERPNext and POS connectivity, and exchange through accredited service providers.",
    overview:
      "The UAE Ministry of Finance and Federal Tax Authority (FTA) are rolling out the UAE E-Invoicing System using the Peppol-based DCTCE framework. Mustaza connects your ERPNext, POS and custom billing software to generate compliant XML/UBL e-invoices, validate 5% VAT and exchange electronic invoices. Try ERPNext with UAE e-invoicing free for 30 days.",
    features: [
      { title: "Peppol PINT UAE XML generation", desc: "Every sales invoice converted to compliant UBL 2.1 following the UAE PINT data standard." },
      { title: "Automated 5% VAT", desc: "Tax computation, reverse charge, standard and zero-rated classifications, and export handling." },
      { title: "Accredited Service Provider integration", desc: "API connectivity with UAE accredited service providers to transmit e-invoices to the FTA network." },
      { title: "Arabic and English invoices", desc: "Bilingual tax invoice printouts and PDFs with UUIDs and verification QR codes." },
    ],
    process: [
      { title: "Tax and system review", desc: "We check your UAE TRN, chart of accounts, invoice formats and existing billing software." },
      { title: "Software and API setup", desc: "We configure Peppol PINT schemas, tax codes and accredited service provider endpoints." },
      { title: "Sandbox testing", desc: "We run end-to-end test transactions to validate XML structure, VAT totals and buyer exchange." },
      { title: "Go-live and support", desc: "We move you to live e-invoicing with audit logging, bilingual printouts and ongoing support." },
    ],
    faq: [
      { q: "What is the UAE E-Invoicing System?", a: "A nationwide mandate from the Ministry of Finance and the Federal Tax Authority. It uses the Peppol DCTCE model: invoices are exchanged electronically between trading partners through Accredited Service Providers while data is reported to the FTA." },
      { q: "Do free zone companies in Dubai need to comply?", a: "Yes. All VAT-registered businesses in the UAE, including mainland entities and free zone companies such as DMCC, JAFZA, DAFZA and DIFC, fall under the mandate according to the FTA and MoF rollout schedule." },
    ],
  },
  {
    slug: "custom-app-development",
    name: "Custom software",
    title: "Custom app development",
    h1: "Custom Web and Mobile App Development",
    badge: "Tailored engineering",
    href: "/services/custom-app-development",
    summary:
      "Web and mobile apps, distributor portals and APIs built on Python and Django by our teams in Karachi and London.",
    overview:
      "When off-the-shelf software does not fit your workflow, we build web and mobile apps around it: wholesale ordering portals, field sales apps and integrations with your accounting or ERP system.",
    features: [
      { title: "B2B wholesale and ordering portals", desc: "Let retailers and field distributors place orders, view credit balances and download invoices." },
      { title: "Maintainable architecture", desc: "Built on proven stacks such as Django, Python and PostgreSQL for long-term maintainability." },
    ],
    process: [
      { title: "Requirements discovery", desc: "Detailed scoping of user roles, operational workflows and technical constraints." },
    ],
    faq: [
      { q: "Do you provide source code on completion?", a: "Yes. Custom development projects include full source code ownership, repository access and architectural documentation." },
    ],
  },
];

export const serviceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug);

/** Options for the "service of interest" field. Order = relevance. */
export const enquiryServiceOptions = [
  "FBR digital invoicing",
  "SRB integration",
  "ERPNext",
  "Easy Invoicing (billing / POS)",
  "HR & payroll",
  "UAE e-invoicing",
  "Custom software",
  "Not sure yet",
] as const;

/* ------------------------------------------------------------------ */
/* FBR compliance content                                              */
/* ------------------------------------------------------------------ */

export const fbrSources =
  "FBR notifications SRO 709(I)/2025, SRO 1413(I)/2025 and SRO 1852(I)/2025; Sales Tax Rules 2006, Rule 150Q.";
export const fbrLastUpdated = "23 November 2026";
/** Same date in ISO form, for the sitemap */
export const fbrLastUpdatedISO = "2026-11-23";

export const fbrRequirements: Feature[] = [
  { title: "Real-time IRN", desc: "Every invoice sent electronically to FBR receives a unique Invoice Reference Number at the time of sale." },
  { title: "Scannable QR code", desc: "The invoice prints with a 2D QR code so buyers and tax auditors can verify that it is genuine." },
  { title: "Offline queue", desc: "If the internet drops, your software must queue sales locally and sync them as soon as you reconnect." },
];

export const fbrPaths: Feature[] = [
  { title: "ERPNext with FBR built in", desc: "A complete ERP for manufacturers and distributors: accounting, inventory, purchasing and FBR compliance in one system." },
  { title: "Easy Invoicing at the counter", desc: "Fast counter billing and customer ledgers for retail counters, wholesalers and single or multi-branch shops." },
  { title: "Connect your existing software", desc: "Keep your current PHP, .NET or Python accounting software. We connect it to FBR without changing how you work." },
];

/** The four-step integration pipeline from the homepage */
export const integrationSteps: Step[] = [
  { title: "Review", desc: "We review your sales tax registration, POS counters and invoice format." },
  { title: "Connect", desc: "We configure your billing system or ERPNext with your PRAL or SRB credentials." },
  { title: "Test", desc: "We run parallel billing to verify IRN generation and QR code printing." },
  { title: "Go live", desc: "We switch to live reporting and stay on hand for operational support." },
];

export const fbrFaqs: Faq[] = [
  { q: "What is FBR digital invoicing?", a: "Sales tax invoices are sent to FBR electronically in real time. Each invoice receives an IRN and prints with a QR code that buyers can scan to verify it, replacing delayed manual reporting." },
  { q: "Who must use FBR digital invoicing in Pakistan?", a: "All sales-tax-registered persons. FBR extended the rule beyond FMCG through SRO 709(I)/2025 and set phased deadlines that ended on 31 December 2025. Confirm your exact position with FBR notifications or your tax adviser." },
  { q: "How do I get an IRN and QR code on my invoice?", a: "Your billing software must submit each invoice to FBR and receive the IRN in response; the QR code is then printed on the invoice. Mustaza connects Easy Invoicing or ERPNext so this happens automatically at the time of sale." },
  { q: "Is there free FBR digital invoicing software?", a: "Mustaza offers a free 30-day trial of Easy Invoicing or ERPNext with the FBR connection included. After the trial you receive a clear written price. Compare free tools carefully: support, offline handling and ERP integration are often excluded." },
  { q: "What is the difference between FBR POS integration and digital invoicing?", a: "Digital invoicing is the overall requirement to report invoices to FBR. POS integration is one way to meet it, by connecting your retail counter so every sale is reported and printed with an IRN and QR code." },
  { q: "How long does it take to integrate with FBR?", a: "With Mustaza, most businesses are set up the same day, as long as your FBR credentials are ready. Larger ERPNext setups with custom workflows take longer, and we tell you the timeline before we start." },
  { q: "Do I need a licensed integrator?", a: "FBR requires integration either directly through PRAL or through an FBR-licensed integrator. During your free review we explain the route that suits your business and handle the technical setup." },
  { q: "What are the penalties for not issuing FBR digital invoices?", a: "Businesses that miss the integration deadline can face penal action under Section 33 of the Sales Tax Act, 1990. Check current FBR notifications or ask your tax adviser, and integrate as soon as possible." },
];

/* ------------------------------------------------------------------ */
/* Why Mustaza / principles                                            */
/* ------------------------------------------------------------------ */

export const reasons: Feature[] = [
  { title: "Built for tax reality", desc: "Direct connection to FBR, SRB and the UAE FTA. We handle tax slabs, withholding and offline sync." },
  { title: "Set up for you", desc: "We migrate your data, configure your chart of accounts and train your staff in English and Urdu." },
  { title: "Support that answers", desc: "Direct WhatsApp and phone access to our lead engineers. No ticketing runaround." },
  { title: "Grows with you", desc: "Scale from a single counter to multi-branch warehouses with no per-user licence penalties." },
];

export const principles: Feature[] = [
  { title: "No black boxes", desc: "We use open technologies such as Python, Django and ERPNext, so you own your data and avoid lock-in." },
  { title: "Compliance first", desc: "Tax calculation, QR codes and audit logs are part of every transaction." },
  { title: "Accountable and reachable", desc: "Reach us by phone, WhatsApp or in person for support, training and urgent fixes." },
  { title: "Client confidentiality", desc: "We keep client financial and tax data strictly confidential, so we do not publish client logos without consent. In your first consultation we can show you a live demo and sandbox workflow." },
];

export const stack = ["ERPNext", "Frappe", "Python", "Django", "PostgreSQL"];

/** Facts that can be stated without fabrication, with their source. */
export const facts = [
  { label: "Free trial", value: "30 days", detail: "Easy Invoicing or ERPNext, FBR connection included" },
  { label: "FBR setup", value: "Same day", detail: "For most businesses, once FBR credentials are ready" },
  { label: "Reply time", value: "1 working day", detail: "Or straight away on WhatsApp" },
  { label: "Training", value: "Urdu & English", detail: "On site in Karachi, remote anywhere" },
];

/** General FAQ used on the landing pages (subset + general questions) */
export const landingFaqs: Faq[] = [
  fbrFaqs[1],
  fbrFaqs[5],
  fbrFaqs[3],
  { q: "We are based outside Pakistan. Can you still help?", a: "Yes. We serve clients worldwide from Karachi and London, with remote setup, training and support. If your company operates in Pakistan, we handle FBR and SRB compliance for you, wherever you are based." },
  { q: "Can you connect the billing software we already use?", a: "Usually, yes. We can connect existing PHP, .NET or Python accounting software to FBR without changing your workflow, or move you to Easy Invoicing or ERPNext if that suits you better." },
  { q: "Do we report to FBR, SRB, or both?", a: "Goods are generally reported to FBR; services in Sindh to SRB. Some businesses report to both. We review your NTN or SNTN and tell you which applies, but please confirm your liability with official notifications or your tax adviser." },
];

/* ------------------------------------------------------------------ */
/* Topic pages (FBR family + UAE)                                      */
/* ------------------------------------------------------------------ */

export type TopicPage = {
  path: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  updated?: string;
  sources?: string;
  highlightsTitle: string;
  highlights: Feature[];
  secondary?: { title: string; lead?: string; items: Feature[] };
  process?: Step[];
  faq: Faq[];
  cta: { title: string; text: string };
  enquiryService: (typeof enquiryServiceOptions)[number];
  notice?: string;
};

export const topicPages: Record<string, TopicPage> = {
  "fbr-digital-invoicing": {
    path: "/fbr-digital-invoicing",
    metaTitle: "FBR Digital Invoicing: Requirements, Setup and Software",
    metaDescription:
      "What FBR digital invoicing requires, who must comply, and how Mustaza connects Easy Invoicing or ERPNext to FBR with IRN and QR codes. Free 30-day trial.",
    eyebrow: "Pakistan sales tax compliance",
    h1: "FBR Digital Invoicing: Requirements, Setup and Software for Pakistani Businesses",
    lead:
      "FBR digital invoicing means your sales tax invoices are sent to the Federal Board of Revenue in real time, and each invoice returns an IRN (Invoice Reference Number) and a QR code. Mustaza connects Easy Invoicing or ERPNext to FBR, so you stay compliant without slowing down your counter, including for companies owned or managed overseas.",
    updated: fbrLastUpdated,
    sources: fbrSources,
    highlightsTitle: "What FBR digital invoicing requires from you",
    highlights: fbrRequirements,
    secondary: {
      title: "Three ways to connect to FBR with Mustaza",
      lead: "Pick the route that matches how your business runs today.",
      items: fbrPaths,
    },
    process: integrationSteps,
    faq: fbrFaqs,
    cta: {
      title: "Connect your sales to FBR before the next deadline catches you",
      text: "Start with a free 30-day trial of Easy Invoicing or ERPNext, FBR integration included. We review your credentials and get you running.",
    },
    enquiryService: "FBR digital invoicing",
  },
  "fbr-pos-integration": {
    path: "/fbr-pos-integration",
    metaTitle: "FBR POS Integration for Retail and Restaurants",
    metaDescription:
      "Connect your POS counter to FBR. Every receipt reported with an IRN and QR code, thermal printer support and an offline queue. Free 30-day trial.",
    eyebrow: "Retail & hospitality POS",
    h1: "FBR POS Integration for Retailers, Restaurants and Counters",
    lead:
      "If you sell at a counter, every receipt must be reported to FBR and printed with an IRN and QR code. Mustaza connects Easy Invoicing POS billing to FBR, so billing stays fast and compliant.",
    highlightsTitle: "Built for counter speed",
    highlights: [
      { title: "Thermal printer compatibility", desc: "Works with ESC/POS 58mm and 80mm thermal receipt printers." },
      { title: "Offline queue protection", desc: "Keep selling when the shop internet drops. Invoices queue and sync on reconnect." },
      { title: "Cash drawer and shift auditing", desc: "Track cash float, shift handovers and manager discounts with end-of-day reconciliation." },
    ],
    process: integrationSteps,
    faq: [fbrFaqs[4], fbrFaqs[2], fbrFaqs[5]],
    cta: {
      title: "Connect your POS counter to FBR",
      text: "Start with a 30-day free trial. We configure your thermal printer and barcodes for you.",
    },
    enquiryService: "FBR digital invoicing",
  },
  "fbr-invoice-api": {
    path: "/fbr-invoice-api",
    metaTitle: "FBR Invoice API for ERPNext and Easy Invoicing",
    metaDescription:
      "Mustaza connects ERPNext, Easy Invoicing or your existing software to the FBR invoice API: invoices validated, submitted and returned with an IRN and QR code.",
    eyebrow: "Developer & enterprise API",
    h1: "FBR Invoice API Integration for ERPNext and Easy Invoicing",
    lead:
      "Mustaza handles the technical side of FBR integration for you. We connect ERPNext and Easy Invoicing to the FBR invoice API, so invoices are validated, submitted and returned with an IRN and QR code, with no coding on your side.",
    highlightsTitle: "What the integration covers",
    highlights: [
      { title: "Validation before submission", desc: "Invoice data is checked before it reaches FBR, so rejections are caught early." },
      { title: "IRN and QR returned to your invoice", desc: "The response from FBR is written back to the invoice and printed automatically." },
      { title: "Works with your existing system", desc: "Custom PHP, .NET or Python software can be connected without changing your workflow." },
    ],
    secondary: { title: "Three ways to connect", items: fbrPaths },
    process: integrationSteps,
    faq: [fbrFaqs[6], fbrFaqs[2], fbrFaqs[5]],
    cta: {
      title: "Request API documentation and sandbox access",
      text: "Talk to our developers about connecting your software to FBR.",
    },
    enquiryService: "FBR digital invoicing",
  },
  "fbr-srb": {
    path: "/fbr-srb",
    metaTitle: "FBR vs SRB Invoicing: Which Applies to You?",
    metaDescription:
      "Goods fall under FBR; services in Sindh fall under SRB. Some businesses report to both. Find out which applies and how Mustaza connects you.",
    eyebrow: "Jurisdiction & tax guide",
    h1: "FBR vs SRB Digital Invoicing: Which Applies to Your Business?",
    lead:
      "In Pakistan, the tax authority you report to depends on what you sell and where. Goods fall under the Federal Board of Revenue (FBR). Services fall under the provincial authority, such as the Sindh Revenue Board (SRB). Some businesses report to both.",
    updated: fbrLastUpdated,
    highlightsTitle: "FBR and SRB at a glance",
    highlights: [
      { title: "Federal Board of Revenue (FBR): goods, nationwide", desc: "Manufacturers, distributors, importers and retailers selling physical goods in every province. Uses IRN and 2D QR codes via PRAL." },
      { title: "Sindh Revenue Board (SRB): services in Sindh", desc: "Restaurants, hotels, IT firms, contractors and notified service providers within Sindh. Issues SRB invoice verification codes." },
      { title: "Mixed businesses: both", desc: "If you sell goods and services, we set up dual FBR and SRB reporting from one billing system." },
    ],
    secondary: {
      title: "Tax authorities across Pakistan",
      lead: "Status as published on 23 November 2026.",
      items: [
        { title: "Live", desc: "FBR (Federal Board of Revenue), SRB (Sindh Revenue Board), PRA (Punjab Revenue Authority), ICT (Islamabad Capital Territory)." },
        { title: "Planned", desc: "KPRA and BRA." },
      ],
    },
    faq: [landingFaqs[5], fbrFaqs[1], services[3].faq[0]],
    cta: {
      title: "Not sure whether FBR or SRB applies?",
      text: "Send us your NTN or SNTN details and we will map out exactly what you need to connect.",
    },
    enquiryService: "SRB integration",
    notice:
      "FBR and SRB rules and deadlines change through official SROs and circulars. Mustaza provides software and integration services. Please check official notifications or ask your tax adviser for your exact liability date.",
  },
  "dubai-e-invoicing": {
    path: "/dubai-e-invoicing",
    metaTitle: "Dubai & UAE E-Invoicing Software and FTA Integration",
    metaDescription:
      "Peppol-based UAE e-invoicing for Dubai mainland and free zone businesses. 5% VAT, ERPNext and POS connectivity, accredited service provider exchange.",
    eyebrow: "UAE & GCC compliance",
    h1: "Dubai and UAE E-Invoicing Software and FTA Integration",
    lead: services[4].overview,
    highlightsTitle: "What we set up for UAE e-invoicing",
    highlights: services[4].features,
    secondary: {
      title: "Software options for UAE e-invoicing",
      items: [
        { title: "ERPNext UAE e-invoicing", desc: "ERPNext for UAE trading, distribution and manufacturing, with invoices converted to Peppol PINT XML and transmitted through accredited service providers." },
        { title: "Easy Invoicing for retail and POS", desc: "Fast barcode billing, thermal and laser receipts, cashier controls and digital invoice reporting." },
        { title: "API middleware for existing systems", desc: "Keep your current ERP or billing software and connect it to the UAE e-invoicing network." },
      ],
    },
    process: services[4].process,
    faq: [
      ...services[4].faq,
      { q: "What format is required for UAE e-invoices?", a: "The UAE system uses the Peppol International (PINT) UAE data model with UBL 2.1 XML. Invoices must include supplier and buyer TRNs, a UUID, line-level tax details and Arabic and English representations." },
      { q: "Can we try the software before committing?", a: "Yes. Mustaza offers a 30-day free trial of ERPNext and our billing software, including initial configuration and simulated e-invoicing tests." },
    ],
    cta: {
      title: "Get your UAE business e-invoicing ready",
      text: "Speak directly with our engineers in Karachi and London. We review your billing workflow and set you up with a free 30-day trial.",
    },
    enquiryService: "UAE e-invoicing",
  },
};

/* ------------------------------------------------------------------ */
/* Blog                                                                */
/* ------------------------------------------------------------------ */

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  /** Shorter <title> when the headline is too long for search results */
  metaTitle?: string;
  category: string;
  /** Date as shown on the page */
  published: string;
  /** ISO date, only when the exact day is known (used in schema and the sitemap) */
  publishedISO?: string;
  relatedHref: string;
  relatedLabel: string;
};

/** Reading time from the actual body text (about 200 words a minute). */
export function readTime(post: Post) {
  const words = post.body.join(" ").split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

export const posts: Post[] = [
  {
    slug: "fbr-digital-invoicing-guide",
    title: "What Is FBR Digital Invoicing? Requirements, IRN and QR Code Explained",
    metaTitle: "FBR Digital Invoicing Explained: IRN and QR Code",
    excerpt:
      "What FBR digital invoicing is, who must comply, how IRN and QR codes work, and how to connect your billing system.",
    body: [
      "Last updated: 23 November 2026.",
      "FBR digital invoicing is the system under which sales-tax-registered businesses send each invoice to the Federal Board of Revenue electronically in real time. FBR validates the invoice, issues an Invoice Reference Number (IRN), and returns a scannable QR code.",
      "Under SRO 709(I)/2025, SRO 1413(I)/2025, SRO 1852(I)/2025 and Rule 150Q of the Sales Tax Rules, 2006, all sales-tax-registered businesses (manufacturers, importers, distributors, wholesalers, retailers, restaurants and service providers) are expected to integrate.",
      "For the complete requirements, integration steps and supported software options, see our FBR digital invoicing guide.",
    ],
    category: "Tax & compliance",
    published: "23 November 2026",
    publishedISO: "2026-11-23",
    relatedHref: "/fbr-digital-invoicing",
    relatedLabel: "Read the FBR digital invoicing guide",
  },
  {
    slug: "spreadsheets-to-erp-transition",
    title: "When Spreadsheets Stop Working and ERP Starts Paying Off",
    excerpt:
      "How growing distributors and manufacturers know when to move from Excel or legacy accounting software to a unified ERPNext system.",
    body: [
      "Spreadsheets are flexible when you start, but once you manage multiple warehouses, customer credit limits and staff roles, version conflicts and broken formulas slow operations down.",
      "ERPNext unifies purchasing, inventory and accounts in one system, with FBR and SRB reporting built in and no per-user licence fees.",
    ],
    category: "ERP & operations",
    published: "November 2026",
    relatedHref: "/services/erp-solutions",
    relatedLabel: "See ERPNext setup and customisation",
  },
  {
    slug: "srb-pos-invoicing-sindh-services",
    title: "SRB Invoicing for Service Businesses in Sindh",
    excerpt:
      "Who needs to connect to the Sindh Revenue Board, which tariff codes apply, and how restaurants and service firms can automate tax reporting.",
    body: [
      "The Sindh Revenue Board collects sales tax on services provided within Sindh. Notified sectors, including restaurants, hotels and IT companies, must report electronic invoices to SRB and print verification codes on receipts.",
    ],
    category: "Provincial invoicing",
    published: "November 2026",
    relatedHref: "/services/srb-integration",
    relatedLabel: "See SRB invoicing integration",
  },
];

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "FBR invoicing", href: "/fbr-digital-invoicing" },
  { label: "FBR vs SRB", href: "/fbr-srb" },
  { label: "About", href: "/about" },
  { label: "Guides", href: "/blog" },
];
