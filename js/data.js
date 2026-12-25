/* image resolver: uses the embedded data-URIs (js/images-*.js) when
   present, otherwise falls back to the images/ folder on disk */
const IMG = n => (window.CA_IMG && window.CA_IMG[n]) || ("images/" + n + ".webp");

/* ============================================================
   js/data.js — single source of truth for all site content.
   Branch data, menus, programmes and copy live here so pages
   stay in sync. Corrections vs the October 2026 concept are
   marked with [FIX] and listed in README.md.
   ============================================================ */

const SITE = {
  name: "Capello Salons & Spa",
  tagline: "Redefine your style",
  instagram: "https://www.instagram.com/capellosalonsindia/",
  facebook: "https://www.facebook.com/CapelloSalons",
  // [FIX] Official central lines & email, published on capellosalonacademy.com —
  // the concept site never showed them anywhere.
  centralPhones: ["+91 98209 93881", "+91 70309 54802"],
  centralPhoneRaw: "919820993881",
  email: "capello.ho@gmail.com",
  city: "Nagpur, Maharashtra 440010",
  careers: "+91 80075 67804 / 05",
  careersRaw: "918007567804",
  academyPhone: "+91 70309 54802", // [FIX] verified via @capello.academy bio (was the Trimurti Nagar DINGG number)
  academyPhoneRaw: "917030954802",
  salonsNagpur: 11, // [FIX] 8 salons + 3 Reserve (was 10 — Shivaji Nagar closed, Jaripatka & Ram Nagar added)
  salonsTotal: 12,  // [FIX] including Gadchiroli (was 11)
};

/* ---------- BRANCHES ----------
   Corrections vs concept (Oct 2026 → Dec 2026):
   [FIX1] Shivaji Nagar removed — JustDial lists the address as "Closed Down".
          Its premium format moved to Ram Nagar in November 2026.
   [FIX2] Capello Reserve — Ram Nagar added (opened Nov 2026, official launch posts).
   [FIX3] Capello Salon — Jaripatka (Ginger Square) added — trading since ~2018,
          missing from the concept entirely.
   [FIX4] Hudkeshwar now carries its verified phone (+91 96738 24777).
   [FIX5] Eternity Mall rating re-verified (4.3 · 2,189 JustDial reviews, Dec 2026)
          and carries the official central line.
   ratingAsOf records the month each rating was noted.                      */
