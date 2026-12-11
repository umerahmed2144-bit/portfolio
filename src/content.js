// All site copy and the project index live here.
// Add a project to `work` and it shows up everywhere: the hero ribbon, the
// index deck, the tunnel, the Selected work grid and the phone section.

export const person = {
  name: "Umer Ahmed",
  brand: "umer",
  city: "Lahore, PK",
  timeZone: "Asia/Karachi",
};

export const contact = {
  email: "umerahmed2144@gmail.com",
  whatsapp: "923097889937",
  linkedin: "https://www.linkedin.com/in/umer-ahmed-0a8a87373",
  cv: "/cv/umer-ahmed-cv.pdf",
  // Contact form → Gmail via FormSubmit (free, no account).
  // The very first message sends an "Activate form" email to this inbox; click it once.
  formEndpoint: "https://formsubmit.co/ajax/umerahmed2144@gmail.com",
};

export const nav = [
  { label: "Index", href: "#index" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  line1: ["I build", "products"],
  line2: "people remember.",
  sub: ["Marketer & AI builder in Lahore.", "Strategy, design and code, shipped in days."],
  scrollCue: "Scroll to explore",
};

export const pile = {
  // "\n" starts a new line; hl = highlighted, i = italic
  words: [
    { t: "Every project" },
    { t: "\n" },
    { t: "starts as " },
    { t: "a pile of", hl: true },
    { t: "\n" },
    { t: "ideas", hl: true },
    { t: ". I pull out" },
    { t: "\n" },
    { t: "the one that", hl: true, i: true },
    { t: "\n" },
    { t: "ships", hl: true, i: true },
    { t: "." },
  ],
  indexLabel: "umer : index",
};

export const brief = {
  heading: ["Built for the problem.", ["Tuned", " for the user."]],
  body: "You bring the problem. I bring the spec, the design and the code, and keep shipping until it lands exactly where your users click.",
  prompts: [
    "An inventory tracker for my factory…",
    "A WhatsApp bot that answers my leads…",
    "A launch video for my startup…",
    "An AI tool that reads my documents…",
    "A landing page that actually converts…",
  ],
  hint: "Enter ↵ to send it to me on WhatsApp",
};

export const speed = {
  // Words with `accent` are drawn in blue.
  text: [
    ["Speed", true], ["is", false], ["a", false], ["feature.", false],
    ["Most", false], ["products", false], ["take", false], ["months.", false],
    ["Mine", false], ["go", false], ["live", false], ["in", false], ["days", true], ["—", false],
    ["research,", false], ["spec,", false], ["design", false], ["and", false], ["code", false],
    ["moving", false], ["in", false], ["one", false], ["direction:", false],
    ["toward", false], ["your", false], ["user.", false],
  ],
};

export const workIntro = {
  heading: ["Selected work,", "2024—2026"],
  more: "See all work",
  less: "Show less",
};

export const pocket = {
  heading: ["Every product,", "in your pocket."],
  caption:
    "Designed mobile-first and tested on real phones, so every product reads, scrolls and converts on the screen people actually hold.",
  screen: "/img/phone/nurtureai-mobile.jpg",
  screenAlt: "NurtureAI landing page on a phone",
};

export const contactIntro = {
  heading: ["Let's build", "yours."],
  intro:
    "I'm Umer, a final-year BBA Marketing student at Lahore School of Economics who builds with AI every day. Send the problem and I'll reply with how I'd build it.",
  fields: { name: "Name", email: "Email", brief: "What are we building?" },
  submit: "Send brief",
  sending: "Sending…",
  sent: "Sent. I'll reply within a day.",
  failed: "That didn't go through. Message me on WhatsApp instead.",
  signoff: "Designed & built with Claude Code.",
};

// Category order for the index list. "All" is added automatically.
export const categories = [
  "AI products",
  "B2B SaaS",
  "Startups",
  "Automation",
  "Motion & video",
  "Brand & content",
  "Research",
  "Community",
];

// Order = order on the site. The first five are the featured projects.
// status: "Live" | "Open" | "In build" | "Concept" | "Done"
// Each project is a short case study: problem → what I did → result.
// Shareable link: https://umer-ahmed.vercel.app/#project/<id>
export const work = [
  {
    id: "fulfilliq",
    name: "FulfillIQ",
    cat: "B2B SaaS",
    year: "2026",
    status: "Live",
    featured: true,
    img: "/img/work/fulfilliq-1.jpg",
    gallery: ["/img/work/fulfilliq-2.jpg", "/img/work/fulfilliq-3.jpg"],
    line: "Can I deliver this order on time?",
    problem: "Small manufacturers promise delivery dates on gut feel, then find out mid-production that a material or a supplier can't make it.",
    did: [
      "Wrote the full spec first: data model, bill-of-materials logic, screens and seed data.",
      "Built an engine that breaks an order into its materials and checks each one against stock and supplier lead times.",
      "Every order gets a clear verdict (feasible, at risk or infeasible) with the reason behind it.",
    ],
    result: "Live and usable with demo data. Enter any order and see the verdict in seconds.",
    stack: ["React", "Tailwind", "Supabase", "Vercel", "Claude Code"],
    url: "https://fulfilliq-three.vercel.app",
  },
  {
    id: "nurtureai",
    name: "NurtureAI",
    cat: "AI products",
    year: "2026",
    status: "Live",
    featured: true,
    img: "/img/work/nurtureai-1.jpg",
    gallery: ["/img/work/nurtureai-2.jpg"],
    line: "Understand how your child learns, not just their grades.",
    problem: "Pakistani parents see report-card grades, but not how their child is actually learning. Advice is scattered across tutors, Google and WhatsApp groups.",
    did: [
      "Designed check-ins that take under a minute, in English, Urdu or Roman Urdu.",
      "AI turns the patterns into interest-matched activities and a weekly report in plain language.",
      "Built it to never diagnose: it suggests a professional only after weeks of consistent signals.",
    ],
    result: "A live demo built with Claude Code, backed by a full business proposal with revenue model, MVP scope and validation plan.",
    stack: ["React", "Vite", "Claude Code", "Vercel"],
    url: "https://nurture-ai-kappa.vercel.app",
  },
  {
    id: "restockiq",
    name: "RestockIQ",
    cat: "B2B SaaS",
    year: "2026",
    status: "Live",
    featured: true,
    img: "/img/work/restockiq-1.jpg",
    line: "Restock alerts based on real consumption.",
    problem: "At a production-based fashion brand I worked with, raw materials ran out mid-production because nobody tracked what left the warehouse.",
    did: [
      "Gave production staff a simple withdrawal form, so stock updates the moment material is taken.",
      "Every material shows red, yellow or green at a glance.",
      "Days until stockout are worked out from rolling average consumption, not guesses.",
    ],
    result: "A live micro-SaaS built in about two days. It became the starting point for FulfillIQ.",
    stack: ["React", "Tailwind", "Supabase", "Vercel"],
    url: "https://restockiq-sable.vercel.app",
  },
  {
    id: "exportraasta",
    name: "ExportRaasta",
    cat: "Startups",
    year: "2026",
    status: "In build",
    featured: true,
    img: "/img/work/exportraasta.jpg",
    line: "Google Maps for exporting.",
    problem: "Small Pakistani factories, like Sialkot's makers, produce export-quality goods but don't know which countries to sell to, at what price, or what paperwork it takes.",
    did: [
      "Defined the product: describe your product in English or Urdu, get one simple report back.",
      "The report covers the best markets, expected prices, shipping cost and the paperwork needed.",
      "Researched the market and business model, then pitched it as a group in Entrepreneurship & SME Management.",
    ],
    result: "In build. This one isn't just a class project: I'm turning it into a real business.",
    stack: ["Market research", "AI", "Product strategy"],
  },
  {
    id: "thesis",
    name: "AI disclosure thesis",
    cat: "Research",
    year: "2026",
    status: "Done",
    featured: true,
    img: "/img/work/thesis.jpg",
    line: "“Made with AI”: still buying?",
    problem: "More brands label ads as made with AI. Nobody knew whether that hurts trust among Pakistani Gen Z, or whether it plays differently on Instagram and TikTok.",
    did: [
      "Extended the Kučinskas & Survilaite (2025) model with platform type and AI literacy as moderators.",
      "Built a literature review matrix and a 2×2 vignette survey, run live as a Google Form.",
      "Designed the study for structural equation modelling (SEM), with perceived authenticity as the mediator.",
    ],
    result: "Proposal presented in class, with the survey live and the research design ready for SEM analysis.",
    stack: ["Research design", "Survey", "SEM"],
  },
  {
    id: "studyforge",
    name: "StudyForge",
    cat: "AI products",
    year: "2026",
    status: "Live",
    img: "/img/work/studyforge-1.jpg",
    line: "From messy notes to a day-by-day study plan.",
    problem: "Before exams, students sit on a pile of notes and past papers with no idea what to study first.",
    did: [
      "Upload PDFs or photos of handwritten notes and pick an exam date.",
      "The Claude API finds the key topics and weights them by how often they come up.",
      "It builds a day-by-day plan you can download, with no sign-up and a daily cap to keep costs in check.",
    ],
    result: "Live and free to try.",
    stack: ["React", "Tailwind", "Claude API", "Vercel"],
    url: "https://studyforge-flax.vercel.app",
  },
  {
    id: "launch",
    name: "Launch videos",
    cat: "Motion & video",
    year: "2026",
    status: "Open",
    img: "/img/work/launch.jpg",
    line: "Motion launch videos for startups.",
    problem: "Most early startups launch with static screenshots that nobody stops to look at.",
    did: [
      "Make product launch and motion videos, built in code so they're easy to tweak.",
      "Pitch founders with a theme board and a draft cut, so they see the video before they pay.",
    ],
    result: "Open for work. Message me with your product and launch date.",
    stack: ["Motion design", "Remotion", "Outreach"],
  },
  {
    id: "appeal",
    name: "Appeal Copilot",
    cat: "Startups",
    year: "2026",
    status: "In build",
    img: "/img/work/appeal.jpg",
    line: "Denied? Appeal it.",
    problem: "US clinics lose hours writing appeal letters for denied medical-billing claims.",
    did: [
      "Picked the idea from Y Combinator's Requests for Startups.",
      "Designing a copilot that reads the denial and the claim, then drafts the appeal.",
    ],
    result: "In build, just me and Claude.",
    stack: ["Claude", "Document AI", "Workflow"],
  },
  {
    id: "jarvis",
    name: "JARVIS",
    cat: "AI products",
    year: "2025",
    status: "Done",
    img: "/img/work/jarvis.jpg",
    line: "A working voice assistant with a sci-fi face.",
    problem: "I wanted to see how far a real voice assistant could go using off-the-shelf AI APIs.",
    did: [
      "Claude for the thinking, ElevenLabs for the voice and the Web Speech API for listening.",
      "Wired it into a real-time, dark sci-fi interface.",
    ],
    result: "A working app on my laptop. Talk to it and it talks back.",
    stack: ["React", "Vite", "Claude API", "ElevenLabs", "Web Speech API"],
  },
  {
    id: "realflow",
    name: "RealFlow AI",
    cat: "Automation",
    year: "2025",
    status: "Concept",
    img: "/img/work/realflow.jpg",
    line: "WhatsApp that answers your leads.",
    problem: "Real estate agencies in Pakistan lose WhatsApp leads because replies come hours later.",
    did: [
      "Designed flows that answer instantly and book viewings, on a self-hosted n8n and WhatsApp Business API stack.",
      "Planned a 150-day roadmap to $1,000 a month in recurring revenue.",
    ],
    result: "Concept and roadmap ready.",
    stack: ["n8n", "WhatsApp Business API"],
  },
  {
    id: "kahwa",
    name: "kahwa.",
    cat: "AI products",
    year: "2026",
    status: "In build",
    img: "/img/work/kahwa.jpg",
    line: "A cafe finder that feels like a concierge.",
    problem: "Cafe directories give you a list. You still have to decide.",
    did: [
      "Three or four taps capture your mood, company and priority.",
      "An AI concierge then reveals one cafe in Lahore or Karachi, conversationally.",
    ],
    result: "In build as a real published web app.",
    stack: ["Web app", "AI concierge"],
  },
  {
    id: "postcraft",
    name: "PostCraft",
    cat: "Automation",
    year: "2025",
    status: "Concept",
    img: "/img/work/postcraft.jpg",
    line: "AI copy for Pakistani SMEs.",
    problem: "Small businesses have to write different copy for WhatsApp, Instagram, Facebook and Daraz, and most don't have time.",
    did: [
      "Scoped a tool that writes channel-ready posts and listings from one product description.",
      "Validating with real sellers before building.",
    ],
    result: "Concept, in validation.",
    stack: ["AI content", "Validation-first"],
  },
  {
    id: "coreops",
    name: "CoreOps",
    cat: "Startups",
    year: "2026",
    status: "Concept",
    img: "/img/work/coreops.jpg",
    line: "ERP for SMEs at 90–95% less.",
    problem: "Systems like SAP or Oracle cost $40K to $150K, far out of reach for growing SMEs.",
    did: [
      "Scored 10 business ideas on an industry attractiveness scorecard.",
      "Designed a modular suite (books, inventory, CRM, invoicing, HR, reports) with a $500 to $2,000 setup.",
    ],
    result: "A 7-page business proposal for Entrepreneurship & SME Management.",
    stack: ["Strategy", "Pricing", "Market sizing"],
  },
  {
    id: "motionad",
    name: "Marine collagen ad",
    cat: "Motion & video",
    year: "2026",
    status: "Concept",
    img: "/img/work/motionad.jpg",
    line: "15 seconds, vertical, original mascot.",
    problem: "Supplement ads tend to look generic, and lately like AI.",
    did: ["Designed an original 3D mascot and a 15-second vertical motion ad around it."],
    result: "Ad concept.",
    stack: ["Motion design", "3D", "9:16"],
  },
  {
    id: "breakdowns",
    name: "Marketing Breakdowns",
    cat: "Motion & video",
    year: "2026",
    status: "In build",
    img: "/img/work/breakdowns.jpg",
    line: "Myth-busting the psychology behind brands.",
    problem: "Most marketing content online is either shallow or boring.",
    did: [
      "A myth-buster format on the psychology behind brands.",
      "Motion graphics made with Claude, for YouTube plus Instagram and Facebook Reels.",
    ],
    result: "In build.",
    stack: ["YouTube", "Motion graphics", "Scripting"],
  },
  {
    id: "lyrics",
    name: "Cinematic edits",
    cat: "Motion & video",
    year: "2026",
    status: "Live",
    img: "/img/work/lyrics.jpg",
    line: "Shot solo, cut on the beat.",
    problem: "I wanted edits that look like a professional made them, with no crew.",
    did: [
      "Shoot everything myself on my phone and a DJI Osmo.",
      "Cut the story in order with clean cuts only, and lyric captions in English or Roman Urdu.",
    ],
    result: "Posted on my Instagram.",
    stack: ["Editing", "Captions", "DJI Osmo"],
  },
  {
    id: "toppops",
    name: "Top Pops makeover",
    cat: "Brand & content",
    year: "2026",
    status: "Done",
    img: "/img/work/toppops.jpg",
    line: "Repositioning a Pakistani corn snack.",
    problem: "A familiar snack brand that felt dated next to newer competitors.",
    did: ["New positioning, identity direction and brand voice, as a group."],
    result: "Group project for Marketing Management.",
    stack: ["Positioning", "Brand identity"],
  },
  {
    id: "carteblanche",
    name: "Carte Blanche",
    cat: "Brand & content",
    year: "2025",
    status: "Done",
    img: "/img/work/carteblanche.jpg",
    line: "Social for a bespoke fashion house.",
    problem: "A bespoke fashion house that needed consistent social media.",
    did: ["Ran social media as Social Media Manager for Carte Blanche By Nabeel Ahmed."],
    result: "It's also where I saw materials run out mid-production, which led to RestockIQ and FulfillIQ.",
    stack: ["Social media", "Content"],
  },
  {
    id: "rizq",
    name: "Rizq LSE",
    cat: "Community",
    year: "2025",
    status: "Done",
    img: "/img/work/rizq.jpg",
    line: "550K+ PKR raised.",
    problem: "Rizq LSE needed funding for its work.",
    did: ["Led fundraising as Director of Fundraising, January to April 2025: pitch, persuade, follow up."],
    result: "Raised 550K+ PKR. The same skill now goes into positioning every product I ship.",
    stack: ["Fundraising", "Leadership"],
  },
];

export const stats = [
  { value: String(work.filter((w) => w.status === "Live" && w.url).length), unit: "", label: "Live products" },
  { value: String(work.length), unit: "", label: "Projects in the index" },
  { value: "550", unit: "K+", label: "PKR raised" },
];
