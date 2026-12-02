export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  tier: "executive" | "management";
  tenure: string;
  bio: string;
  image: string;
  isIndividualPortrait?: boolean;
}

export interface RegionalMarket {
  id: "uae" | "gcc" | "international";
  title: string;
  subtitle: string;
  headlineStat: string;
  description: string;
  markets: { name: string; detail: string; badge: string }[];
}

export interface BrandConfig {
  slug:
    | "kwality"
    | "hersheys-reeses"
    | "del-monte"
    | "baskin-robbins"
    | "other-private-labels";
  route:
    | "/brands/kwality"
    | "/brands/hersheys-reeses"
    | "/brands/del-monte"
    | "/brands/baskin-robbins"
    | "/brands/other-private-labels";
  name: string;
  tagline: string;
  categoryLabel: string;
  accentColor: string;
  bgTint: string;
  summary: string;
  isIllustrativeDemo: boolean;
  verifiedStatusNote: string;
  heroImage?: string;
}

export interface CareerOpportunity {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  isIllustrativeDemo: boolean;
}

export interface ContactCategoryConfig {
  id: "customer-feedback" | "consumer-brand-collaboration" | "supplier-vendor";
  route:
    | "/contact/customer-feedback"
    | "/contact/consumer-brand-collaboration"
    | "/contact/supplier-vendor";
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  dedicatedEmail: string;
  emailNote: string;
  fallbackEmail: string;
  phone: string;
  responseTarget: string;
  subOptionsLabel: string;
  subOptions: string[];
  messagePlaceholder: string;
}

export const MISSION_VISION_DEMO = {
  isIllustrativeDemo: false,
  note: "Official Mission, Vision, and Core Values recovered verbatim from Kwality UAE (kwality.ae/mission.html).",
  vision: {
    title: "Our Vision",
    statement: "We make Delicious moments for our consumers.",
  },
  mission: {
    title: "Our Mission",
    statement:
      "We will create and market products led by innovation; expand customer base; deliver consistent quality through teamwork.",
  },
  coreValues: [
    "Employee nurturance and delight",
    "Integrity of thoughts and action",
    "Innovation-led growth",
    "Continuous quest for growth",
    "Pride in our Indian-ness",
  ],
  gravissGroup: {
    foundedYear: "1945",
    founder: "Late Mr. I K Ghai",
    overview:
      "The Graviss Group is an established business house across Asia, the Middle East, and the UK in Foods & Hospitality. Founded in 1945 by Late Mr. I K Ghai (recipient of the Hotel Federation Lifetime Achievement Award), the Group pioneered the Gaylord & Kwality restaurant chains across India, the UK, and USA, owns hospitality landmarks including the InterContinental Marine Drive (Mumbai), Zafran, and Mayfair Banquets, and manages food brands including Kwality Ice Cream (Middle East & UK), Baskin Robbins (India & UK), and The Brooklyn Creamery (India & GCC) across manufacturing sites in India, UAE, and the UK.",
  },
  csr: {
    partner: "Emirates Red Crescent",
    since: "2018",
    logo: "/assets/kwality/recovered/company/emirates-red-crescent.webp",
    summary:
      "Pure Ice Cream Co. L.L.C. has been affiliated with the UAE Emirates Red Crescent since 2018, contributing ice cream, rice, peanuts, and beverages to humanitarian initiatives—including maintaining a dedicated product outlet at Red Crescent Sharjah.",
  },
  pillars: [
    {
      title: "Owned Consumer & Heritage Brands",
      desc: "Growing the flagship Kwality portfolio across retail impulse cones, family packs, 4L catering tubs, HoReCa parlor lines, and pure dairy foods.",
    },
    {
      title: "Brand Stewardship & Partnerships",
      desc: "Extending our regional manufacturing and cold-chain platform to serve iconic international consumer brands and licensed co-branding initiatives.",
    },
    {
      title: "GCC Private Label Leadership",
      desc: "Operating as the Gulf's #1 private label ice cream contract manufacturer since 1990 with custom R&D, extrusion, and turnkey packaging.",
    },
  ],
};

