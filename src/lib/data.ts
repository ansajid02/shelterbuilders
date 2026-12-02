import { IMG } from "./images";

/* ------------------------------------------------------------------ */
/*  Brand                                                              */
/* ------------------------------------------------------------------ */

const WA = "919145555559";

export const SITE = {
  name: "Shelter Group",
  short: "Shelter",
  tagline: "Premium homes in Navi Mumbai · Since 1999",
  email: "info@shelterbuilders.co.in",
  phone: "+91 91455 55559",
  phoneHref: "tel:+919145555559",
  phone2: "+91 91455 55558",
  phone2Href: "tel:+919145555558",
  whatsapp: `https://wa.me/${WA}?text=${encodeURIComponent("Hi, I'm interested in Shelter Group projects. Please share more details.")}`,
  web: "shelterbuilders.co.in",
  city: "Navi Mumbai, Maharashtra",
  since: 1999,
  years: "27+",
  announcements: [
    "New launch — Shelter One, Taloja Phase 2",
    "Shelter Riverside — ready possession in Sector 14, Taloja",
    "MahaRERA registered · PM1270002600406",
    "Since 1999 · 1,200+ units built · 100% on-time",
  ],
  nav: [
    { label: "About", href: "/about" },
    { label: "Shelter One", href: "/projects/shelter-one" },
    { label: "Riverside", href: "/projects/shelter-riverside" },
    { label: "Projects", href: "/projects", mega: true },
    { label: "Contact", href: "/contact" },
  ],
  megaNote: "Sixteen-plus projects across Taloja, Kharghar, Seawoods, Nerul, Ulwe and Ghansoli since 1999.",
  megaLinks: [
    { label: "All projects", href: "/projects" },
    { label: "Book a site visit", href: "/contact" },
    { label: "Riverside brochure", href: "/docs/shelter-riverside-brochure.pdf" },
    { label: "Questions", href: "/faq" },
  ],
  disclaimer: "All images are artist impressions. Prices & availability subject to change. Please contact our sales team for the latest details.",
};

export const waLink = (text: string) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

/* ------------------------------------------------------------------ */
/*  Areas (the Navi Mumbai nodes we build in)                          */
/* ------------------------------------------------------------------ */

export type Area = {
  slug: string;
  name: string;
  match: string[];
  line: string;
  intro: string;
  img: string;
};

export const areas: Area[] = [
  {
    slug: "taloja",
    name: "Taloja",
    match: ["Taloja"],
    line: "our home node — from Sector 2 to Phase 2",
    intro: "Shelter One, Shelter Riverside and five delivered buildings. Taloja railway station, Pendhar Metro and NH48 are all minutes away.",
    img: IMG.riverside,
  },
  {
    slug: "kharghar",
    name: "Kharghar",
    match: ["Kharghar"],
    line: "five buildings in Sectors 8 and 10",
    intro: "Shelter Park, Empire, Residency, Complex and Paradise — close to Kharghar station, Central Park, schools and markets.",
    img: IMG.park,
  },
  {
    slug: "seawoods",
    name: "Seawoods",
    match: ["Seawoods"],
    line: "Sectors 42 and 50, by the station and the mall",
    intro: "Shelter Arcade, Cottage and Plaza — near Seawoods Darave station and Seawoods Grand Central.",
    img: IMG.plaza,
  },
  {
    slug: "nerul-ulwe-ghansoli",
    name: "Nerul · Ulwe · Ghansoli",
    match: ["Nerul", "Ulwe", "Ghansoli"],
    line: "homes near the stations, the MIDC and the new airport",
    intro: "Shelter CHS in Nerul, Shelter Avenue in Ulwe and Shelter Home in Ghansoli — each a short walk from the railway station.",
    img: IMG.avenue,
  },
];

/* ------------------------------------------------------------------ */
/*  Projects                                                           */
/* ------------------------------------------------------------------ */

export type Stage = "ongoing" | "ready" | "delivered";

export type Conn = { g: string; items: [string, string][] };

export type Project = {
  slug: string;
  name: string;
  stage: Stage;
  status: string;
  area: string; // node, e.g. "Taloja"
  address: string;
  configs: string[];
  structure: string;
  line: string;
  desc: string;
  points: string[];
  specs: [string, string][];
  images: string[];
  captions?: string[];
  amenities?: string[];
  connectivity?: Conn[];
  rera?: string;
  units?: number;
  brochure?: string;
  map?: string;
  tag?: string;
};

