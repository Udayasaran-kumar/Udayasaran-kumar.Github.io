const EMAIL = "ssaran3091998@gmail.com";
const PHONE = "918870407698";
const GH = "https://github.com/Udayasaran-kumar";

// Opens Gmail's compose window in a new tab: works even when the visitor has no desktop mail app set up.
export const mail = (subject, body = "Hi Udayasaran, I found you through your portfolio.") =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const whatsapp = (text = "Hi Udayasaran, I found you through your portfolio.") =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

export const links = {
  email: mail("Hello from your portfolio"),
  emailPlain: EMAIL,
  whatsapp: whatsapp(),
  github: GH,
  linkedin: "https://www.linkedin.com/in/udayasaran-kumar-s-93822b244/",
  resume: "./Udayasaran-Kumar-Resume.pdf",
};

/* Rings of the orbit map, inside to outside. */
export const rings = [
  { id: "work", label: "Product work at NeuDay AI", short: "NeuDay AI work", color: "#ffb347" },
  { id: "agents", label: "AI agents that prove their fixes", short: "AI agents", color: "#7de2ff" },
  { id: "builds", label: "Hackathon and side builds", short: "Builds", color: "#b69cff" },
];

export const projects = [
  // Ring 1: product work (company projects: no public code)
  {
    id: "minnote",
    ring: "work",
    name: "MINNOTE",
    year: "2025–26",
    kind: "Production mobile app",
    summary:
      "Secure notes and documents app. I built 30+ React Native screens, starting with the 9-screen secure Vault and going on to people tagging and new-app features.",
    points: [
      "React Native monorepo on GraphQL APIs backed by MongoDB",
      "Private files in Azure Blob Storage, opened only inside the app",
      "Fixed Android- and iOS-specific bugs and performance issues",
    ],
    stack: ["React Native", "TypeScript", "GraphQL", "MongoDB", "Azure Blob", "Redux Toolkit", "TanStack Query"],
    links: [],
    note: "Company project: walkthrough on request",
  },
  {
    id: "neubooks",
    ring: "work",
    name: "NeuBooks",
    year: "2026",
    kind: "Multi-tenant invoicing API",
    summary:
      "Built and deployed a multi-tenant invoicing API with GST invoices, vendor expenses (CGST/SGST/IGST, TDS), foreign currency and sales/expense dashboards.",
    points: [
      "Bill capture connected to NeuDocIQ AI extraction",
      "Extracted tax lines checked against printed totals and GSTIN check digits",
      "Files moved to private Azure Blob Storage behind company sign-in",
    ],
    stack: ["TypeScript", "Express", "MongoDB Atlas", "Clerk", "Azure App Service"],
    links: [],
    note: "Company project: walkthrough on request",
  },
  {
    id: "neudociq",
    ring: "work",
    name: "NeuDocIQ / Tarsio Studio",
    year: "2026",
    kind: "AI document processing",
    summary:
      "Benchmark APIs and a React dashboard that measure extraction field accuracy, reviewer productivity and reviewer corrections, plus the internal super-admin panel.",
    points: [
      "Review-API controls that hide internal fields and keep previous values for audit",
      "A regression test that fails when a MongoDB query scans a collection or sorts in memory",
      "Field-level accuracy dashboards across every organization's human reviews",
    ],
    stack: ["React", "TypeScript", "Node.js", "MongoDB", "Azure"],
    links: [],
    note: "Company project: walkthrough on request",
  },
  {
    id: "tarsioadmin",
    ring: "work",
    name: "Tarsio Admin",
    year: "Dec 2026",
    kind: "Internal admin panel",
    summary:
      "The team's admin panel for the AI document product: every organization's status, usage and revenue, a cross-org extraction-accuracy screen, and a Master data tab for runtime settings.",
    points: [
      "Cross-tenant API behind a per-person allow-list, so super-admin powers stay out of the customer app",
      "Every setting change audited with the person and a required note",
      "AI model choice limited to an allow-list, refreshed every 60 seconds with a safe fallback",
    ],
    stack: ["React", "TypeScript", "MUI", "TanStack Query", "FastAPI", "Azure App Service"],
    links: [],
    note: "Company project: walkthrough on request",
  },
  {
    id: "spark",
    ring: "work",
    name: "Spark & Lendgage",
    year: "2026",
    kind: "FinTech operations",
    summary:
      "Admin analytics and GitHub Actions workflows (backfills, Razorpay webhook secrets) for Spark, plus Lendgage features.",
    points: ["Admin analytics", "GitHub Actions for backfills and webhook secrets", "Razorpay payment flows"],
    stack: ["React", "TypeScript", "Node.js", "GitHub Actions", "Razorpay"],
    links: [],
    note: "Company project: walkthrough on request",
  },
  {
    id: "instagrade",
    ring: "work",
    name: "InstaGrade",
    year: "2025–26",
    kind: "AI-assisted grading",
    summary: "Features for an AI-assisted student grading platform: grading flows, feedback and reports.",
    points: ["Grading and feedback flows", "Report views"],
    stack: ["React", "TypeScript"],
    links: [],
    note: "Company project: not publicly deployed",
  },

  // Ring 2: AI agents
  {
    id: "devpilot",
    ring: "agents",
    name: "DevPilot AI",
    year: "Oct 2026",
    kind: "Autonomous software repair",
    summary:
      "Give it a failing test, CI error or stack trace. It collects evidence, weighs competing hypotheses, proposes a minimal patch and accepts it only when that same failure goes RED → PATCH → GREEN in an isolated Git worktree.",
    points: [
      "Sandboxed repo tools: path-escape checks, command allow-list, filtered env, capped output",
      "Every report claim must cite collected evidence",
      "Rules first; harder cases escalate to Amazon Nova Pro on Bedrock",
      "MCP server, HTTP API, React UI and an Alexa voice demo",
    ],
    stack: ["TypeScript", "Node.js", "Amazon Bedrock", "MCP", "React", "Zod"],
    links: [
      { label: "Code", href: `${GH}/devpilot-ai` },
      { label: "Demo video", href: "https://vimeo.com/1238824535" },
    ],
    note: "Amazon Developer Hackathon (Alexa+ track)",
  },
  {
    id: "traceroot",
    ring: "agents",
    name: "TraceRoot",
    year: "Aug 2026",
    kind: "Incident investigation agent",
    summary:
      "Keeps an explicit investigation state, gathers evidence, ranks competing hypotheses, verifies them and writes a root-cause report.",
    points: [
      "Report: root cause, exact source location, causal chain, evidence, confidence",
      "Scored by an automated evaluator against a ground-truth fixture",
    ],
    stack: ["TypeScript", "Node.js", "Agents"],
    links: [{ label: "Code", href: `${GH}/traceroot-agent` }],
  },
  {
    id: "orbit",
    ring: "agents",
    name: "Orbit Guardian",
    year: "Oct 2026",
    kind: "CI failure investigation",
    summary:
      "Connects a failed GitLab pipeline to the merge request, work item and owner behind it, states a root cause only when the records agree, and proposes a small, validated repair.",
    points: ["Never pushes or merges on its own", "Changes a file only with an explicit --apply"],
    stack: ["TypeScript", "GitLab API", "Agents"],
    links: [{ label: "Code", href: `${GH}/orbit-guardian` }],
  },
  {
    id: "trace",
    ring: "agents",
    name: "Trace",
    year: "Dec 2026",
    kind: "Jira app + AI agent",
    summary:
      "Requirements traceability for regulated software (IEC 62304, ISO 26262) inside Jira: an audit-readiness score, a requirement-to-test matrix, hazards, change impact and CSV audit evidence.",
    points: [
      "Rehearse your audit: a mock audit with findings tied to standard clauses, and a Mock Auditor agent",
      "Rovo agent: check verification, impact analysis, list gaps",
      "The same actions exposed as MCP tools for Claude, Cursor or any MCP client",
      "Sends no data outside Atlassian",
    ],
    stack: ["Atlassian Forge", "Rovo", "MCP", "TypeScript"],
    links: [{ label: "Code", href: `${GH}/trace-forge` }],
  },

  // Ring 3: builds
  {
    id: "qnx",
    ring: "builds",
    name: "QNX Workshop ECU",
    year: "Dec 2026",
    kind: "Automotive diagnostics in C",
    summary:
      "A diagnostic ECU on QNX 8.0 that a garage tester talks to over Ethernet with the protocols real cars use, DoIP carrying UDS, plus a browser-based workshop tester.",
    points: [
      "Sensor in its own process: if it crashes, diagnostics keep running",
      "QNX message passing, a resource manager and a 10 Hz real-time task",
      "Passed all 15 interop checks against the ECU on QNX",
    ],
    stack: ["C", "QNX 8.0", "DoIP / UDS", "QEMU", "Docker"],
    links: [
      { label: "Code", href: `${GH}/qnx-workshop-ecu` },
      { label: "Demo video", href: "https://youtu.be/6GzJBsUVX4s" },
    ],
  },
  {
    id: "lazarus",
    ring: "builds",
    name: "Lazarus",
    year: "Dec 2026",
    kind: "Dead-link resurrection",
    summary:
      "Paste Markdown, HTML or text, or drop a bookmarks file: Lazarus checks every link and finds a working replacement for each dead one.",
    points: ["Built for Kiroween 2026, Resurrection category", "Built largely with Kiro, briefed with Claude Code"],
    stack: ["TypeScript", "Vercel"],
    links: [
      { label: "Live", href: "https://lazarus-bice.vercel.app" },
      { label: "Code", href: `${GH}/lazarus` },
    ],
  },
  {
    id: "samebrain",
    ring: "builds",
    name: "Same Brain",
    year: "Dec 2026",
    kind: "Daily Reddit game",
    summary:
      "Guess what the subreddit answered: a daily prompt, the community's most common answers revealed tile by tile, a leaderboard, share-as-comment and moderator tools.",
    points: ["Built on Reddit's Devvit Web platform for the Game of the Day hackathon", "61 automated tests; fixed the issues found in the first real playtest"],
    stack: ["TypeScript", "React", "Devvit Web", "Hono", "Tailwind"],
    links: [
      { label: "Play", href: "https://www.reddit.com/r/SameBrainDaily" },
      { label: "App", href: "https://developers.reddit.com/apps/samebrain-daily" },
    ],
  },
  {
    id: "focusdesk",
    ring: "builds",
    name: "Focus Desk",
    year: "Nov 2026",
    kind: "Hands-first VR workspace",
    summary:
      "A seated focus desk for Meta Quest: pinch a task card onto the tray, twist a dial to set the timer, and the room dims until the session ends. Streaks and history saved in the browser.",
    points: ["WebXR with Meta's Immersive Web SDK; all 3D props procedural, sounds synthesised", "Meta VR Start Developer Competition 2026"],
    stack: ["TypeScript", "WebXR", "Immersive Web SDK", "three.js", "Vercel"],
    links: [{ label: "Live", href: "https://focus-desk-six.vercel.app" }],
  },
  {
    id: "billsnap",
    ring: "builds",
    name: "BillSnap",
    year: "Nov 2026",
    kind: "Hybrid on-device AI",
    summary:
      "Snap a shop bill or GST invoice and get a structured expense: vendor, GSTIN, items, CGST/SGST/IGST, total and category. Reads on-device first for privacy, with a cloud fallback.",
    points: ["Firebase AI Logic hybrid inference with one shared JSON schema", "App Check, Firestore, Firebase Hosting", "Built for #BuildHybridAI 2026"],
    stack: ["TypeScript", "Firebase AI Logic", "Gemini", "Firestore"],
    links: [
      { label: "Live", href: "https://billsnap-31d4e.web.app" },
      { label: "Code", href: `${GH}/billsnap` },
    ],
  },
  {
    id: "docpilot",
    ring: "builds",
    name: "NeuDocPilot",
    year: "Oct 2026",
    kind: "Document Q&A",
    summary:
      "Upload a PDF or text file to get a summary, key information, missing or unclear points and possible inconsistencies, then ask questions grounded in the document.",
    points: ["NVIDIA Nemotron through Nebius Token Factory"],
    stack: ["React", "TypeScript", "Node.js", "Express", "LLM API"],
    links: [
      { label: "Live", href: "https://nebius-docpilot.vercel.app" },
      { label: "Code", href: `${GH}/nebius-docpilot` },
    ],
  },
  {
    id: "doclens",
    ring: "builds",
    name: "DocLens",
    year: "Oct 2026",
    kind: "Offer-letter reader",
    summary:
      "A one-screen tool that gives a job seeker a first pass of an offer letter: summary, dates, action items, people, money and next steps, read locally with no AI calls.",
    points: ["Deterministic, private, in the browser"],
    stack: ["TypeScript", "Vite"],
    links: [{ label: "Code", href: `${GH}/doclens` }],
  },
];