export const LEADERSHIP_INFO = {
  sourceNote:
    "Leadership profiles preserved from Pure Ice Cream Co. L.L.C.'s 2024 organizational chart reference (Hierarchy_new_2024). Confirm current 2026 executive roster with client prior to production launch.",
  members: [
    {
      id: "vikram-seth",
      name: "Vikram Seth",
      role: "Executive Director",
      tier: "executive",
      tenure: "34 Years with Graviss Group",
      bio: "Mr. Vikram has been associated with Graviss Group for 34 years. A Chartered Accountant by profession, he is known for his strategic thinking and crisis management skills.",
      image: "/assets/kwality/leadership/vikram-seth.webp",
      isIndividualPortrait: true,
    },
    {
      id: "mazhar-ali",
      name: "Mazhar Ali",
      role: "VP Sales, Marketing & Supply Chain",
      tier: "executive",
      tenure: "10+ Years",
      bio: "Mr. Mazhar drives sales & distribution management, trade marketing, channel development, product launches and fund management. He has been associated with the company for over 10 years.",
      image: "/assets/kwality/leadership/mazhar-ali.webp",
      isIndividualPortrait: true,
    },
    {
      id: "debasis-dhal",
      name: "Debasis Dhal",
      role: "GM New Business",
      tier: "management",
      tenure: "10+ Years",
      bio: "Mr. Debasis has been associated for over 10 years. He manages the Kwality foods business & leads new business development initiatives for the company.",
      image: "/assets/kwality/leadership/debasis-dhal.webp",
      isIndividualPortrait: true,
    },
    {
      id: "sonu-gupta",
      name: "Sonu Gupta",
      role: "GM Finance",
      tier: "management",
      tenure: "20+ Years",
      bio: "Mr. Sonu serves as General Manager – Finance for the Middle East and UK, bringing over 20 years of association and strategic financial governance expertise.",
      image: "/assets/kwality/leadership/sonu-gupta.webp",
      isIndividualPortrait: true,
    },
    {
      id: "poorna-chandra",
      name: "Poorna Chandra",
      role: "GM Manufacturing",
      tier: "management",
      tenure: "~9 Years",
      bio: "Serving as General Manager – Manufacturing for nearly 9 years, Mr. Chandra oversees production operations and is recognized for his humble approach and plant leadership.",
      image: "/assets/kwality/leadership/poorna-chandra.webp",
      isIndividualPortrait: true,
    },
    {
      id: "raju-p-joy",
      name: "Raju P Joy",
      role: "Logistics Manager",
      tier: "management",
      tenure: "31 Years",
      bio: "Associated with Pure Ice Cream Co. L.L.C. for 31 years (joining in 1989), Mr. Raju manages complete outward cold-chain logistics across domestic and export markets.",
      image: "/assets/kwality/retail/Raju.webp",
      isIndividualPortrait: true,
    },
    {
      id: "sasi-nair",
      name: "Sasi Nair",
      role: "HR & Admin Manager",
      tier: "management",
      tenure: "43 Years",
      bio: "One of the longest-serving members of the organization with 43 years of service, Mr. Sasi oversees entire HR & Administration operations for both UAE and UK.",
      image: "/assets/kwality/leadership/sasi-nair.webp",
      isIndividualPortrait: true,
    },
  ] as LeadershipMember[],
};

