export interface ProductItem {
  id: string;
  name: string;
  category: "retail" | "bulkpack" | "horeca" | "food" | "privatelabel";
  subCategory?: string;
  tagline: string;
  description: string;
  features?: string[];
  packSize?: string;
  image: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  image?: string;
}

export const COMPANY_INFO = {
  brandName: "Kwality",
  legalName: "Pure Ice Cream Co. L.L.C.",
  groupName: "Graviss Group",
  foundedYear: "1977",
  headquarters: "Al Wasit Street, Industrial Area No. 2, Invest Bank Signal, Opposite Caterpillar, Sharjah UAE, PO BOX 6172 SHJ",
  phone: "+971 65332153",
  email: "pureices@emirates.net.ae",
  tagline: "Creating Delicious Moments in the Gulf Since 1977",
  overview: "Kwality is one of the premier ice cream and food brands in the region. Established in the UAE as Pure Ice Cream Co. L.L.C (PIC) in 1977, we became the first ever brand to pioneer ice-cream manufacturing in the Middle East.",
  stats: [
    { value: "1977", label: "Year Established", subtext: "1st ice cream factory in UAE & GCC" },
    { value: "6,000+", label: "UAE Direct Outlets", subtext: "Tested direct distribution reach" },
    { value: "9,000+", label: "GCC Retail Outlets", subtext: "Regional distribution network" },
    { value: "20+", label: "Export Markets", subtext: "Middle East, Africa, UK, Asia, USA" },
    { value: "#1", label: "Private Label Leader", subtext: "Largest contract manufacturer in GCC" },
    { value: "40+", label: "Years of Heritage", subtext: "Uncompromising quality and trust" },
  ],
  strengths: [
    {
      icon: "🏭",
      title: "Pioneering Manufacturing",
      desc: "Operating the first commercial ice cream factory in the UAE since 1977, equipped with modern extrusion, tub filling, and cone lines."
    },
    {
      icon: "❄️",
      title: "Unbroken Cold Chain",
      desc: "Specialized temperature-controlled warehouses, climate-controlled loading bays, and direct refrigerated distribution fleet."
    },
    {
      icon: "🌐",
      title: "Extensive Distribution",
      desc: "Direct delivery reaching over 9,000 outlets across the GCC, ensuring product freshness from creamery to store shelf."
    },
    {
      icon: "🤝",
      title: "Trusted Private Label Partner",
      desc: "Comprehensive end-to-end co-packing and private label solutions for major international brands and GCC retail giants."
    }
  ]
};

export const MILESTONES: Milestone[] = [
  { year: "1977", title: "Pioneered UAE Manufacturing", description: "Pure Ice Cream Co. L.L.C. established the very 1st ice cream factory in the UAE and launched Kwality, becoming the first ice cream brand produced in the GCC." },
  { year: "1978", title: "Malai Pista Kulfi Launch", description: "First brand to launch authentic Malai Pista Kulfi in the Gulf, celebrating traditional heritage flavors." },
  { year: "1979", title: "Sharjah Production & Logistics", description: "Full-scale production and direct distribution operations established in Sharjah Industrial Area." },
  { year: "1980", title: "Push Up Ripple & Oman Expansion", description: "First to launch Push Up with Ripple Ice Cream in the Gulf; direct distribution into the Sultanate of Oman commenced." },
  { year: "1982", title: "Milk Ices on Sticks", description: "Pioneered the introduction of real dairy milk ices on sticks across the GCC market." },
  { year: "1984", title: "Low Calorie Range", description: "Launched the first low-calorie ice cream collection in the Gulf region." },
  { year: "1987", title: "Cassata & Kesar Badam Kulfi", description: "First to launch multi-layer Cassata and authentic Kesar Badam Kulfi across the Gulf." },
  { year: "1990", title: "Contract Manufacturing & Co-Packing", description: "Commenced formal co-packing and private label manufacturing for multinational clients." },
  { year: "1998", title: "Food Category Extension: Frozen Paneer", description: "Became the first company in the UAE to launch paneer blocks, ready-to-eat foods, and mawa in frozen format." },
  { year: "2000", title: "Extrusion Line Investment", description: "Installed dedicated proprietary extrusion technology to substantially expand production capacity and novelty formats." },
  { year: "2001", title: "Bahrain & Qatar Direct Reach", description: "Expanded regional footprint with formal distribution infrastructure into the Kingdom of Bahrain and Qatar." },
  { year: "2009", title: "Graviss Group Management", description: "Graviss Group (Mumbai, India) took over management and strategic direction of Pure Ice Cream Co. LLC." },
  { year: "2011", title: "Pure Canadian Foods & Finger Foods", description: "Established brand extension into frozen vegetables, paneer varieties, and savory finger foods." },
  { year: "2015", title: "Kwality Basmati Rice Launch", description: "Introduced Kwality premium aged Basmati Rice, expanding into everyday staple food essentials." },
  { year: "2016", title: "Swiss Dairy Brand Entry in KSA", description: "Introduced Swiss Dairy Ice Cream brand for strategic market penetration across Saudi Arabia." },
  { year: "2017", title: "State-of-the-Art Cold Storage Hub", description: "Commissioned centralized temperature-controlled cold storage warehouse with advanced temperature-regulated loading bays." },
  { year: "2018", title: "Dairy Beverages & UK Distribution", description: "Launched authentic Indian dairy beverages in the UAE and set up direct distribution of paneer in the United Kingdom." },
  { year: "2019", title: "Warner Bros Co-Branding", description: "Formed strategic co-branding partnership with Warner Bros for branded character ice cream novelties." },
  { year: "2021", title: "Fresh Paneer & Juices Innovation", description: "Launched fresh paneer and fruit juices in the UAE; substantially expanded operations in ghee, ice cream, and kulfi manufacturing." }
];