export const experience = [
  {
    role: "Software Engineer",
    company: "NeuDayAI Technologies Pvt. Ltd.",
    period: "Jun 2025 – Present",
    points: [
      "Built 30+ React Native screens for MINNOTE, including the secure Vault, on GraphQL APIs backed by MongoDB and Azure Blob Storage.",
      "Built and deployed NeuBooks, a multi-tenant invoicing API with GST invoices, expenses and dashboards, connected to AI document extraction with tax-line and GSTIN validation.",
      "Built NeuDocIQ Studio benchmark APIs and a React dashboard for extraction accuracy and reviewer productivity.",
      "Planned and built the internal Tarsio admin panel and its FastAPI platform API: cross-org usage, revenue and accuracy, plus audited runtime settings.",
      "Shipped Spark admin analytics and GitHub Actions workflows, plus Lendgage and InstaGrade features.",
    ],
  },
  {
    role: "Freelance React Native Developer",
    company: "Independent",
    period: "Jun 2024 – May 2025",
    points: [
      "Delivered React Native and React apps for clients end to end: authentication, reusable UI, REST API integration, testing and releases.",
    ],
  },
];

export const skills = [
  { title: "Languages", items: ["TypeScript", "JavaScript", "C (QNX)"] },
  { title: "Frontend & mobile", items: ["React", "React Native", "Expo", "Next.js", "Vite"] },
  { title: "State & data", items: ["Redux Toolkit", "TanStack Query", "Zustand", "GraphQL", "REST"] },
  { title: "Backend & cloud", items: ["Node.js", "Express", "FastAPI", "MongoDB", "Firebase", "Azure", "GitHub Actions"] },
  { title: "AI engineering", items: ["Agent loops & tool use", "MCP servers", "Amazon Bedrock", "Firebase AI Logic", "Evidence-checked outputs"] },
];

export const education = [
  { school: "Masai School", detail: "Software Development Program", period: "2024 – 2025" },
  { school: "Sethu Institute of Technology", detail: "B.E. Mechanical Engineering, CGPA 7.33/10", period: "2016 – 2020" },
  { school: "MongoDB", detail: "Certifications: Indexing Design, Overview with AWS (2026), Aggregation (2025)", period: "2025 – 2026" },
];