export const projects: Project[] = [
  {
    slug: "shelter-one",
    name: "Shelter One",
    stage: "ongoing",
    status: "New Launch",
    tag: "New Launch",
    area: "Taloja",
    address: "Taloja Phase 2, Navi Mumbai 410208",
    configs: ["1 BHK", "2 BHK"],
    structure: "G+21 floors · Wing A & B",
    line: "Premium 1 & 2 BHK residences with 50% open space and resort-style amenities.",
    desc: "A landmark residential project offering premium 1 BHK & 2 BHK homes in one of Navi Mumbai’s fastest growing corridors, with 50% open landscaped spaces. Now accepting bookings.",
    points: ["1 BHK & 2 BHK homes", "21+ floors across Wing A & Wing B", "50% of the total area kept as open space", "Walking distance to Pendhar Metro (Phase II)"],
    specs: [
      ["Project name", "Shelter One"],
      ["Configuration", "1 BHK & 2 BHK"],
      ["Location", "Taloja Phase 2"],
      ["Open space", "50% of total area"],
      ["Developer", "Shelter Group"],
      ["Status", "New Launch"],
      ["Wings", "Wing A & Wing B"],
      ["MahaRERA No.", "PM1270002600406"],
    ],
    images: [IMG.evening, IMG.day, IMG.aerial, IMG.front, IMG.aerialRight, IMG.ground, IMG.podium, IMG.pool, IMG.gazebo],
    captions: ["Evening render", "Day view", "Aerial view", "Front elevation", "Aerial — right wing", "Ground level", "Podium garden", "Swimming pool", "Gazebo & landscaping"],
    amenities: [
      "Swimming Pool + Kids Pool",
      "Equipped Gymnasium",
      "Landscaped Garden",
      "Club House + Indoor Games",
      "Children’s Play Park",
      "Jogging Track",
      "Multi-Turf",
      "CCTV Surveillance",
      "Power Backup",
      "Video Door Phone",
      "Ample Parking",
      "50% Open Space",
    ],
    connectivity: [
      { g: "Transport", items: [["Taloja Railway Stn", "5 min"], ["Pendhar Metro (Ph-II)", "Walking"], ["Kharghar Station", "15 min"], ["NH48 Highway", "3 min"], ["Mumbai-Pune Expressway", "10 min"], ["Navi Mumbai Airport", "20 min"]] },
      { g: "Healthcare", items: [["Rana NX Hospital", "5 min"], ["Apex Hospital", "5 min"], ["Tata Memorial", "10 min"], ["MGM Kalamboli", "15 min"], ["Apollo Hospital", "25 min"]] },
      { g: "Education", items: [["DAV International", "10 min"], ["Apeejay School", "10 min"], ["Ryan International", "15 min"], ["NMIMS Campus", "10 min"], ["DY Patil University", "20 min"]] },
      { g: "Shopping", items: [["D-Mart Hypermarket", "10 min"], ["Central Park", "10 min"], ["Orion Mall Panvel", "20 min"], ["Seawoods Grand Central", "25 min"], ["Inorbit Mall", "30 min"]] },
    ],
    rera: "PM1270002600406",
    map: "https://maps.app.goo.gl/SVWp6ekKFnuGV7Be9",
  },
  {
    slug: "shelter-riverside",
    name: "Shelter Riverside",
    stage: "ready",
    status: "Ready Possession",
    tag: "Ready to move",
    area: "Taloja",
    address: "Plot 114, 115 & 116, Sector 14, Taloja, Navi Mumbai",
    configs: ["1 BHK", "2 BHK", "3 BHK", "Shops"],
    structure: "G+15 twin towers · Wings A & B",
    line: "Luxury homes by the river — G+15 twin towers, ready possession, metro 400m away.",
    desc: "A landmark residential-cum-commercial project in Sector 14, Taloja — ideally positioned on a 20-metre wide corner plot alongside the Taloja River. The twin G+15 towers have a unique advantage: 50% of all flats directly face the riverside, offering serene, unobstructed water views. With high-speed branded elevators and a generous 2nd-floor landscaped podium garden, Riverside sets a new benchmark for affordable luxury in Navi Mumbai.",
    points: ["50% of all flats face the river", "Corner plot on a 20m wide road", "Pendhar Metro station about 400m away", "High-speed branded elevators"],
    specs: [
      ["Project type", "Residential-cum-Commercial"],
      ["Structure", "G+15 Towers (Wings A & B)"],
      ["Configuration", "Shops, 1 BHK, 2 BHK, 3 BHK"],
      ["Site area", "1.5 Acres · 195 Units"],
      ["Plot location", "Corner plot, 20m wide road"],
      ["Riverside facing", "50% of all flats"],
      ["Parking", "Ground & 1st floor podium"],
      ["Garden", "Landscaped on 2nd floor podium"],
      ["RERA", "P52000012021"],
    ],
    images: [IMG.riverside, IMG.riversideAmen],
    captions: ["Shelter Riverside", "Amenity spaces"],
    amenities: [
      "Swimming Pool + Kids Pool",
      "Jogging Track",
      "Party Lawn",
      "Gymnasium",
      "Landscaped Garden (2nd Floor Podium)",
      "Skating Area",
      "Badminton Court",
      "Amphi Theatre",
      "Children Play Area",
      "Indoor Games",
      "Senior Citizen Area",
      "Video Door Phone",
    ],
    connectivity: [
      { g: "Rail & Metro", items: [["Taloja Railway Station", "5 min"], ["Pendhar Metro Station", "400m walk"], ["CBD Belapur", "15 min"]] },
      { g: "Road", items: [["NH48 Highway", "3 min"], ["Mumbai-Pune Expressway", "10 min"], ["Sion-Panvel Highway", "10 min"]] },
      { g: "Airport & Business", items: [["Navi Mumbai Int’l Airport", "20 min"], ["CBD Belapur", "15 min"], ["Kharghar", "20 min"]] },
      { g: "Nearby", items: [["Radcliffe School", "0.07 km"], ["Apex Multispeciality Hospital", "0.35 km"], ["Axis Bank ATM", "0.31 km"]] },
    ],
    rera: "P52000012021",
    units: 195,
    brochure: "/docs/shelter-riverside-brochure.pdf",
  },
  d("shelter-park", "Shelter Park", "Kharghar", "Sector 10, Kharghar, Navi Mumbai", ["2 BHK"], "G+23 floors · 2 towers", IMG.park, "Near Kharghar Railway Station & Central Park", "154 homes, delivered December 2012", { units: 154, extra: [["Units", "154 homes"], ["Delivered", "Dec 2012"]] }),
  d("shelter-empire", "Shelter Empire", "Kharghar", "Sector 10, Kharghar, Navi Mumbai", ["2 BHK", "3 BHK"], "G+12 floors", IMG.empire, "Sector 10 — prime Kharghar location", "Corner plot, large open area", { rera: "P51800034920" }),
  d("shelter-residency", "Shelter Residency", "Kharghar", "Sector 10, Kharghar, Navi Mumbai", ["1 BHK", "2 BHK"], "G+10 floors · 88 units", IMG.residency, "Sector 10, close to schools & Kharghar node", "Shop-front podium, landscaped compound", { units: 88 }),
  d("shelter-complex", "Shelter Complex", "Kharghar", "Sector 8, Kharghar, Navi Mumbai", ["1 BHK", "2 BHK"], "G+8 floors", IMG.complex, "Sector 8, Kharghar — near market & schools", "Ground floor commercial, podium parking"),
  d("shelter-paradise", "Shelter Paradise", "Kharghar", "Sector 10, Kharghar, Navi Mumbai", ["1 BHK", "2 BHK"], "G+7 floors", IMG.paradise, "Sector 10, Kharghar — prime residential pocket", "Landscaped compound, open parking"),
  d("shelter-corner", "Shelter Corner", "Taloja", "Sector 23, Taloja, Navi Mumbai", ["1 BHK", "2 BHK"], "G+7 floors", IMG.corner, "Sector 23, Taloja — corner plot with shops", "Ground floor retail, open parking, easy highway access"),
  d("shelter-pride", "Shelter Pride", "Taloja", "Taloja, Navi Mumbai", ["1 BHK", "2 BHK"], "G+7 floors", IMG.pride, "Taloja — well-connected residential pocket", "Ground floor retail, open terrace, ample parking"),
  d("shelter-crest", "Shelter Crest", "Taloja", "Sector 2, Taloja, Navi Mumbai", ["1 BHK", "2 BHK"], "G+7 floors", IMG.crest, "Sector 2, Taloja — early Taloja township node", "Ground floor retail, contemporary facade, ample parking", { sold: true }),
  d("shelter-nest", "Shelter Nest", "Taloja", "Sector 2, Taloja, Navi Mumbai", ["1 BHK", "2 BHK"], "G+5 floors", IMG.nest, "Sector 2, Taloja — central township pocket", "Ground floor commercial arcade, white classical facade, secure compound", { sold: true }),
  d("shelter-view", "Shelter View", "Taloja", "Taloja, Navi Mumbai", ["1 BHK", "2 BHK"], "G+7 floors", IMG.placeholder, "Taloja — green township pocket with open surroundings", "Wide-frontage building, landscaped entrance, ample parking", { sold: true }),
  d("shelter-arcade", "Shelter Arcade", "Seawoods", "Sector 42, Seawoods, Navi Mumbai", ["1 BHK", "2 BHK"], "G+8 floors", IMG.arcade, "Sector 42, Seawoods — near Seawoods Darave Railway Station", "Full ground floor arcade & commercial units, prime node location"),
  d("shelter-cottage", "Shelter Cottage", "Seawoods", "Sector 50, Seawoods, Navi Mumbai", ["1 BHK", "2 BHK"], "G+4 floors", IMG.cottage, "Sector 50, Seawoods — quiet residential pocket near Seawoods station", "Compact well-designed homes, gated compound"),
  d("shelter-plaza", "Shelter Plaza", "Seawoods", "Sector 50, Seawoods, Navi Mumbai", ["1 BHK", "2 BHK"], "G+7 floors · 3 wings", IMG.plaza, "Sector 50, Seawoods — near Seawoods Grand Central Mall", "Terracotta-roofed towers, ground floor retail, landscaped podium"),
  d("shelter-chs", "Shelter CHS", "Nerul", "Nerul, Navi Mumbai", ["1 BHK", "2 BHK"], "G+5 floors", IMG.chs, "Nerul node — close to Nerul Railway Station & schools", "Classical European facade, ground floor commercial, gated compound"),
  d("shelter-avenue", "Shelter Avenue", "Ulwe", "Sector 18, Ulwe, Navi Mumbai", ["1 BHK", "2 BHK"], "G+8 floors", IMG.avenue, "Sector 18, Ulwe — near Ulwe Railway Station & upcoming Navi Mumbai International Airport", "Brown brick & white contemporary facade, wide balconies, compact floor plates"),
  d("shelter-home", "Shelter Home", "Ghansoli", "Ghansoli, Navi Mumbai", ["1 BHK", "2 BHK"], "G+4 floors", IMG.ghansoli, "Ghansoli, Navi Mumbai — close to Ghansoli Railway Station & MIDC", "Arched colonial facade in cream & powder blue, ground floor commercial, secure gated compound", { sold: true }),
];