export const PRODUCTS: ProductItem[] = [
  // --- Retail Ice Cream: On The Go (Impulse) ---
  {
    id: "jumbo-cone",
    name: "Jumbo Cone",
    category: "retail",
    subCategory: "On The Go",
    tagline: "Crispy Waffle Cone & Rich Dairy Ice Cream",
    description: "Crisp baked waffle cone lined with rich chocolate, packed with premium ice cream and finished with chocolate curls and roasted nuts.",
    packSize: "Single Serve (Impulse)",
    features: ["Crisp baked waffle cone", "Chocolate lining", "Real dairy ice cream", "Crunchy nut topping"],
    image: "/assets/kwality/retail/JumboCone.webp"
  },
  {
    id: "royal-koolfi-sundae",
    name: "Royal Koolfi Sundae",
    category: "retail",
    subCategory: "Take Home & Cups",
    tagline: "Authentic Indian Kulfi Sundae",
    description: "Traditional royal kulfi crafted from simmered full-cream milk, enriched with cardamom, pistachios, and saffron syrup.",
    packSize: "Sundae Cup",
    features: ["Authentic traditional recipe", "Rich saffron & cardamom", "Real pistachio garnish", "Indulgent sundae format"],
    image: "/assets/kwality/retail/RoyalKoolfiSunde.webp"
  },
  {
    id: "kulfi-cup",
    name: "Kulfi Cup",
    category: "retail",
    subCategory: "Take Home & Cups",
    tagline: "Heritage Malai Pista Kulfi Cup",
    description: "The Gulf's favorite heritage kulfi. Thick, slow-cooked dairy cream blended with aromatic spices in a convenient cup format.",
    packSize: "120ml Cup",
    features: ["Pioneered in Gulf in 1978", "Slow-cooked cream", "Cardamom & pistachio", "Portion-controlled cup"],
    image: "/assets/kwality/retail/KulfiCup.webp"
  },
  {
    id: "softie",
    name: "Kwality Softie",
    category: "retail",
    subCategory: "On The Go",
    tagline: "Creamy Soft-Serve Impulse Treat",
    description: "Smooth, velvety soft-serve ice cream served in a handy hand-held impulse pack for on-the-go refreshments.",
    packSize: "Impulse Pack",
    features: ["Velvety texture", "Pure cream base", "Everyday family favorite"],
    image: "/assets/kwality/retail/Softie.webp"
  },
  {
    id: "cotton-candy",
    name: "Cotton Candy Bar",
    category: "retail",
    subCategory: "On The Go",
    tagline: "Chocolate-Coated Playful Novelty",
    description: "Delightful cotton candy flavored ice cream bar coated in smooth chocolate, a favorite across generations.",
    packSize: "Single Stick",
    features: ["Playful nostalgic flavor", "Crisp chocolate coating", "Kid-friendly favorite"],
    image: "/assets/kwality/retail/Cotton Candy_new.webp"
  },
  {
    id: "berry-splash",
    name: "Berry Splash",
    category: "retail",
    subCategory: "On The Go",
    tagline: "Refreshing Real Fruit Water Ice",
    description: "Crisp and invigorating fruit ice bar crafted with natural berry flavors, perfect for hot summer days.",
    packSize: "Single Stick",
    features: ["Real fruit juice notes", "Refreshing water ice", "Zero fat treat"],
    image: "/assets/kwality/retail/BerrySplash.webp"
  },
  {
    id: "butterscotch-cup",
    name: "Butterscotch Cup",
    category: "retail",
    subCategory: "Take Home & Cups",
    tagline: "Caramelized Crunch & Rich Butterscotch",
    description: "Silky butterscotch ice cream loaded with caramelized cashew pralines and brown sugar sweetness.",
    packSize: "Individual Cup",
    features: ["Caramelized cashew crunch", "Smooth butterscotch base", "Rich dessert taste"],
    image: "/assets/kwality/retail/Butterscotch Cup_new.webp"
  },
  {
    id: "cookies-cream-cup",
    name: "Cookies & Cream",
    category: "retail",
    subCategory: "Take Home & Cups",
    tagline: "Chocolate Cookies in Sweet Cream",
    description: "Creamy vanilla ice cream loaded with crunchy chocolate cookie pieces.",
    packSize: "Individual Cup",
    features: ["Crunchy chocolate cookies", "Sweet vanilla cream", "Popular contemporary flavor"],
    image: "/assets/kwality/retail/Cookies & Cream.webp"
  },
  {
    id: "triple-chocolate-cup",
    name: "Triple Chocolate",
    category: "retail",
    subCategory: "Take Home & Cups",
    tagline: "Ultimate Chocolate Indulgence",
    description: "Decadent dark and milk chocolate ice cream layered with chocolate chips and ribbons.",
    packSize: "Individual Cup",
    features: ["Triple chocolate blend", "Rich cocoa intensity", "Chocolate chip inclusions"],
    image: "/assets/kwality/retail/TripleChocolate.webp"
  },
  {
    id: "salted-peanut-cup",
    name: "Salted Peanut Cup",
    category: "retail",
    subCategory: "Take Home & Cups",
    tagline: "Savory Roasted Peanuts & Cream",
    description: "Balanced sweet and salty roasted peanut ice cream with real peanut bits.",
    packSize: "Individual Cup",
    features: ["Roasted peanut bits", "Sweet & salty balance", "Gourmet profile"],
    image: "/assets/kwality/retail/Salted Peanut Cup_new.webp"
  },
  {
    id: "cotton-candy-cup",
    name: "Cotton Candy Cup",
    category: "retail",
    subCategory: "Take Home & Cups",
    tagline: "Colorful Nostalgic Cream Cup",
    description: "Sweet, creamy cotton candy ice cream packed in a convenient individual cup for retail and family enjoyment.",
    packSize: "Individual Cup",
    features: ["Playful cotton candy flavor", "Creamy dairy base", "Convenient cup format"],
    image: "/assets/kwality/retail/Cotton Candy Cup_new.webp"
  },

  // --- Bulk Pack: 4 Litre Catering & Institutional ---
  {
    id: "malai-pista-bulk",
    name: "Malai Pista Kulfi 4Ltr",
    category: "bulkpack",
    subCategory: "Catering & Banquets",
    tagline: "Kwality's Flagship Heritage 4L Tub",
    description: "The Middle East's gold standard catering kulfi. Prepared for banquet service, weddings, and high-volume traditional dessert buffets.",
    packSize: "4 Litre Tub",
    features: ["Catering & banquet size", "Signature recipe since 1978", "Easy-scoop formula", "High yield for food service"],
    image: "/assets/kwality/bulkpack/Malai Pista Kulfi 4Ltr.webp"
  },
  {
    id: "vanilla-bulk",
    name: "Vanilla 4Ltr",
    category: "bulkpack",
    subCategory: "Catering & Banquets",
    tagline: "Versatile Gourmet Dessert Base",
    description: "Classic rich vanilla ice cream formulated for hospitality, restaurants, sundaes, and dessert pairings.",
    packSize: "4 Litre Tub",
    features: ["Versatile dessert pairing", "Creamy consistency", "Ideal for shakes & sundaes"],
    image: "/assets/kwality/bulkpack/Vanilla 4Ltr.webp"
  },
  {
    id: "chocolate-bulk",
    name: "Chocolate 4Ltr",
    category: "bulkpack",
    subCategory: "Catering & Banquets",
    tagline: "Rich Dutch Cocoa Catering Tub",
    description: "Dense, aromatic chocolate ice cream created for hotel dining, ice cream parlors, and banquet operations.",
    packSize: "4 Litre Tub",
    features: ["Deep chocolate flavor", "Smooth texture", "High-volume catering efficiency"],
    image: "/assets/kwality/bulkpack/Chocolate 4Ltr.webp"
  },
  {
    id: "mango-bulk",
    name: "Mango 4Ltr",
    category: "bulkpack",
    subCategory: "Catering & Banquets",
    tagline: "Tropical Alphonso Mango Delight",
    description: "Prepared with real Alphonso mango pulp, delivering natural tropical vibrancy for dessert menus.",
    packSize: "4 Litre Tub",
    features: ["Real mango pulp", "Vibrant tropical color", "Authentic fruit aroma"],
    image: "/assets/kwality/bulkpack/Mango 4Ltr.webp"
  },
  {
    id: "pista-bulk",
    name: "Pista 4Ltr",
    category: "bulkpack",
    subCategory: "Catering & Banquets",
    tagline: "Aromatic Nutty Pistachio Tub",
    description: "Traditional green pistachio ice cream with nutty aroma, suitable for regional celebrations and buffets.",
    packSize: "4 Litre Tub",
    features: ["Rich pistachio profile", "Regional hospitality staple", "Smooth scoopability"],
    image: "/assets/kwality/bulkpack/Pista 4Ltr.webp"
  },
  {
    id: "three-in-one-bulk",
    name: "Three In One 4Ltr",
    category: "bulkpack",
    subCategory: "Catering & Banquets",
    tagline: "Vanilla, Chocolate & Strawberry Neapolitan",
    description: "Tri-color Neapolitan block featuring Vanilla, Chocolate, and Strawberry in one high-capacity catering pack.",
    packSize: "4 Litre Tub",
    features: ["3 classic flavors in one", "Family & party catering", "High customer satisfaction"],
    image: "/assets/kwality/bulkpack/Three in One 4Ltr.webp"
  },
  {
    id: "raspberry-ripple-bulk",
    name: "Raspberry Ripple 4Ltr",
    category: "bulkpack",
    subCategory: "Catering & Banquets",
    tagline: "Vanilla Cream with Tangy Raspberry Ribbons",
    description: "Smooth vanilla ice cream swirled with ribbons of tangy raspberry syrup, ideal for elegant plated desserts.",
    packSize: "4 Litre Tub",
    features: ["Artisan raspberry swirl", "Attractive plated presentation", "Balanced sweet-tart notes"],
    image: "/assets/kwality/bulkpack/Raspberry Ripple 4Ltr.webp"
  },
  {
    id: "fruit-salad-bulk",
    name: "Fruit Salad 4Ltr",
    category: "bulkpack",
    subCategory: "Catering & Banquets",
    tagline: "Tutti Frutti & Mixed Fruit Delight",
    description: "Traditional tutti frutti ice cream studded with candied fruit peel and tropical essence.",
    packSize: "4 Litre Tub",
    features: ["Candied fruit inclusions", "Festive traditional favorite", "Generous catering yield"],
    image: "/assets/kwality/bulkpack/Fruit Salad 4Ltr.webp"
  },
  {
    id: "strawberry-bulk",
    name: "Strawberry 4Ltr",
    category: "bulkpack",
    subCategory: "Catering & Banquets",
    tagline: "Classic Luscious Strawberry Catering Tub",
    description: "Velvety strawberry ice cream crafted for hotel dessert counters, banquets, and family catering service.",
    packSize: "4 Litre Tub",
    features: ["Bright natural berry profile", "Smooth catering scoopability", "Airtight 4L institutional tub"],
    image: "/assets/kwality/bulkpack/Strawberry 4Ltr.webp"
  },

  // --- HoReCa (Foodservice & Gourmet Parlor Tubs) ---
  {
    id: "horeca-butter-pecan",
    name: "Butter Pecan Gourmet",
    category: "horeca",
    subCategory: "Gourmet Parlor Range",
    tagline: "Roasted Texas Pecans & Brown Butter",
    description: "Slow-roasted pecans folded into rich brown butter sweet cream, formulated specifically for artisan parlors and five-star hospitality.",
    packSize: "Foodservice Tub",
    features: ["Premium roasted pecans", "Brown butter cream base", "Formulated for scoop parlors"],
    image: "/assets/kwality/horeca/butter pecan.webp"
  },
  {
    id: "horeca-salted-caramel",
    name: "Salted Caramel Artisan",
    category: "horeca",
    subCategory: "Gourmet Parlor Range",
    tagline: "Burnt Sugar Caramel & Sea Salt",
    description: "Velvety caramelized sugar blended with pure sea salt crystals, creating the sophisticated profile preferred by modern chefs.",
    packSize: "Foodservice Tub",
    features: ["Handcrafted caramel ribbons", "Sea salt balance", "Premium restaurant dessert quality"],
    image: "/assets/kwality/horeca/salted caramel.webp"
  },
  {
    id: "horeca-pralines-cream",
    name: "Pralines & Cream",
    category: "horeca",
    subCategory: "Gourmet Parlor Range",
    tagline: "Caramelized Nut Praline & Vanilla Swirl",
    description: "Gourmet vanilla cream marbled with rich caramel sauce and crunchy caramelized pecan pralines.",
    packSize: "Foodservice Tub",
    features: ["Crunchy nut pralines", "Caramel swirl", "Luxurious mouthfeel"],
    image: "/assets/kwality/horeca/pralines and cream.webp"
  },
  {
    id: "horeca-mango-sorbet",
    name: "Mango Sorbet (Dairy Free)",
    category: "horeca",
    subCategory: "Artisan Sorbets",
    tagline: "Pure Tropical Fruit Sensation",
    description: "Artisan fruit sorbet crafted from premium ripe mangoes. 100% dairy-free, crisp, and refreshing as a palate cleanser or dessert.",
    packSize: "Foodservice Tub",
    features: ["100% Dairy-Free", "Made with pure fruit pulp", "Chef's palate cleanser choice"],
    image: "/assets/kwality/horeca/mango sorbet.webp"
  },
  {
    id: "horeca-raspberry-sorbet",
    name: "Raspberry Sorbet (Dairy Free)",
    category: "horeca",
    subCategory: "Artisan Sorbets",
    tagline: "Vibrant Wild Raspberry Refreshment",
    description: "Intense, tart wild raspberry puree turned into a crystal-smooth sorbet. Dairy-free and vegan-friendly for fine dining.",
    packSize: "Foodservice Tub",
    features: ["100% Dairy-Free", "Bold natural raspberry flavor", "Fine dining presentation"],
    image: "/assets/kwality/horeca/raspberry sorbet.webp"
  },
  {
    id: "horeca-strawberry-cheesecake",
    name: "Strawberry Cheesecake",
    category: "horeca",
    subCategory: "Gourmet Parlor Range",
    tagline: "Cultured Cream Cheese & Graham Crust",
    description: "Authentic New York cheesecake flavored ice cream swirled with real strawberry preserves and buttered graham crust crumbs.",
    packSize: "Foodservice Tub",
    features: ["Cultured cream cheese base", "Strawberry swirl", "Graham cracker crust crumble"],
    image: "/assets/kwality/horeca/strawberry cheesecake.webp"
  },
  {
    id: "horeca-chocolate-hazelnut",
    name: "Chocolate Hazelnut",
    category: "horeca",
    subCategory: "Gourmet Parlor Range",
    tagline: "Italian Roasted Hazelnut & Cocoa",
    description: "Dark chocolate ice cream blended with roasted hazelnut praline paste, reminiscent of classic European gianduja.",
    packSize: "Foodservice Tub",
    features: ["Roasted hazelnut paste", "Rich European cocoa", "Artisan parlor standard"],
    image: "/assets/kwality/horeca/chocolate hazelnut.webp"
  },
  {
    id: "horeca-triple-chocolate",
    name: "Triple Chocolate Gourmet",
    category: "horeca",
    subCategory: "Gourmet Parlor Range",
    tagline: "Dark, Milk & White Chocolate Melange",
    description: "Multi-layered chocolate experience combining dark chocolate ice cream, milk chocolate swirls, and white chocolate flakes.",
    packSize: "Foodservice Tub",
    features: ["3 distinct chocolate profiles", "Belgian cocoa notes", "Chef's specialty"],
    image: "/assets/kwality/horeca/triple chocolate.webp"
  },
  {
    id: "horeca-classic-vanilla",
    name: "Classic Vanilla Bean",
    category: "horeca",
    subCategory: "Gourmet Parlor Range",
    tagline: "Silky Foodservice Vanilla Base",
    description: "Rich, creamy vanilla ice cream formulated for scoop parlors, plated desserts, and signature sundaes.",
    packSize: "Foodservice Tub",
    features: ["High overrun stability", "Essential chef pairing base", "Pure dairy creaminess"],
    image: "/assets/kwality/horeca/vanilla.webp"
  },
  {
    id: "horeca-classic-chocolate",
    name: "Rich Cocoa Chocolate",
    category: "horeca",
    subCategory: "Gourmet Parlor Range",
    tagline: "Deep Cocoa Parlor Favorite",
    description: "Velvety chocolate parlor tub crafted for fine dining menus, milkshakes, and gourmet scoop displays.",
    packSize: "Foodservice Tub",
    features: ["Rich cocoa depth", "Clean scoop release", "Hospitality standard"],
    image: "/assets/kwality/horeca/chocolate.webp"
  },
  {
    id: "horeca-cookies-cream",
    name: "Cookies N' Cream Parlor",
    category: "horeca",
    subCategory: "Gourmet Parlor Range",
    tagline: "Crushed Cocoa Cookies in Sweet Cream",
    description: "Sweet cream ice cream folded with generous dark cookie crumbles for specialty scoop counters.",
    packSize: "Foodservice Tub",
    features: ["Crunchy cookie inclusions", "High parlor demand", "Consistent scoop distribution"],
    image: "/assets/kwality/horeca/cookies n cream.webp"
  },
  {
    id: "horeca-classic-strawberry",
    name: "Classic Strawberry Parlor",
    category: "horeca",
    subCategory: "Gourmet Parlor Range",
    tagline: "Vibrant Berry Cream Tub",
    description: "Smooth dairy strawberry ice cream tailored for foodservice dessert bars and parlor showcases.",
    packSize: "Foodservice Tub",
    features: ["Fruity cream finish", "Vibrant parlor presentation", "Consistent scoop texture"],
    image: "/assets/kwality/horeca/strawberry.webp"
  },

  // --- Food Products: Paneer, Veg, Rice & Beverages ---
  {
    id: "kwality-fresh-paneer",
    name: "Kwality Malai Paneer (Fresh & Frozen)",
    category: "food",
    subCategory: "Dairy Foods",
    tagline: "First in UAE to Launch Paneer in 1998",
    description: "Pioneering packaged paneer in the UAE since 1998. Crafted from pure cow's milk with no artificial binders, available in Fresh Malai Paneer (200g) and Frozen Malai Paneer (200g & 1kg).",
    packSize: "200g & 1kg",
    features: ["1st paneer brand in UAE (1998)", "Pure cow's milk, super soft texture", "Available in Fresh & Frozen formats", "100% Vegetarian"],
    image: "/assets/kwality/recovered/foods/frozen-malai-paneer.webp"
  },
  {
    id: "kwality-paneer-tikka",
    name: "Kwality Paneer Tikka & Fried Paneer",
    category: "food",
    subCategory: "Dairy Foods",
    tagline: "Ready-to-Cook & Pre-Marinated Varieties",
    description: "Pre-seasoned BBQ Paneer Tikka and golden Fried Malai Paneer prepared for effortless home entertaining and foodservice appetizers.",
    packSize: "200g Pack",
    features: ["Pre-marinated BBQ spice blend", "Ready to grill or cook", "Soft Malai Paneer core"],
    image: "/assets/kwality/recovered/foods/paneer-tikka.webp"
  },
  {
    id: "kwality-frozen-vegetables",
    name: "Kwality IQF Mixed Vegetables",
    category: "food",
    subCategory: "Frozen Foods",
    tagline: "Farm Freshness Locked In — Ready to Cook",
    description: "Individually Quick Frozen (IQF) mixed vegetables combining tender green peas, sweet corn, carrots, and green beans with no preservatives.",
    packSize: "400g & 900g",
    features: ["IQF flash-freezing technology", "Ready to cook", "No preservatives added"],
    image: "/assets/kwality/recovered/foods/mixed-vegetables.webp"
  },
  {
    id: "kwality-green-peas-corn",
    name: "Kwality IQF Green Peas & Sweet Corn",
    category: "food",
    subCategory: "Frozen Foods",
    tagline: "Picked at Peak Harvest Sweetness",
    description: "Tender IQF Green Peas and golden Sweet Corn selected under our frozen vegetables range for consistent year-round kitchen quality.",
    packSize: "400g & Catering Packs",
    features: ["Naturally sweet tender kernels & peas", "Flash-frozen freshness", "Zero artificial additives"],
    image: "/assets/kwality/recovered/foods/green-peas.webp"
  },
  {
    id: "kwality-basmati-rice",
    name: "Kwality Finest Selection Basmati Rice",
    category: "food",
    subCategory: "Staples & Grains",
    tagline: "Aged Long-Grain Heritage Rice",
    description: "Launched in 2015 to serve UAE & GCC households and caterers. Naturally aromatic, aged extra-long grain basmati rice available in 1kg, 2kg, 5kg, 20kg, and 38kg formats.",
    packSize: "1kg, 2kg, 5kg, 20kg & 38kg",
    features: ["Naturally aromatic long grain", "Aged for optimal elongation", "Retail & catering sacks available"],
    image: "/assets/kwality/recovered/foods/basmati-rice-2kg.webp"
  },
  {
    id: "kwality-badam-saffron-drinks",
    name: "Badam & Saffron Dairy Beverages",
    category: "food",
    subCategory: "Beverages",
    tagline: "Pure Cow's Milk With Almond Pieces & Saffron",
    description: "Launched in 2018 in the UAE. Delicious & healthy traditional Indian Badam Drink with real almond pieces and Saffron Drink in 200ml cans.",
    packSize: "200ml Can",
    features: ["Made with pure cow's milk", "Real almond pieces & saffron notes", "Ready-to-drink chilled refreshment"],
    image: "/assets/kwality/recovered/foods/badam-drink-can.webp"
  },
  {
    id: "kwality-mango-juice",
    name: "Kwality Fruit Beverages & Juices",
    category: "food",
    subCategory: "Beverages",
    tagline: "Refreshing Tropical Mango & Fruit Drinks",
    description: "Expanded in 2021 across UAE retail outlets, offering refreshing mango and fruit juice beverages crafted for regional tastes.",
    packSize: "Bottles & Cans",
    features: ["Tropical ripe mango profile", "Convenient grab-and-go format", "UAE retail availability"],
    image: "/assets/kwality/recovered/foods/mango-juice.webp"
  },

  // --- Private Label & Contract Manufacturing ---
  {
    id: "private-label-capabilities",
    name: "Private Label & Co-Packing Solutions",
    category: "privatelabel",
    subCategory: "Contract Manufacturing",
    tagline: "GCC's Largest Contract Manufacturer Since 1990",
    description: "Full end-to-end contract packaging, custom formulation development, extrusion lines, tub filling, and temperature-controlled logistics for regional retail chains and multinational brands.",
    packSize: "Custom Formats (Impulse to 5L Tubs)",
    features: [
      "Over 30 years of co-packing experience",
      "Strict HACCP and ISO food safety adherence",
      "Warner Bros licensed manufacturing partner",
      "Extensive cold storage and loading infrastructure"
    ],
    image: "/assets/kwality/company/Kwality Logo - White English-01.webp"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Santosh Pai",
    role: "General Manager",
    company: "International Agencies Co Ltd (INTERCOL), Kingdom of Bahrain",
    quote: "We started importing Kwality Ice Cream in the 1960s, but our formal association started in 1970. They have been a reliable long-term supplier of products to INTERCOL in the Kingdom of Bahrain. We are proud to be associated with Kwality as we feel there is a unique bond between us. They have always been supportive & responsive.",
    image: "/assets/kwality/retail/Santosh Pai, General Manager, Intercol.webp"
  },
  {
    name: "John Varghese",
    role: "General Manager",
    company: "Al Seer, Sultanate of Oman",
    quote: "We have been working with Graviss Group & Kwality since 2010 & it gives us immense pleasure to be associated with them. Our relationship has only got stronger by the years & will continue to do so. We wish all the very best and hope to distribute more and more for Kwality products in Oman.",
    image: "/assets/kwality/retail/John Varghese, General Manager, Al Seer.webp"
  },
  {
    name: "V. Gurusamy",
    role: "Transportation Engineer (31 Years with PIC)",
    company: "Pure Ice Cream Co. L.L.C., Sharjah",
    quote: "It's an honour and a privilege to be part of this wonderful company that deeply cares about its employees and customers. During my 31 years of working, I have hardly come across an organisation that values the lives of its employees like Pure Ice Cream. The work environment is collaborative and positive.",
    image: "/assets/kwality/retail/gurusamy1.webp"
  },
  {
    name: "Jacob Sam",
    role: "Territory Manager – Abu Dhabi & Al Ain (22 Years with PIC)",
    company: "Pure Ice Cream Co. L.L.C., UAE",
    quote: "I have been employed with Pure Ice Creams for the last 22 years. The one thing that keeps Pure Ice Cream special is that the management considers its employees as family. I feel very proud and fortunate to be part of the company's growth over the years.",
    image: "/assets/kwality/retail/jacob1.webp"
  },
  {
    name: "Sushil Mathur",
    role: "Territory Manager – Northern Emirates (41 Years with PIC)",
    company: "Pure Ice Cream Co. L.L.C., UAE",
    quote: "Having spent 41 years in the organization I can proudly say I have grown right alongside PIC. One could say I have found not just decades of experience, but also friendship and a sense of family in this team. Proud to be in PIC.",
    image: "/assets/kwality/retail/suhil.webp"
  },
  {
    name: "Ritu Chaturvedi",
    role: "Food Stylist, Blogger & Influencer",
    company: "UAE",
    quote: "As a customer and food stylist, I really appreciate the authentic quality of Kwality products. The paneer is remarkably soft and fresh, rarely found in the UAE, and their heritage ice cream is a staple for our family celebrations.",
    image: "/assets/kwality/retail/ritu.webp"
  },
  {
    name: "Akanksha Baswant",
    role: "Food Blogger & Influencer",
    company: "UAE",
    quote: "We as a family always struggled to make a perfect BBQ for our vegetarian friends. I would personally vouch for the taste and quality of the pre-marinated paneer. It was perfectly seasoned and we look forward to more collaborations.",
    image: "/assets/kwality/retail/akanksha.webp"
  },
  {
    name: "Raju P Joy",
    role: "Logistics Manager (31 Years with PIC)",
    company: "Pure Ice Cream Co. L.L.C., Sharjah",
    quote: "With utmost pride I would like to state that PIC is my home. I joined in 1989 as a completely raw and untrained entry-level Computer Operator and immeasurable training and guidance has moulded me to the current position of Logistics Manager.",
    image: "/assets/kwality/retail/Raju.webp"
  }
];

