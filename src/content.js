// The words every hero shares. Heroes only move and restyle these, never rewrite them.
export const content = {
  name: "BK Web Studios",
  titleLead: "Custom websites for",
  titleKey: "small",
  titleTail: "businesses",
  description:
    "We create websites for small businesses, churches, and community groups. From design to launch, we handle the details so you can focus on your work.",
  primary: { label: "Book a free call", href: "https://cal.com/buruk-yimesgen-xvoxel/bk-webstudios" },
  secondary: { label: "See my work", href: "#work" },
  allWork: "See more", // home Work section button to the /work page
  price: "Seattle · Websites from $750",
  builtBy: "Built by Buruk in Seattle", // every hero shows it, each in its own spot
  switcherHint: "Same site, new look. Try another style.", // DRAFT: next to every hero's style switcher
  // Hero 1 (Flash) only: its film-style credits row. Labels approved in the Hero 1 Build Sheet.
  credits: [
    { label: "Built by", value: "Buruk Yimesgen" },
    { label: "Based in", value: "Seattle, WA" },
    { label: "Starts at", value: "$750" },
  ],
  nav: [
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Pricing", href: "#pricing" },
    { label: "Book", href: "#book" },
    { label: "FAQ", href: "#faq" }, // contact details close the page right after the FAQ (#contact)
  ],

  // ---- Sections below the hero ----
  // From Buruk's answers in Site Questions (2026-10-22). Lines marked DRAFT are my rewording of those answers,
  // waiting for Buruk's OK (see sections-brief.md). Everything else is Buruk's own facts.
  // DRAFT: the short line beside each section title, keyed by section id.
  bookTag: "15 min · Phone call · Free", // DRAFT: the small ember tag above the calendar
  madeBy: "This site was designed and built by hand by Buruk. Yours could be next.", // DRAFT: footer brag line
  sectionNotes: {
    work: "Real sites I designed and built for local businesses. Tap one to see it live.",
    reviews: "What clients wrote about working with me, on Google.", // DRAFT
    about: "One person from start to finish. You talk to the person who builds your site.",
    pricing: "Two clear packages. Anything bigger gets a quote after the free call.", // DRAFT
    process: "Four steps, and you see the whole site on a preview link before it goes live.",
    book: "Pick a time that works for you. It's a free 15‑minute phone call.",
    faq: "Quick answers to what most owners ask first.",
    contact: "Prefer to write? Email, call or message me directly.", // under the calendar
  },
  // The round stamp on the seam between About and Process. Runs once round the ring, so keep it about this length.
  stamp: "Designed & built by hand ✦ Seattle, WA ✦ ",
  // DRAFT: the one line at the end of each section that leads into the next.
  bridges: {
    work: { text: "That's the work. Here's what clients say.", to: "#reviews" },
    reviews: { text: "Now meet the person behind it.", to: "#about" },
    about: { text: "Here's how working together goes.", to: "#process" },
    process: { text: "Four steps, about two weeks. Here's what it costs.", to: "#pricing" },
    pricing: { text: "Ready when you are. Pick a time below.", to: "#book" },
    book: { text: "Questions first? Quick answers below.", to: "#faq" },
  },
  // `line` describes the business (both pages). `details` is what Buruk did, shown on the /work page only: on hover
  // over the screenshot, or under the card on phones.
  work: [
    { name: "Always with Compassion", type: "Adult family home", img: "always-with-compassion", href: "https://alwayswithcompassion.com/",
      line: "A small adult family home where quality care and real connection come first.", // DRAFT wording
      details: "Designed and built from scratch: photo galleries of the suites, living spaces and backyard, a map, and a Schedule a Visit button up front." }, // DRAFT
    // Isaiah: not built by Buruk, took it over after launch. `details` claims only what he did, never "designed/built".
    { name: "Isaiah Café", type: "Café and catering", img: "isaiah-cafe", href: "https://www.isaiahcafe.com/",
      line: "A community café in Calgary serving Ethiopian Aggüdo coffee, fresh bakery, breakfast, and full-service catering.", // DRAFT wording
      details: "I'm this café's developer. I took over the site, moved its hosting, locked down its security, and added Square online ordering." }, // DRAFT
    // Home shows the first 3; everything after is on the /work page only.
    { name: "Simret Consulting & Coaching", type: "Coaching and counseling", img: "simret", href: "https://simretcc.com/",
      line: "Dr. Kebreab Hailegiorgis coaches individuals, couples, and premarital pairs toward real connection.", // DRAFT wording
      details: "Designed and built from scratch, with online booking and payments built right into the page, so clients book and pay for sessions in one step." }, // DRAFT
    { name: "Galilee Adult Family Home", type: "Adult family home", img: "galilee", href: "https://galileeafh.net/",
      line: "A small adult family home in Mountlake Terrace offering memory, hospice, mental health and respite care with caregivers on site 24/7.", // DRAFT wording
      details: "Designed and built from scratch: a page for each level of care, a room-by-room photo tour, a live Google reviews feed, and Schedule a Tour and call buttons up front." }, // DRAFT
    { name: "Buruk Yimesgen", type: "Personal portfolio", img: "buruk-yimesgen", href: "https://burukyimesgen.com/",
      line: "My own portfolio: software engineering, Salesforce apps, research, and the studio, all in one place.", // DRAFT wording
      details: "Designed and built from scratch: my name in Ge'ez script as interactive 3D glass over a street in Asmara, with a page for each side of my work." }, // DRAFT
  ],
  about: {
    title: "About",
    name: "Buruk Yimesgen",
    // DRAFT, from Buruk's answer.
    lines: [
      "I'm Buruk Yimesgen, a developer based in Seattle. I studied computer science and math at the University of Washington.",
      "I love helping people, and I love to create. Building websites for small businesses lets me do both.",
    ],
    facts: ["B.S. Computer Science and Mathematics, University of Washington", "Based in Seattle", "Working with businesses anywhere", "Designed and built this site, every style of it"], // last one DRAFT
  },
  pricing: {
    tiers: [
      { name: "Starter", price: "$750", cta: "Book a free call", items: ["Up to 3 pages", "Mobile-friendly", "Launched and live"] },
      { name: "Business", price: "$1,400", cta: "Book a free call", items: ["Up to 7 pages", "Basic SEO", "Gallery and map", "A menu or services page"] },
    ],
    custom: { name: "Popular extras", price: "Custom quote", cta: "Get a quote", items: ["Online booking", "Square ordering", "Google reviews", "Payment links", "Extra pages"] }, // DRAFT
    care: { name: "Care plan", price: "$30/month or $300/year", line: "I keep your photos and content up to date. Bigger changes are quoted separately." }, // DRAFT
    terms: [
      "50% to start, 50% at launch.",
      "Nonprofits and churches save 10%.",
      "The yearly care plan is paid up front.",
      "Domain not included. I'll walk you through buying one and explain every step.",
    ],
  },
  process: {
    timeline: "Most sites within 2 weeks",
    steps: [
      { name: "Free call", line: "15 minutes to talk about your goals, pages and budget." },
      { name: "Design", line: "A homepage mockup, with two rounds of changes." },
      { name: "Build", line: "The full site, shared on a preview link for your review." },
      { name: "Launch", line: "Domain connected, site live, and a short walkthrough." },
    ],
  },
  // DRAFT: the 5 kept from the 9 options (cost and payments are already in Pricing).
  faq: {
    title: "FAQ",
    items: [
      { q: "How long does it take?", a: "Most standard sites are done within 2 weeks." },
      { q: "What do I need to give you?", a: "Your logo, as many photos as you can, and any text you want on the site. I'll help with the rest." },
      { q: "Do I need to buy a domain?", a: "Yes, the domain is separate. I'll walk you through buying one and explain every step." },
      { q: "Can I make changes after launch?", a: "Yes. Send me what you want changed. The care plan covers photo and content updates for $30/month or $300/year." },
      { q: "Do you only work with Seattle businesses?", a: "No. I'm based in Seattle, but I work with businesses anywhere. The free call is by phone." },
    ],
  },
  // The /adult-family-homes/ page (AFH.jsx). DRAFT wording, Dec 2026. No testimonials yet.
  afh: {
    path: "adult-family-homes/",
    homeLink: { title: "Run an adult family home?", line: "See the AFH packages and add-on prices: open room banner, case manager page, caregiver hiring and more.", cta: "See AFH pricing" },
    title: "Websites for adult family homes",
    metaTitle: "Websites for adult family homes in Washington",
    note: "Families, case managers and caregivers all look you up before they call. Give them one place that shows your home, your care and your reviews.",
    why: {
      title: "Why a website",
      note: "Your reviews already say you give great care. A website puts them to work.",
      points: [
        { name: "Families search first", line: "Most families check Google before they ever call a home. A clear site with photos and reviews turns that search into a tour." },
        { name: "Fill rooms without agency fees", line: "Placement agencies often charge about a month of rent for each resident they send you. Families and case managers who find you directly cost nothing." },
        { name: "Hire caregivers faster", line: "A careers page with a short application sends every applicant straight to your email, so you can call the good ones the same day." },
      ],
    },
    features: {
      title: "Built for AFHs",
      note: "All of this comes with AFH Complete. On AFH Starter, add the pieces you want.",
      items: [
        { name: "Open room banner", line: "Show when a room is open, right at the top of the site. Text me when a room opens or fills and I'll change it." },
        { name: "Case manager page", line: "Your care levels, specialties, languages spoken and a direct phone line, all on one page that case managers can check quickly." },
        { name: "Printable fact sheet", line: "A one-page PDF of your home that families and case managers can download, print or forward." },
        { name: "Caregiver hiring page", line: "A short application, about 5 minutes, that goes straight to your email with the applicant's availability and certifications." },
        { name: "Live Google reviews", line: "Your newest reviews show on the site automatically, plus a QR code you can print so families can leave one." },
        { name: "Google and Room and Care profiles", line: "I set up or tune your Google Business Profile and help you complete your Room and Care profile, which DSHS case managers use to match residents with homes." },
        { name: "Care levels and photo tour", line: "A page for each level of care you offer, and a room-by-room photo tour of your home." },
        { name: "More than one home", line: "Run several homes? One site covers all of them, each with its own page, address and open rooms." },
        { name: "You own everything", line: "Your domain is in your name, and your reviews and listings stay yours. No lock-in." },
      ],
    },
    work: { title: "AFH work", note: "Adult family home sites I designed and built. Tap one to see it live." },
    // Links to this page from the rest of the site: header, home Work section, /work page and footer.
    link: "For AFHs",
    workLink: "Adult family home sites",
    // DRAFT prices. Add-on prices are the ones Buruk has charged AFH clients so far where there is one (Google
    // profile, live reviews, referral page at $75 each); the rest come from his add-on price sheet.
    pricing: {
      title: "Pricing",
      note: "Two AFH packages, plus add-ons you can pick one at a time. Your exact quote comes after the free call.",
      tiers: [
        { name: "AFH Starter", price: "$750", items: ["Up to 3 pages: home, care and rooms, contact", "Open room banner", "Schedule a Tour and call buttons", "Mobile-friendly", "Launched and live"] },
        { name: "AFH Complete", price: "$1,400", items: ["Everything in AFH Starter", "Up to 7 pages", "Case manager page", "Caregiver hiring page and application", "Live Google reviews and review QR code", "Google Business Profile setup", "Room and Care profile help", "Printable fact sheet", "Basic SEO"] },
      ],
      addons: {
        name: "Add-ons",
        note: "Add any of these to AFH Starter.",
        items: [
          { name: "Google Business Profile setup", price: "$75" },
          { name: "Live Google reviews", price: "$75" },
          { name: "Case manager page", price: "$75" },
          { name: "Extra page", price: "$75 each" },
          { name: "Caregiver application form", price: "$100" },
          { name: "Second language", price: "$200" },
          { name: "Another home on the same site", price: "Quoted" },
        ],
      },
      care: { name: "AFH care plan", line: "Open room updates, new photos and caregiver job posts whenever you need them. Hosting included." },
    },
    faq: {
      title: "FAQ",
      items: [
        { q: "I already get referrals. Do I need a website?", a: "Referrals still look you up before they call. A site shows them your care, your rooms and your reviews, and gives case managers the details they need." },
        { q: "Can you keep the open room banner up to date?", a: "Yes. On the care plan, send me a text when a room opens or fills and I'll update the site." },
        { q: "Does the site keep resident information?", a: "No. The site holds no resident records. Tour requests and job applications go straight to your email." },
        { q: "What do I need to give you?", a: "Photos of the home, the care you offer, and your license and contact details. I'll write the rest with you." },
        { q: "How long does it take?", a: "Most AFH sites are live within about 2 weeks." },
      ],
    },
    bookNote: "Interested in: Adult family home website",
  },
  // `cta` + `href`: the write-a-review pill (under the reviews and in the footer). `items`: copied by hand from the Google profile (`profile`), word
  // for word, typos included. `mark` is the end of the quote, underlined in teal. `excerpt`: the full review is longer.
  reviews: {
    cta: "Leave a review on Google",
    href: "https://g.page/r/Ce9UX-F5xU9kEBM/review",
    title: "Client reviews", // DRAFT
    profile: "https://g.page/r/Ce9UX-F5xU9kEBM",
    source: "Google review",
    items: [
      { name: "Ariam Mehtsentu", business: "Always with Compassion", excerpt: true,
        quote: "Since launching our website, we have gained greater visibility in the community, received more inquiries and referrals, and have even ",
        mark: "started building a waiting list for future residents." },
      { name: "Stiroman Tesfamichael", business: "Roman Massage Therapy",
        quote: "He's super fast on task and excellent at his work im truly impressed am happy with the results he's also very supportive and there is no waiting list for him he gets the job done." },
    ],
  },
  contact: {
    closing: "You did the hard work. Let's show it off.", // the page's last big line, under the calendar. From Buruk's idea
    email: "burukyimesgen@gmail.com",
    phone: "(206) 928-1358",
    messenger: { label: "Message me on Messenger", href: "https://m.me/builds.by.buruk" },
  },
};