/** Delivered-project builder: keeps the portfolio list short and consistent. */
function d(
  slug: string,
  name: string,
  area: string,
  address: string,
  configs: string[],
  structure: string,
  img: string,
  locality: string,
  features: string,
  o: { rera?: string; units?: number; sold?: boolean; extra?: [string, string][] } = {}
): Project {
  const status = o.sold ? "Fully sold & occupied" : "Delivered";
  return {
    slug,
    name,
    stage: "delivered",
    status,
    tag: o.sold ? "Sold out" : undefined,
    area,
    address,
    configs,
    structure,
    line: `${configs.join(" & ")} homes in ${address.split(",").slice(0, -1).join(",").trim() || area}. ${features}.`,
    desc: `${name} is a ${structure.split("·")[0].trim()} residential building by Shelter Group in ${area}. ${locality}. ${features}.`,
    points: [configs.join(" · "), structure, locality, features],
    specs: [
      ["Location", address],
      ["Configuration", configs.join(" · ")],
      ["Structure", structure],
      ...(o.extra ?? []),
      ...(o.rera ? ([["RERA", o.rera]] as [string, string][]) : []),
      ["Locality", locality],
      ["Features", features],
      ["Status", status],
    ],
    images: [img],
    rera: o.rera,
    units: o.units,
  };
}

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const byStage = (s: Stage) => projects.filter((p) => p.stage === s);
export const byArea = (a: Area) => projects.filter((p) => a.match.includes(p.area));
export const stageLabel: Record<Stage, string> = { ongoing: "Ongoing", ready: "Ready possession", delivered: "Delivered" };
export const catLabel = (p: Project) => `${p.area} · ${p.status}`;