export const OPERATIONS_DATA = {
  whereWeArePresent: [
    {
      id: "uae",
      title: "United Arab Emirates",
      subtitle: "Manufacturing Headquarters & Direct Cold-Chain Fleet",
      headlineStat: "6,000+ Direct Outlets",
      description:
        "Headquartered in Sharjah Industrial Area No. 2 since 1977, Pure Ice Cream Co. L.L.C. operates a tested direct distribution network reaching over 6,000 retail stores, supermarkets, and hospitality venues across all seven Emirates.",
      markets: [
        { name: "Sharjah (HQ & Manufacturing)", detail: "Al Wasit Street, Industrial Area No. 2 — Central production & cold-storage hub", badge: "Headquarters" },
        { name: "Dubai & Northern Emirates", detail: "Direct refrigerated fleet coverage across Modern Trade, groceries & HoReCa", badge: "Direct Fleet" },
        { name: "Abu Dhabi & Al Ain", detail: "Dedicated territory sales & cold-chain fulfillment teams", badge: "Direct Fleet" },
      ],
    },
    {
      id: "gcc",
      title: "GCC Regional Footprint",
      subtitle: "Decades-Long National Distribution Partnerships",
      headlineStat: "9,000+ GCC Retail Outlets",
      description:
        "Beyond the UAE, Kwality reaches over 9,000 retail outlets across the Gulf Cooperation Council through longstanding exclusive national partners established since 1970.",
      markets: [
        { name: "Kingdom of Bahrain", detail: "Distributed via International Agencies Co. Ltd (INTERCOL) — partnership dating back to 1970", badge: "Since 1970 / 2001" },
        { name: "Sultanate of Oman", detail: "Direct distribution began in 1980; partnered with Al Seer since 2010", badge: "Since 1980" },
        { name: "State of Qatar", detail: "Direct regional distribution established in 2001", badge: "Since 2001" },
        { name: "State of Kuwait", detail: "Regional frozen dessert & dairy food distribution", badge: "GCC Network" },
        { name: "Kingdom of Saudi Arabia", detail: "Strategic market penetration launched in 2016 (including Swiss Dairy entry)", badge: "Since 2016" },
      ],
    },
    {
      id: "international",
      title: "Global Export Markets",
      subtitle: "Serving 20+ Countries Across Europe, Africa, Asia & North America",
      headlineStat: "20+ Export Countries",
      description:
        "Recovered from Kwality's official international export map (kwality.ae/export.html), our cold-chain and food exports span GCC neighbors, the UK, East & Southern Africa, South/East Asia, Indian Ocean islands, and the USA.",
      markets: [
        { name: "United Kingdom & North America", detail: "Direct UK paneer distribution established in 2018; active market entry into the United States", badge: "UK & USA" },
        { name: "Middle East Neighbors", detail: "Serving Iraq and Yemen alongside core GCC markets", badge: "Regional Export" },
        { name: "Africa", detail: "Exporting to Congo DRC, Ethiopia, Tanzania, Angola, Malawi, Mozambique, and Somalia", badge: "7 African Markets" },
        { name: "Asia & Indian Ocean", detail: "Distributed across Hong Kong, Singapore, Nepal, Maldives, and Mauritius", badge: "5 Asian/Island Markets" },
      ],
    },
  ] as RegionalMarket[],

  newFactory: {
    isIllustrativeDemo: true,
    note: "Verified 1977 Sharjah facility background is combined with illustrative expansion structure. Exact New Factory location, square footage, capacity figures, and commissioning dates are excluded pending verified client engineering data.",
    verifiedExistingCapabilities: [
      {
        title: "Continuous Extrusion Lines",
        desc: "Proprietary high-speed extrusion technology first commissioned in 2000 for sticks, novelties, and layered frozen treats.",
      },
      {
        title: "Multi-Format Cup, Cone & Tub Filling",
        desc: "Automated lines serving impulse cones (120ml cups to 4L/5L institutional catering & parlor tubs).",
      },
      {
        title: "2017 Temperature-Controlled Cold Storage",
        desc: "Centralized cold-storage warehouse equipped with temperature-regulated loading bays for zero thermal shock.",
      },
      {
        title: "Dedicated Foods & Dairy Expansion (2021)",
        desc: "Expanded operations across fresh paneer, IQF frozen vegetables, ghee, kulfi, and Indian dairy beverages.",
      },
    ],
    illustrativeExpansionFocus: [
      {
        title: "High-Capacity Automated Processing",
        placeholderSpec: "Capacity & line throughput specs pending client engineering brief",
        desc: "Designed to scale output for owned Kwality brands, regional partnerships, and growing GCC private label demand.",
      },
      {
        title: "Segregated Allergen & Multi-Brand Lines",
        placeholderSpec: "Line layout & floorplan details pending client confirmation",
        desc: "Dedicated manufacturing zones supporting multi-brand co-packing requirements and multinational audit standards.",
      },
      {
        title: "Next-Gen Blast Freezing & Smart Cold Bay",
        placeholderSpec: "Pallet storage capacity & energy specs pending confirmation",
        desc: "Rapid core-temperature lock-in and automated dispatch staging to safeguard texture across long-haul GCC & export routes.",
      },
    ],
  },

  distribution: {
    steps: [
      {
        step: "01",
        title: "Blast Freezing & Core Lock",
        desc: "Freshly produced ice cream and IQF foods undergo rapid hardening immediately post-extrusion to preserve crystal structure.",
      },
      {
        step: "02",
        title: "Central Cold-Storage Hub",
        desc: "Commissioned in 2017 at Sharjah Industrial Area No. 2 with strict sub-zero monitoring across bulk pallet racking.",
      },
      {
        step: "03",
        title: "Climate-Controlled Loading Bays",
        desc: "Sealed insulated dock bays maintain unbroken cold-chain integrity while transferring stock onto refrigerated trucks.",
      },
      {
        step: "04",
        title: "Direct Fleet & Export Dispatch",
        desc: "Direct refrigerated fleet delivers to 6,000+ UAE outlets while partner logistics cover 9,000+ GCC stores and 20+ export markets.",
      },
    ],
    channels: [
      {
        title: "Modern Trade & Hypermarkets",
        desc: "High-frequency scheduled replenishment to leading supermarkets and hypermarket chains across the UAE and GCC.",
      },
      {
        title: "Traditional Grocery & Impulse",
        desc: "Deep route coverage delivering cones, cups, and sticks to neighborhood groceries across all 7 Emirates.",
      },
      {
        title: "HoReCa & Banquet Catering",
        desc: "Dedicated 4L Bulk Pack and 5L Gourmet Parlor deliveries for five-star hotels, caterers, and scoop parlors.",
      },
      {
        title: "Reefer Export Logistics",
        desc: "Export-compliant palletization and sea/air reefer coordination to the UK, Africa, Hong Kong, Singapore, Mauritius, and USA.",
      },
    ],
  },

  certifications: {
    isIllustrativeDemo: false,
    note: "Historical certificate scans and corporate awards below were recovered verbatim from kwality.ae/awards.html. Printed validity periods reflect archived issuances (2017–2022); current renewed certificate copies remain subject to client upload.",
    items: [
      {
        id: "fssc-22000",
        code: "FSSC 22000",
        title: "Food Safety System Certification (FSSC 22000 v5)",
        certNumber: "Cert. AE19/2123234635 · Issued by SGS United Kingdom Ltd (UKAS 0005)",
        status: "Archived Validity: 18 Jan 2021 – 14 Oct 2022 (Renewal confirmation pending client)",
        scope: "Production, Storage & Dispatch of Ice-Cream (Ice Cream, Ice milk, Semi Ice milk, Waterices & Sorbet) under ISO 22000:2018 & ISO/TS 22002-1.",
        image: "/assets/kwality/recovered/awards/cert-fssc-22000.webp",
      },
      {
        id: "haccp",
        code: "HACCP",
        title: "HACCP Food Safety Registration (Codex Alimentarius)",
        certNumber: "Cert. 41340/A/0001/NA/En · Issued by United Registrar of Systems (URS / DAC)",
        status: "Archived Validity: Issue 4 (20 Aug 2019 – 12 Jul 2022; First issued 13 Jul 2010)",
        scope: "Manufacture and Distribution of Ice Cream — Food Category CI & FI, Sharjah Industrial Area No. 2 facility.",
        image: "/assets/kwality/recovered/awards/cert-haccp-2019-2022.webp",
      },
      {
        id: "halal",
        code: "HALAL MARK",
        title: "UAE Halal National Mark License (ESMA)",
        certNumber: "License 17-10-10876/Q17-08-000194 · Emirates Authority for Standardization & Metrology",
        status: "Archived Validity: 30 Oct 2017 – 29 Oct 2020 (Renewal confirmation pending client)",
        scope: "Emirates Product Certification Scheme license authorizing use of the official UAE Halal National Mark for Pure Ice Cream Co. LLC.",
        image: "/assets/kwality/recovered/awards/cert-halal.webp",
      },
    ],
    awards: [
      {
        title: "Promotion of the Year Award (2019)",
        issuer: "Warner Bros. Consumer Products Middle East Summit (Oct 10, 2019)",
        image: "/assets/kwality/recovered/awards/award-warner-bros.webp",
      },
      {
        title: "Dubai Exports Award (Year of Tolerance)",
        issuer: "Dubai Export Development Corporation",
        image: "/assets/kwality/recovered/awards/award-dubai-exports.webp",
      },
      {
        title: "American Award",
        issuer: "Business Initiative Directions (BID)",
        image: "/assets/kwality/recovered/awards/award-american.webp",
      },
      {
        title: "Mashreq Emerging Corporate Award",
        issuer: "Mashreq Bank Corporate Recognition",
        image: "/assets/kwality/recovered/awards/award-mashreq.webp",
      },
      {
        title: "Etisalat Academy Award",
        issuer: "Etisalat Academy Recognition",
        image: "/assets/kwality/recovered/awards/award-etisalat-academy.webp",
      },
    ],
  },
};