const BRANCHES = [
  {
    slug: "eternity-mall",
    name: "Capello Salons & Spa",
    displayName: "Eternity Mall (Flagship)",
    format: "standard",
    city: "Nagpur",
    locality: "Eternity Mall, Variety Chowk",
    address: "Casa 1, Eternity Mall, Variety Chowk, Nagpur",
    addressNote: "Inside Eternity Mall (Casa 1)",
    phone: "919820993881",
    phoneDisplay: "+91 98209 93881",
    phoneNote: "Central line, as published on capellosalonacademy.com", // [FIX5]
    hours: "11:00 am – 9:00 pm",
    hoursNote: "Mall hours; last appointments vary by service",
    rating: 4.3,
    reviewCount: 2189,
    ratingAsOf: "Dec 2026", // [FIX5]
    bookingKind: "enquiry",
    image: IMG("branch-eternity"),
    established: 2015,
    note: "The flagship where it all began in 2015 — the full Capello menu, end to end.",
    features: ["Full menu flagship", "Hair · Skin · Nail · Makeup · Spa", "Mall parking", "Unisex"],
  },
  {
    slug: "trimurti-nagar",
    name: "Capello Salon — Trimurti Nagar",
    format: "standard",
    city: "Nagpur",
    locality: "Trimurti Nagar, Ring Road",
    address: "P No 175, G-Floor, Mahalaxmi Apartment, Trimurti Nagar, Ring Road, Nagpur 440022",
    addressNote: "Opposite Dharampeth Mahila Nagrik Bank",
    phone: "919607793777",
    phoneDisplay: "+91 96077 93777",
    hours: null,
    rating: 4.7,
    reviewCount: 720,
    ratingAsOf: "Oct 2026",
    bookingUrl: "https://dingg.app/booking/capello-salon-trimurti-nagar-",
    bookingKind: "dingg",
    image: IMG("branch-corridor"),
    note: "The highest-rated Capello in Nagpur, with live online booking on DINGG.",
    features: ["Live online booking", "Hair · Skin · Nails", "Unisex"],
  },
  {
    slug: "vr-nagpur-reserve",
    name: "Capello Reserve — VR Nagpur",
    format: "reserve",
    city: "Nagpur",
    locality: "VR Nagpur, Medical Square",
    address: "Second Floor, VR Nagpur, Medical Square, Rambagh Layout, Untkhana, Nagpur 440003",
    addressNote: "Inside VR Nagpur mall",
    phone: "917798888007",
    phoneDisplay: "+91 77988 88007",
    hours: "11:00 am – 10:00 pm",
    hoursNote: "Follows VR Nagpur mall hours",
    rating: null,
    reviewCount: null,
    bookingKind: "call",
    image: IMG("reserve-interior"),
    note: "Capello's premium format — quieter rooms, elevated rituals, unhurried service.",
    features: ["Premium format", "Luxury styling suites", "Mall parking", "Unisex"],
  },
  {
    slug: "wardhaman-nagar-reserve",
    name: "Capello Reserve — Wardhaman Nagar",
    format: "reserve",
    city: "Nagpur",
    locality: "Wardhaman Nagar",
    address: "Wardhaman Nagar, Nagpur",
    addressNote: "Exact address on request",
    phone: "917420910660",
    phoneDisplay: "+91 74209 10660",
    hours: null,
    rating: null,
    reviewCount: null,
    bookingKind: "call",
    image: IMG("black-rose"),
    note: "The Reserve address for East Nagpur.",
    features: ["Premium format", "Luxury styling suites", "Unisex"],
  },
  {
    slug: "ram-nagar-reserve",
    name: "Capello Reserve — Ram Nagar",
    format: "reserve",
    city: "Nagpur",
    locality: "Ram Nagar, West Nagpur",
    address: "Ram Nagar, West Nagpur — near Lokmanya Metro Station, Nagpur",
    addressNote: "Moved and upgraded from Shivaji Nagar, November 2026", // [FIX2]
    phone: "919607499777",
    phoneDisplay: "+91 96074 99777",
    hours: null,
    rating: null,
    reviewCount: null,
    bookingKind: "call",
    image: IMG("nails-red"),
    established: 2026,
    note: "The Reserve format's newest home — launched November 2026 with spa-bath rooms.",
    features: ["New — Nov 2026", "Premium format", "Luxury styling suites", "Spa bath rooms"],
  },
  {
    slug: "manish-nagar",
    name: "Capello Salon — Manish Nagar",
    format: "standard",
    city: "Nagpur",
    locality: "Manish Nagar, Somalwada",
    address: "Near UCO Bank (Somalwada Branch), Manish Nagar, Nagpur",
    addressNote: null,
    phone: null,
    phoneDisplay: null,
    hours: "10:00 am – 8:00 pm",
    rating: 4.2,
    reviewCount: 1514,
    ratingAsOf: "Oct 2026",
    bookingKind: "enquiry",
    image: IMG("interior-stations"),
    features: ["Hair · Skin · Nails · Makeup", "Unisex"],
  },
  {
    slug: "nandanvan",
    name: "Capello Salon — Nandanvan",
    format: "standard",
    city: "Nagpur",
    locality: "Nandanvan, C.A. Road",
    address: "J.K. Complex, C.A. Road, near Shravan Hospital, Nandanvan Colony, Nagpur 440024",
    addressNote: null,
    phone: null,
    phoneDisplay: null,
    hours: null,
    rating: 4.5,
    reviewCount: 675,
    ratingAsOf: "Oct 2026",
    bookingKind: "enquiry",
    image: IMG("branch-pedicure"),
    features: ["Hair · Skin · Spa", "Unisex"],
  },
  {
    slug: "empress-mall",
    name: "Capello Salon — Empress Mall",
    format: "standard",
    city: "Nagpur",
    locality: "Empress Mall, Kingsway",
    address: "Empress Mall, Nagpur",
    addressNote: "Shop number on request",
    phone: null,
    phoneDisplay: null,
    hours: null,
    rating: 4.4,
    reviewCount: 697,
    ratingAsOf: "Oct 2026",
    bookingKind: "enquiry",
    image: IMG("branch-storefront"),
    features: ["Mall location", "Hair · Beauty", "Unisex"],
  },
  {
    slug: "jaripatka",
    name: "Capello Salon — Jaripatka",
    format: "standard",
    city: "Nagpur",
    locality: "Ginger Mall, Jaripatka",
    address: "Shop F2, 1st Floor, Ginger Square, Jaripatka, Nagpur 440014",
    addressNote: "Inside Ginger Square Mall", // [FIX3]
    phone: "919607016777",
    phoneDisplay: "+91 96070 16777",
    hours: "10:00 am – 8:00 pm",
    rating: 4.4,
    reviewCount: 45,
    ratingSource: "Magicpin",
    ratingAsOf: "Dec 2026",
    bookingKind: "call",
    image: IMG("branch-event"),
    established: 2018,
    note: "North Nagpur's Capello inside Ginger Square — part of the network since 2018.",
    features: ["North Nagpur", "Hair · Skin · Nail · Makeup", "Mall location", "Unisex"],
  },
  {
    slug: "hudkeshwar",
    name: "Capello Salon — Hudkeshwar",
    format: "standard",
    city: "Nagpur",
    locality: "Hudkeshwar Road",
    address: "1st Floor, Nasre Sabhagruha, 40 Dubey Nagar, Hudkeshwar Road, Nagpur 440034",
    addressNote: null,
    phone: "919673824777",
    phoneDisplay: "+91 96738 24777", // [FIX4]
    hours: null,
    rating: null,
    reviewCount: null,
    bookingKind: "call",
    image: IMG("branch-purple"),
    established: 2026,
    note: "Our newest address, opened May 2026 — the same Capello craft, South-East Nagpur.",
    features: ["Newest branch", "Premium hair work", "Unisex"],
  },
  {
    slug: "besa",
    name: "Capello Salon — Besa",
    format: "standard",
    city: "Nagpur",
    locality: "Besa Road",
    address: "Besa Road, Nagpur",
    addressNote: "Near UCO Bank",
    phone: "919326876932",
    phoneDisplay: "+91 93268 76932",
    hours: "10:00 am onwards",
    rating: 4,
    reviewCount: 1500,
    ratingAsOf: "Oct 2026",
    bookingKind: "call",
    image: IMG("hair-waves"),
    features: ["Neighbourhood favourite", "Hair · Beauty", "Unisex"],
  },
  {
    slug: "gadchiroli",
    name: "Capello Salon — Gadchiroli",
    format: "standard",
    city: "Gadchiroli",
    locality: "Gadchiroli, MH",
    address: "Gadchiroli, Maharashtra",
    addressNote: "Exact address on request",
    phone: "919371978777",
    phoneDisplay: "+91 93719 78777",
    hours: null,
    rating: null,
    reviewCount: null,
    bookingKind: "call",
    image: IMG("branch-event"),
    established: 2026,
    note: "Capello beyond Nagpur — carrying the brand into the Vidarbha heartland.",
    features: ["First outside Nagpur", "Hair · Beauty", "Unisex"],
  },
];