/* ------------------------------------------------------------------ */
/*  Promise, numbers, reviews                                          */
/* ------------------------------------------------------------------ */

export const promises = [
  {
    name: "Taloja",
    text: "Shelter One, Shelter Riverside and five delivered buildings — minutes from Taloja station, Pendhar Metro and NH48.",
    img: IMG.riverside,
  },
  {
    name: "Kharghar",
    text: "Shelter Park, Empire, Residency, Complex and Paradise in Sectors 8 and 10, close to Kharghar station and Central Park.",
    img: IMG.park,
  },
  {
    name: "Seawoods",
    text: "Shelter Arcade, Cottage and Plaza in Sectors 42 and 50 — near Seawoods Darave station and Grand Central mall.",
    img: IMG.plaza,
  },
  {
    name: "Nerul · Ulwe",
    text: "Shelter CHS in Nerul, Shelter Avenue in Ulwe and Shelter Home in Ghansoli — each a short walk from the station.",
    img: IMG.avenue,
  },
];

export const numbers = [
  { k: "Since 1999", n: "27", unit: "+ yrs", label: "building in Navi Mumbai", p: "Quality homes and vibrant communities." },
  { k: "Homes", n: "1,200", unit: "+", label: "units built", p: "From Taloja to Kharghar." },
  { k: "Handover", n: "100", unit: "%", label: "on-time possession", p: "Zero delayed handovers." },
  { k: "Portfolio", n: "16", unit: "+", label: "projects delivered", p: "Across six Navi Mumbai nodes." },
];