export const BRANDS_PORTFOLIO: BrandConfig[] = [
  {
    slug: "kwality",
    route: "/brands/kwality",
    name: "Kwality",
    tagline: "Pioneering Pure Dairy Ice Cream, Heritage Kulfi & Authentic Foods Since 1977",
    categoryLabel: "Flagship Owned Brand",
    accentColor: "#265CAA",
    bgTint: "#F0F4FA",
    summary:
      "The first ever ice cream brand manufactured in the GCC (1977). Spanning retail impulse cones, family cups, 4L banquet tubs, 5L HoReCa gourmet flavors, and authentic Indian dairy & food staples.",
    isIllustrativeDemo: false,
    verifiedStatusNote: "Verified core brand portfolio of Pure Ice Cream Co. L.L.C.",
    heroImage: "/assets/kwality/horeca/Pistachio.webp",
  },
  {
    slug: "hersheys-reeses",
    route: "/brands/hersheys-reeses",
    name: "HERSHEY'S & REESE'S",
    tagline: "Iconic American Chocolate & Peanut Butter Indulgence in Regional Frozen Formats",
    categoryLabel: "Partner Brand Showcase (Demo)",
    accentColor: "#5C3317",
    bgTint: "#FAF6F2",
    summary:
      "Dedicated brand showcase presenting HERSHEY'S cocoa heritage and REESE'S signature chocolate-peanut butter pairing within the regional portfolio structure.",
    isIllustrativeDemo: true,
    verifiedStatusNote:
      "Illustrative Demo Page: Official SKU scope, commercial relationship wording, and approved brand assets pending client confirmation.",
  },
  {
    slug: "del-monte",
    route: "/brands/del-monte",
    name: "Del Monte",
    tagline: "Global Fruit Heritage, Refreshing Beverages & Culinary Quality",
    categoryLabel: "Partner Brand Showcase (Demo)",
    accentColor: "#1E7145",
    bgTint: "#F3FAF6",
    summary:
      "Dedicated showcase highlighting Del Monte's trusted global fruit and culinary standards structured for regional retail and foodservice presentation.",
    isIllustrativeDemo: true,
    verifiedStatusNote:
      "Illustrative Demo Page: Exact GCC distribution/product scope and approved Del Monte brand assets pending client confirmation.",
  },
  {
    slug: "baskin-robbins",
    route: "/brands/baskin-robbins",
    name: "Baskin Robbins",
    tagline: "World-Famous Flavor Heritage & Graviss Group Ice Cream Legacy",
    categoryLabel: "Graviss Group Ecosystem",
    accentColor: "#C33F97",
    bgTint: "#FDF4FA",
    summary:
      "As documented on Kwality's official website, the Graviss Group manages Baskin Robbins ice creams in India and the UK alongside Kwality Ice Cream in the Middle East & UK.",
    isIllustrativeDemo: true,
    verifiedStatusNote:
      "Graviss Group portfolio relationship verified via kwality.ae/graviss_group.html; local UAE Pure Ice Cream Co. commercial specifics pending confirmation.",
    heroImage: "/assets/kwality/recovered/company/graviss-baskin-robbins.webp",
  },
  {
    slug: "other-private-labels",
    route: "/brands/other-private-labels",
    name: "Other Private Labels",
    tagline: "GCC's #1 Private Label & Contract Ice Cream Manufacturer Since 1990",
    categoryLabel: "B2B Co-Packing & Turnkey Manufacturing",
    accentColor: "#24235C",
    bgTint: "#F0F4FA",
    summary:
      "End-to-end contract manufacturing, custom dairy R&D, continuous extrusion, and private label packaging for hypermarkets, multinational brands, and global foodservice groups.",
    isIllustrativeDemo: false,
    verifiedStatusNote: "Verified core capability of Pure Ice Cream Co. L.L.C. since 1990.",
    heroImage: "/assets/kwality/bulkpack/Malai Pista Kulfi 4Ltr.webp",
  },
];