/* [FIX1] Removed from the concept: Shivaji Nagar (Cement Road) —
   JustDial lists this address as "Closed Down". The premium format that
   operated there now lives at Capello Reserve — Ram Nagar (Nov 2026). */

const ACADEMY = {
  slug: "academy-gokulpeth",
  name: "Capello Salon Academy",
  format: "academy",
  city: "Nagpur",
  locality: "Gokulpeth",
  address: "Lotus Plaza Building, Gokulpeth, Nagpur", // [FIX] campus address from official admission posts
  addressNote: "Training campus",
  phoneDisplay: SITE.academyPhone,
  phone: SITE.academyPhoneRaw,
  hours: "Admission desk 10:00 am – 5:00 pm",
  rating: 4.6,
  reviewCount: 248,
  ratingAsOf: "Oct 2026",
  image: IMG("academy-team"),
  established: 2016,
  note: "Training the next generation of beauty professionals since 2016.",
  features: ["Professional courses", "Hair · Skin · Makeup · Nail", "Hands-on floor training"],
};

const ALL_LOCATIONS = [...BRANCHES, ACADEMY];

/* ---------- SERVICES (Eternity Mall flagship menu, captured Oct 2026 —
   re-checked Dec 2026; unchanged) ---------- */
const SERVICES = [
  { id: "hair", title: "Cut & Style", blurb: "Cuts that grow out well, finishes that hold — built around your hair's natural fall.", image: IMG("hair-waves"), items: [
    { name: "Haircut — Women", price: 200, duration: "25–30 min" },
    { name: "Haircut — Men", price: 250, duration: "20–45 min" },
    { name: "Wash + Cut + Style", price: 400, duration: "25 min" },
    { name: "Keramelon Wash + Cut + Style", price: 500, duration: "30 min", note: "with our in-house care wash" },
    { name: "Blow-dry / Thermal Styling", price: 200, duration: "25–30 min" },
    { name: "Hair Do's — occasion styling", price: 1000, duration: "30 min" },
    { name: "Baby cut", price: 200, duration: "25 min" },
  ]},
  { id: "colour", title: "Colour", blurb: "Ammonia and ammonia-free global colour, touch-ups and highlights — matched to skin tone first.", image: IMG("academy-colour"), items: [
    { name: "Global Colour — Women", price: 2500, duration: "40 min", note: "ammonia-free from ₹1,300" },
    { name: "Global Colour — Men", price: 800, duration: "40 min", note: "ammonia-free from ₹599" },
    { name: "Root Touch-Up", price: 1300, duration: "40 min" },
    { name: "Highlighting / Streaking", price: 600, duration: "40 min", note: "from; global highlighting ₹4,000" },
    { name: "Beard / Moustache Colour", price: 300, duration: "30 min" },
  ]},
  { id: "treatments", title: "Treatments & Smoothening", blurb: "Keratin to nanoplastia — every smoothing service starts with a strand assessment.", image: IMG("hair-up"), items: [
    { name: "Hair Keratin — Keramelon", price: 4999, duration: "3h 20m", note: "men's ₹1,999" },
    { name: "Hair Botox — Keramelon", price: 5999, duration: "3h 20m", note: "men's ₹1,999" },
    { name: "Hair Smoothening", price: 5000, duration: "3h 20m" },
    { name: "Hair Rebonding", price: 5000, duration: "4h 40m" },
    { name: "Nanoplastia", price: 5000, duration: "1h 30m" },
    { name: "Copacabana Botox", price: 8000, duration: "2h 30m" },
    { name: "Smartbond Protective Treatment", price: 1499, duration: "40 min" },
    { name: "Olaplex", price: 1500, duration: "20 min" },
  ]},
  { id: "spa", title: "Hair Spa & Scalp", blurb: "Massage-first rituals for stressed scalps — with Brillare, Actiblend and our own Keramelon care.", image: IMG("skin-candle"), items: [
    { name: "Hair Spa — Women", price: 1500, duration: "35 min", note: "from ₹600 at some menus" },
    { name: "Keratin Spa", price: 2000, duration: "30 min" },
    { name: "Head Massage", price: 600, duration: "30 min" },
    { name: "Hair-fall / Dandruff Oil Shots", price: 800, duration: "35 min" },
    { name: "Scalp Advance — Women", price: 1200, duration: "30 min" },
  ]},
  { id: "skin", title: "Skin & Facials", blurb: "From express clean-ups to Skinora treatment facials — prescribed by skin, not by chart.", image: IMG("skin-spa"), items: [
    { name: "Signature Facial", price: 1000, duration: "40 min" },
    { name: "Luxury Facial — Oxyblast", price: 2000, duration: "1 hr", note: "Glovite ₹2,000 · Clariglow ₹2,200" },
    { name: "Skinora Hydra Treatment", price: 4000, duration: "1 hr", note: "butter & coconut milk" },
    { name: "Skinora Radiance Treatment", price: 2000, duration: "1 hr", note: "kakadu & lakadong" },
    { name: "Royal Treatment", price: 3000, duration: "1 hr" },
    { name: "Face Clean-Up", price: 1000, duration: "20 min" },
    { name: "Face D-Tan", price: 600, duration: "20 min" },
    { name: "Body Polishing", price: 6000, duration: "2 hr" },
    { name: "Body D-Tan", price: 5000, duration: "1 hr" },
  ]},
  { id: "hands-feet", title: "Hands & Feet", blurb: "Classic care to advance spa rituals — finished with shaped cuticles and clean colour work.", image: IMG("nails-nude"), items: [
    { name: "Classic Manicure", price: 1000, duration: "35 min" },
    { name: "Advance Manicure", price: 1200, duration: "45 min" },
    { name: "Classic Pedicure", price: 1200, duration: "45 min" },
    { name: "Advance Pedicure", price: 1800, duration: "45 min" },
    { name: "Nail extensions & art", price: null, duration: null, note: "quoted per design" },
  ]},
  { id: "grooming", title: "Men's Grooming", blurb: "Precision beards, clean fades and colour work — quick, sharp, unhurried at the same time.", image: IMG("branch-purple"), items: [
    { name: "Haircut + Beard", price: 450, duration: "30–60 min" },
    { name: "Beard Trim / Shave", price: 200, duration: "25 min" },
    { name: "Beard Colour", price: 400, duration: "30 min", note: "ammonia-free option" },
    { name: "Hair Wash — Men", price: 100, duration: "15 min" },
    { name: "Hair-fall Control Oil Shot", price: 800, duration: "35 min" },
  ]},
  { id: "bridal", title: "Bridal & Occasion", blurb: "Trial-first bridal makeovers — hair, makeup and draping planned weeks before the date.", image: IMG("bridal-portrait"), items: [
    { name: "Bridal Makeup + Hair", price: null, duration: null, note: "packages on consultation" },
    { name: "Engagement / Party Makeup", price: null, duration: null, note: "on consultation" },
    { name: "Bridal trial (hair + makeup)", price: null, duration: null, note: "recommended 3–4 weeks ahead" },
    { name: "Combo packages", price: 1999, duration: "2 hr", note: "Silver ₹1,999 → Platinum ₹9,999" },
  ]},
];