export const GALLERY_ITEMS = [
  { title: "Gulf Food Exhibition 2020", year: "2020", category: "Gulfood", img: "/assets/kwality/gallery/Gulf Food 2020.webp" },
  { title: "Gulf Food Exhibition 2019", year: "2019", category: "Gulfood", img: "/assets/kwality/gallery/Gulf Food 2019.webp" },
  { title: "Gulf Food Exhibition 2018", year: "2018", category: "Gulfood", img: "/assets/kwality/gallery/Gulf Food 2018.webp" },
  { title: "Gulf Food Exhibition 2017", year: "2017", category: "Gulfood", img: "/assets/kwality/gallery/Gulf Food 2017.webp" },
  { title: "Gulf Food International Showcase", year: "2016", category: "Gulfood", img: "/assets/kwality/gallery/Gulf Food 2016.webp" },
  { title: "Gulf Food Dubai Showcase", year: "2015", category: "Gulfood", img: "/assets/kwality/gallery/Gulf Food 2015.webp" },
  { title: "Gulf Food Archive Exhibition", year: "2013", category: "Gulfood", img: "/assets/kwality/gallery/Gulf Food 2013.webp" },
  { title: "Gulfood Trade Pavilion", year: "Exhibition", category: "Gulfood", img: "/assets/kwality/gallery/Gulf Foods-02.webp" },
  { title: "Gulfood Buyer Engagement", year: "Exhibition", category: "Gulfood", img: "/assets/kwality/gallery/Gulf Foods-03.webp" },
  { title: "Pure Ice Cream Outdoor Tasting", year: "Community", category: "Events", img: "/assets/kwality/gallery/Events-01.webp" },
  { title: "Kwality Lawn Activation & Tasting", year: "Activation", category: "Events", img: "/assets/kwality/gallery/Events-02.webp" },
  { title: "Consumer Sampling & Partner Outreach", year: "Activation", category: "Events", img: "/assets/kwality/gallery/Events-04.webp" },
  { title: "Waterfront Consumer Activation", year: "Activation", category: "Events", img: "/assets/kwality/gallery/Events-05.webp" },
  { title: "Campus & Youth Choco Bites Launch", year: "Community", category: "Events", img: "/assets/kwality/gallery/Events-06.webp" },
  { title: "Heritage Cultural Pavilion", year: "Activation", category: "Events", img: "/assets/kwality/gallery/Events-07.webp" },
  { title: "Festive Youth Tasting Moment", year: "Community", category: "Events", img: "/assets/kwality/gallery/Events-08.webp" },
  { title: "Comic-Themed Bar Activation", year: "Activation", category: "Events", img: "/assets/kwality/gallery/Events-09.webp" },
  { title: "Indoor Tasting & Sampling Lounge", year: "Activation", category: "Events", img: "/assets/kwality/gallery/Events-11.webp" },
  { title: "Corporate Sports & Cricket Team", year: "Team Culture", category: "Events", img: "/assets/kwality/gallery/Events-12.webp" },
  { title: "Employee Sports & Wellness Event", year: "Team Culture", category: "Events", img: "/assets/kwality/gallery/Events-13.webp" },
  { title: "Community Sports Festival Showcase", year: "Activation", category: "Events", img: "/assets/kwality/gallery/Events-14.webp" },
  { title: "Cold-Chain Fleet & Community Roadshow", year: "Operations", category: "Events", img: "/assets/kwality/gallery/Events-17.webp" },
  { title: "Cold-Chain Logistics Fleet Briefing", year: "Sharjah Depot", category: "Events", img: "/assets/kwality/recovered/training/training-05.webp" }
];