export const reviews = [
  {
    q: "Shelter Group delivered our flat on time with exceptional quality. The amenities are exactly as promised — the swimming pool and garden are beautifully maintained.",
    n: "Ramesh & Priya Sharma",
    m: "Shelter Riverside · Taloja",
  },
  {
    q: "From the first site visit to final possession, the team was professional and transparent. Construction quality is excellent and the location is perfect for our family.",
    n: "Santosh Patil",
    m: "Shelter Paradise · Kharghar",
  },
  {
    q: "Best investment decision we made. Connectivity from Taloja improves every year and property values have grown significantly. Highly recommend Shelter Group.",
    n: "Vinod & Sunita Mehta",
    m: "Shelter Riverside · Taloja",
  },
];

/* ------------------------------------------------------------------ */
/*  Enquiry options (same four steps as the current site)              */
/* ------------------------------------------------------------------ */

export const enquiry = {
  projects: ["Shelter One", "Shelter Riverside", "Both", "Not Sure Yet"],
  configs: ["1 BHK", "2 BHK", "3 BHK", "Undecided"],
  budgets: ["Under ₹35L", "₹35L – ₹50L", "₹50L – ₹70L", "₹70L – ₹1Cr", "Above ₹1Cr"],
  timelines: ["Immediately", "Within 3 Months", "Within 6 Months", "Just Exploring"],
};

/* ------------------------------------------------------------------ */
/*  Questions                                                          */
/* ------------------------------------------------------------------ */

export type Faq = { q: string; a: string; topic: string };