const COMBOS = [
  { id: "silver", name: "Silver", price: 1999, duration: "≈2 hours", suited: "A cut, a wash and a facial reset — the maintenance ritual." },
  { id: "gold", name: "Gold", price: 4999, duration: "≈3 hours", suited: "Hair spa plus luxury facial — walk out rearranged." },
  { id: "diamond", name: "Diamond", price: 7999, duration: "≈3h 40m", suited: "Full hair ritual with premium skin work, end to end." },
  { id: "platinum", name: "Platinum", price: 9999, duration: "≈5 hours", suited: "The complete Capello day — bring a book, leave transformed." },
];

const PROGRAMMES = [
  { id: "beginners-hair", title: "Beginner's Programme — Hair", level: "Foundation", focus: "Cutting · Styling · Care",
    description: "The academy's signature starting point. Fundamentals of sectioning, cutting geometry, wash-care and thermal styling — trained on live salon floors, not dummy heads alone. Historically offered as a three-month programme with a complimentary skin module; current duration and curriculum are shared at admission.",
    verifiedNote: "Three-month format referenced in academy announcements; confirm current intake details on enquiry." },
  { id: "professional-hair", title: "Professional Hair Artistry", level: "Advanced", focus: "Colour · Treatments · Occasion hair",
    description: "For stylists who want salon-ready colour work and chemical-texture confidence — global colour, highlights, keratin and smoothening protocols as performed across Capello branches, plus client consultation craft." },
  { id: "skin-beauty", title: "Skin & Beauty Therapy", level: "Foundation → Advanced", focus: "Facials · Clean-ups · Waxing",
    description: "Skin analysis, facial protocols across luxury ranges, clean-up systems, threading and Rica waxing — the daily toolkit of a working beauty therapist in a premium salon." },
  { id: "makeup-artistry", title: "Makeup Artistry", level: "Foundation → Pro", focus: "Bridal · Occasion · Editorial",
    description: "Base work, eye artistry and draping for Indian skin tones, with dedicated bridal modules — taught by artists who work Capello's real bridal calendar." },
  { id: "nail-technology", title: "Nail Technology", level: "Specialist", focus: "Manicure · Extensions · Art",
    description: "From classic manicure discipline to extension structure and art — a focused track for the fastest-growing corner of the beauty industry." },
];