export const CAREERS_DATA = {
  hrEmailDemo: "careers@kwality.ae",
  hrEmailFallback: "pureices@emirates.net.ae",
  pillars: [
    {
      title: "Employee-First Family Culture",
      desc: "Demonstrated by generations of loyalty, with multiple team members serving 22 to 43 years alongside Pure Ice Cream Co. L.L.C.",
    },
    {
      title: "Hands-On Training & Growth",
      desc: "Structured mentorship that elevates entry-level talent into departmental leadership—from computer operators to logistics managers.",
    },
    {
      title: "Regional & International Scale",
      desc: "Work across UAE manufacturing, 9,000+ GCC retail touchpoints, and international operations spanning the UK and 20+ export countries.",
    },
    {
      title: "Pioneer Stability Since 1977",
      desc: "Backed by the Graviss Group, combining nearly five decades of Gulf heritage with continuous investment in modern production and cold chain.",
    },
  ],
  trainingPrograms: [
    {
      title: "Delivering Operational Excellence (6×9 Basic Call Procedure)",
      desc: "Structured field sales training equipping sales executives to tailor offerings, master product knowledge, and build lasting retailer trust.",
    },
    {
      title: "Product & Product Handling Mastery",
      desc: "Hands-on training enabling staff across manufacturing and trade teams to present features accurately and safeguard dessert quality.",
    },
    {
      title: "Food Safety Hygiene & Halal Awareness",
      desc: "Best-practice training in hygiene, cross-contamination prevention, GHP/GMP factory compliance, and strict Halal integrity.",
    },
    {
      title: "Cold Chain, FIFO & Vehicle Hygiene",
      desc: "Specialized logistics training ensuring products travel at exact sub-zero temperatures inside sanitized refrigerated vehicles.",
    },
    {
      title: "Operational Excellence in Merchandising",
      desc: "Equips merchandisers to manage freezer stock rotation, planograms, displays, and in-store promotions.",
    },
  ],
  trainingImages: [
    "/assets/kwality/recovered/training/training-01.webp",
    "/assets/kwality/recovered/training/training-02.webp",
    "/assets/kwality/recovered/training/training-03.webp",
    "/assets/kwality/recovered/training/training-04.webp",
  ],
  departments: [
    {
      name: "Manufacturing & Quality Assurance",
      roles: "Extrusion Operators, Dairy Food Technologists, HACCP / QC Inspectors",
    },
    {
      name: "Cold-Chain Logistics & Fleet",
      roles: "Refrigerated Fleet Drivers, Warehouse Supervisors, Cold-Storage Coordinators",
    },
    {
      name: "Sales, Trade Marketing & Export",
      roles: "Territory Sales Executives, Key Account Managers (Modern Trade), Export Coordinators",
    },
    {
      name: "Finance, HR & Administration",
      roles: "Management Accountants, HR Specialists, Supply Chain Planners",
    },
  ],
  illustrativeOpenings: [
    {
      id: "job-qa-specialist",
      title: "Quality Assurance & Food Safety Specialist",
      department: "Manufacturing & Quality Assurance",
      location: "Sharjah Industrial Area No. 2, UAE",
      type: "Full-Time",
      summary:
        "Illustrative role: Support in-line pasteurization checks, HACCP documentation, and raw dairy batch quality verification.",
      isIllustrativeDemo: true,
    },
    {
      id: "job-territory-sales",
      title: "Territory Sales Executive (Modern Trade & HoReCa)",
      department: "Sales, Trade Marketing & Export",
      location: "Dubai / Northern Emirates, UAE",
      type: "Full-Time",
      summary:
        "Illustrative role: Drive shelf availability, freezer placement, and account growth across retail and hospitality clients.",
      isIllustrativeDemo: true,
    },
    {
      id: "job-cold-logistics",
      title: "Cold-Chain Dispatch & Warehouse Coordinator",
      department: "Cold-Chain Logistics & Fleet",
      location: "Sharjah Central Cold Storage Hub, UAE",
      type: "Full-Time",
      summary:
        "Illustrative role: Coordinate temperature-controlled loading bay schedules and daily UAE/GCC route dispatches.",
      isIllustrativeDemo: true,
    },
  ] as CareerOpportunity[],
};