export const faqs: Faq[] = [
  { topic: "Shelter One", q: "Where is Shelter One?", a: "Shelter One is in Taloja Phase 2, Navi Mumbai 410208 — about 5 minutes from Taloja railway station, walking distance from Pendhar Metro (Phase II), 3 minutes from NH48 and around 20 minutes from Navi Mumbai International Airport." },
  { topic: "Shelter One", q: "Which homes are available at Shelter One?", a: "Premium 1 BHK and 2 BHK residences across Wing A and Wing B, rising 21+ floors, with 50% of the total area kept as landscaped open space." },
  { topic: "Shelter One", q: "Is Shelter One RERA registered?", a: "Yes. Shelter One is registered with MahaRERA under registration number PM1270002600406. You can verify it on the official MahaRERA portal, maharerait.mahaonline.gov.in." },
  { topic: "Shelter One", q: "What amenities does Shelter One have?", a: "A swimming pool with kids pool, equipped gymnasium, landscaped garden, club house with indoor games, children’s play park, jogging track, multi-turf, CCTV surveillance, power backup, video door phone and ample parking." },
  { topic: "Riverside", q: "Is Shelter Riverside ready to move in?", a: "Yes. Shelter Riverside in Sector 14, Taloja is complete and available for ready possession. It has 195 units across twin G+15 towers on a 1.5-acre corner plot. RERA: P52000012021." },
  { topic: "Riverside", q: "Which configurations does Riverside offer?", a: "1 BHK, 2 BHK and 3 BHK homes, plus shops on the ground floor. Half of all flats face the Taloja River." },
  { topic: "Riverside", q: "How far is the metro from Riverside?", a: "Pendhar Metro station is about 400 metres away — a short walk. Taloja railway station is around 5 minutes and CBD Belapur about 15 minutes." },
  { topic: "Visits", q: "How do I book a site visit?", a: "Fill in the enquiry form, call +91 91455 55559 or +91 91455 55558, or message us on WhatsApp. Our team will call you back to fix a time." },
  { topic: "Visits", q: "Can I get a brochure?", a: "Yes. The Shelter Riverside brochure can be downloaded from its project page. For the Shelter One brochure with floor plans, specifications, location map and pricing guide, send an enquiry and our team will share it." },
  { topic: "About us", q: "How long has Shelter Group been building?", a: "Since 1999. In 27+ years we have built 1,200+ units across 16+ projects in Taloja, Kharghar, Nerul, Seawoods, Ulwe and Ghansoli — with 100% on-time possession." },
  { topic: "About us", q: "Are the project images actual photographs?", a: "All images are artist impressions. Prices and availability are subject to change; please contact our sales team for the latest details." },
];

/* ------------------------------------------------------------------ */
/*  About timeline + legal                                             */
/* ------------------------------------------------------------------ */

export const timeline = [
  { y: "1999", h: "Shelter Group is founded", p: "A Navi Mumbai developer with one goal: quality homes, honest dealings and timely handover.", img: IMG.nest },
  { y: "2012", h: "Shelter Park, Kharghar", p: "Two G+23 towers and 154 homes near Kharghar station and Central Park, delivered in December 2012.", img: IMG.park },
  { y: "16+", h: "Six nodes, one standard", p: "Kharghar, Taloja, Seawoods, Nerul, Ulwe and Ghansoli — sixteen-plus projects delivered across Navi Mumbai.", img: IMG.plaza },
  { y: "1,200+", h: "Units built", p: "Over two decades of zero delayed handovers. Many of our buildings are fully sold and occupied.", img: IMG.empire },
  { y: "195", h: "Shelter Riverside", p: "Twin G+15 towers by the Taloja River — 195 units on 1.5 acres, now ready for possession.", img: IMG.riverside },
  { y: "Now", h: "Shelter One", p: "Our new launch in Taloja Phase 2: 1 & 2 BHK homes, 21+ floors and 50% open space.", img: IMG.evening },
];

export const legal = {
  privacy: {
    title: "Privacy *policy.*",
    intro: "What we keep when you send an enquiry, why we keep it, and how to have it changed or removed.",
    updated: "Last revised December 2026",
    sections: [
      { h: "Who we are", p: ["Shelter Group is a real estate developer in Navi Mumbai, Maharashtra. Questions about your data go to info@shelterbuilders.co.in."] },
      { h: "What we keep", list: ["Your name and mobile number when you send an enquiry", "The project, configuration, budget and timeline you choose", "Anonymous, aggregated visit statistics"] },
      { h: "Why we keep it", p: ["To call you back, share project details and arrange site visits. We do not sell your details to anyone."] },
      { h: "Your rights", p: ["You can ask us to view, correct or delete what we hold about you at any time by writing to info@shelterbuilders.co.in."] },
    ],
  },
  terms: {
    title: "Disclaimer.",
    intro: "Please read this before relying on anything shown on this website.",
    updated: "Last revised December 2026",
    sections: [
      { h: "Artist impressions", p: ["All images are artist impressions and are for representation only. Actual buildings, landscaping and fittings may differ."] },
      { h: "Prices and availability", p: ["Prices and availability are subject to change. Please contact our sales team for the latest details before making a decision."] },
      { h: "RERA", p: ["Shelter One — MahaRERA No. PM1270002600406. Shelter Riverside — RERA No. P52000012021. Registration details can be verified on maharerait.mahaonline.gov.in."] },
      { h: "Not an offer", p: ["Nothing on this website is a legal offer or contract. The terms of any booking are set out only in the agreement for sale."] },
    ],
  },
};