/* [FIX] Official course board from capellosalonacademy.com (verified Dec 2026)
   — shown on the academy page as an addition to the five tracks. */
const OFFICIAL_COURSES = [
  "Advance Makeup", "Master Degree — Hair | Makeup | Skin", "Advance Hair", "Advance Skin",
  "ARTH Course — by L'Oréal Professionnel", "Crash Course — Hair | Makeup | Skin", "Nail Art",
];

const KERAMELON = [
  { tag: "Cleanse", title: "Kera-Plastia Shampoo",
    copy: "The everyday wash for treated and coloured hair. Vanilla-scented, sulphate-free and paraben-free — built to protect keratin and smoothening work between salon visits.",
    meta: "Listed on Amazon.in (Keramelon Kera-Plastia Shampoo)",
    price: "₹1,520 on Amazon.in", // [FIX] verified listing, Dec 2026
    image: IMG("product-dark") },
  { tag: "Treat", title: "Keratin Care Duo",
    copy: "Shampoo and conditioner engineered around Capello's most-booked service — the keratin ritual. Breakage control, frizz reduction and lasting shine for chemically-treated hair.",
    meta: "Keramelon Keratin Shampoo 300 ml & Conditioner — sold on Amazon.in / Amazon.ae",
    image: IMG("product-duo") },
  { tag: "Maintain", title: "Salon Rituals Range",
    copy: "The same in-house care our stylists use at the backwash — Keramelon washes and masks, stocked at every Capello outlet. Ask your stylist which formula your hair needs.",
    meta: "Sold across Capello outlets; see @keramelon.care",
    image: IMG("product-shelf") },
];

/* enquiry desks → WhatsApp numbers (wa.me) */
const DESKS = {
  "Salon appointment or service": SITE.centralPhoneRaw,
  "Academy & courses": SITE.academyPhoneRaw,
  "Keramelon / products": SITE.centralPhoneRaw,
  "Business / partnership": SITE.centralPhoneRaw,
  "Something else": SITE.centralPhoneRaw,
};

const MARQUEE_WORDS = ["hair", "skin", "nail", "makeup", "spa", "academy", "reserve", "keramelon"];