export const CONTACT_CATEGORIES: ContactCategoryConfig[] = [
  {
    id: "customer-feedback",
    route: "/contact/customer-feedback",
    title: "Customer Feedback",
    shortTitle: "Customer Feedback",
    eyebrow: "CONSUMER CARE & PRODUCT QUALITY",
    description:
      "Share product compliments, availability requests, or quality feedback with our Sharjah Consumer Care & Quality team.",
    dedicatedEmail: "feedback@kwality.ae",
    emailNote: "Illustrative category demo email — verified HQ fallback: pureices@emirates.net.ae",
    fallbackEmail: "pureices@emirates.net.ae",
    phone: "+971 65332153",
    responseTarget: "Target Review: Within 2 business days (Demo SLA)",
    subOptionsLabel: "Feedback Topic *",
    subOptions: [
      "Product Taste & Quality Feedback",
      "Store Availability Enquiry",
      "Packaging or Product Concern",
      "Allergen / Nutritional Question",
      "General Consumer Appreciation",
    ],
    messagePlaceholder:
      "Please share the product name, flavor, store/Emirate where purchased, and optional batch code or best-before date...",
  },
  {
    id: "consumer-brand-collaboration",
    route: "/contact/consumer-brand-collaboration",
    title: "Consumer & Brand Collaboration",
    shortTitle: "Consumer & Brand Collaboration",
    eyebrow: "PARTNERSHIPS, TRADE & CREATOR COLLABS",
    description:
      "Connect with our Marketing & Commercial Partnerships desk for retail trade inquiries, brand collaborations, corporate events, and influencer/media campaigns.",
    dedicatedEmail: "collaborations@kwality.ae",
    emailNote: "Illustrative category demo email — verified HQ fallback: pureices@emirates.net.ae",
    fallbackEmail: "pureices@emirates.net.ae",
    phone: "+971 65332153",
    responseTarget: "Target Review: Within 2–3 business days (Demo SLA)",
    subOptionsLabel: "Collaboration / Commercial Interest *",
    subOptions: [
      "Brand Co-Branding & Licensing Collaboration",
      "Retail Distribution & Supermarket Listing",
      "HoReCa / Banquet Catering Supply",
      "Food Blogger, Influencer & Media Activation",
      "International Export Market Enquiry",
    ],
    messagePlaceholder:
      "Describe your brand, organization or creator profile, proposed collaboration scope, target region, or trade volume...",
  },
  {
    id: "supplier-vendor",
    route: "/contact/supplier-vendor",
    title: "Supplier & Vendor",
    shortTitle: "Supplier & Vendor",
    eyebrow: "PROCUREMENT, CO-PACKING & SUPPLY CHAIN",
    description:
      "Register your interest as a raw dairy, food ingredient, packaging, cold-chain logistics, or Private Label / OEM vendor partner.",
    dedicatedEmail: "procurement@kwality.ae",
    emailNote: "Illustrative category demo email — verified HQ fallback: pureices@emirates.net.ae",
    fallbackEmail: "pureices@emirates.net.ae",
    phone: "+971 65332153",
    responseTarget: "Target Review: Within 3–5 business days (Demo SLA)",
    subOptionsLabel: "Supply / Vendor Category *",
    subOptions: [
      "Dairy & Raw Food Ingredients",
      "Packaging Materials (Cups, Wrappers, Cartons, Tubs)",
      "Private Label / Contract Manufacturing Inquiry",
      "Cold-Chain Logistics & Refrigerated Transport",
      "Manufacturing Machinery & Plant Engineering",
    ],
    messagePlaceholder:
      "Provide your company profile, certifications (e.g., ISO/HACCP/Halal), supply origin, and product/service capabilities...",
  },
];
