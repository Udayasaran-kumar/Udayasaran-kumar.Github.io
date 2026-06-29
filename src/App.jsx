import React from "react";

const portfolioMessage = "Hi, I contacted you from your portfolio.";
const emailSubject = "Portfolio inquiry";
const createMailtoLink = (subject, body) =>
  `mailto:ssaran3091998@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const createWhatsAppLink = (message) =>
  `https://wa.me/918870407698?text=${encodeURIComponent(message)}`;

const emailLink = createMailtoLink(emailSubject, portfolioMessage);
const whatsappLink = createWhatsAppLink(portfolioMessage);

const skills = [
  {
    title: "Mobile Systems",
    items: ["React Native", "Expo", "Android", "iOS"],
  },
  {
    title: "Frontend",
    items: ["React.js", "TypeScript", "JavaScript", "HTML5", "CSS3"],
  },
  {
    title: "State + Data",
    items: [
      "Redux Toolkit",
      "Redux Thunk",
      "Zustand",
      "Context API",
      "TanStack Query",
    ],
  },
  {
    title: "Backend + APIs",
    items: [
      "GraphQL",
      "Apollo Client",
      "REST APIs",
      "WebSockets",
      "Webhooks",
      "Firebase",
    ],
  },
  {
    title: "Data + Delivery",
    items: [
      "MongoDB",
      "Prisma",
      "Firestore",
      "Realtime Database",
      "CI/CD Fundamentals",
    ],
  },
];

const experience = [
  {
    role: "Software Engineer",
    company: "NeuDayAI Technologies Pvt. Ltd.",
    period: "Jun 2025 - Present",
    points: [
      "Building and maintaining production-grade cross-platform mobile applications using React Native, Expo, TypeScript, GraphQL, and modern architecture patterns.",
      "Shipping features across the product lifecycle with product, design, and backend teams to keep the apps scalable and user-centric.",
      "Improving reliability by optimizing GraphQL and REST API workflows, performance, and synchronization across Android and iOS.",
      "Contributing to architecture, debugging, testing, release management, and continuous team delivery practices.",
    ],
  },
  {
    role: "Freelance React Native Developer",
    company: "Independent Projects",
    period: "Jun 2024 - May 2025",
    points: [
      "Delivered React Native and React applications focused on scalability, performance, and polished user journeys.",
      "Implemented authentication flows, API integrations, and responsive UI systems for client-facing products.",
      "Owned end-to-end feature delivery including development, testing, iteration, and optimization.",
    ],
  },
];

const projects = [
  {
    name: "Minnote",
    year: "2025",
    type: "Production mobile product",
    highlight: "Secure note workflows",
    stack: ["React Native", "TypeScript", "GraphQL", "Prisma", "MongoDB", "Firebase"],
    summary:
      "Helped shape a note management platform with scalable mobile features, secure workflows, and performance-minded implementation.",
    actions: [
      { label: "Request walkthrough", href: createWhatsAppLink("Hi, I contacted you from your portfolio. I would like to know more about Minnote.") },
      { label: "GitHub Profile", href: "https://github.com/Udayasaran-kumar" },
    ],
  },
  {
    name: "NeuDoc IQ",
    year: "2026",
    type: "Docs and web platform",
    highlight: "Component-led documentation UX",
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
    summary:
      "Built responsive interfaces and reusable frontend modules for landing pages and documentation experiences with a strong focus on clarity and maintainability.",
    actions: [
      { label: "Ask about the build", href: createMailtoLink("Portfolio inquiry about NeuDoc IQ", "Hi, I contacted you from your portfolio. I would like to know more about NeuDoc IQ.") },
      { label: "LinkedIn", href: "https://linkedin.com/in/udayasaran-kumar-s-93822b244" },
    ],
  },
  {
    name: "Lendgage (Spark)",
    year: "2026",
    type: "FinTech automation stack",
    highlight: "Payments and realtime operations",
    stack: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "WebSockets",
      "Webhooks",
      "Razorpay",
      "Firebase",
      "Prisma",
      "AWS S3",
      "AWS SNS",
    ],
    summary:
      "Delivered payment automation, analytics, notifications, product catalog tooling, and secure authentication for commerce and subscription operations.",
    actions: [
      { label: "WhatsApp", href: createWhatsAppLink("Hi, I contacted you from your portfolio. I would like to know more about Lendgage (Spark).") },
      { label: "Email", href: createMailtoLink("Portfolio inquiry about Lendgage (Spark)", "Hi, I contacted you from your portfolio. I would like to know more about Lendgage (Spark).") },
    ],
  },
  {
    name: "InstaGrade",
    year: "2026",
    type: "AI grading platform",
    highlight: "AI-assisted evaluation flows",
    stack: ["React.js", "TypeScript", "FastAPI", "Python", "Azure AI", "OpenAI", "Cosmos DB"],
    summary:
      "Developed AI-assisted grading flows, PDF reporting, feedback generation, and analytics features for automated student evaluation.",
    actions: [
      { label: "Discuss project", href: createWhatsAppLink("Hi, I contacted you from your portfolio. I would like to know more about InstaGrade.") },
      { label: "Email", href: createMailtoLink("Portfolio inquiry about InstaGrade", "Hi, I contacted you from your portfolio. I would like to know more about InstaGrade.") },
    ],
  },
];

const education = [
  {
    school: "Masai School",
    detail: "Software Development",
    period: "2024 - 2025",
  },
  {
    school: "Sethu Institute of Technology",
    detail: "B.E. Mechanical Engineering, CGPA: 7.33/10",
    period: "2016 - 2020",
  },
];

const focusAreas = [
  "Cross-platform app architecture",
  "FinTech workflow automation",
  "Realtime data and API orchestration",
  "Performance tuning for production mobile apps",
];

const links = {
  github: "https://github.com/Udayasaran-kumar",
  linkedin: "https://linkedin.com/in/udayasaran-kumar-s-93822b244",
  email: emailLink,
  whatsapp: whatsappLink,
  phone: "tel:+918870407698",
  resume: "/Udayasaran-Kumar-Resume.pdf",
};

function IconMail() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M3 5h18v14H3V5zm2 2v.2L12 12l7-4.8V7H5zm14 10V9.4l-6.4 4.4a1 1 0 0 1-1.2 0L5 9.4V17h14z" fill="currentColor" />
    </svg>
  );
}

function IconWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 2a10 10 0 0 0-8.7 15l-1.3 5 5.1-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .7.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.3-5.8c-.2-.1-1.3-.7-1.5-.8-.2-.1-.3-.1-.5.1l-.7.8c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.5-.6.2-.4c.1-.1.1-.3 0-.4l-.7-1.7c-.1-.3-.3-.3-.5-.3H8.8c-.2 0-.4.1-.6.3a2.6 2.6 0 0 0-.8 1.9c0 1.1.8 2.2.9 2.4.1.1 1.6 2.4 3.9 3.4 2.2 1 2.2.6 2.6.6.4 0 1.3-.5 1.5-1 .2-.5.2-.9.1-1-.1-.1-.3-.2-.5-.3z" fill="currentColor" />
    </svg>
  );
}

function IconGitHub() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2a2.7 2.7 0 0 0-1.1-1.5c-.9-.6.1-.6.1-.6a2.1 2.1 0 0 1 1.5 1 2.2 2.2 0 0 0 3 .9c.1-.6.4-1 .7-1.2-2.3-.3-4.7-1.1-4.7-5a3.9 3.9 0 0 1 1-2.6 3.7 3.7 0 0 1 .1-2.6s.8-.3 2.7 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .4.9.4 1.8.1 2.6a3.9 3.9 0 0 1 1 2.6c0 3.9-2.4 4.7-4.7 5 .4.3.8 1 .8 2v3c0 .3.2.6.7.5A10 10 0 0 0 12 2z" fill="currentColor" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M5.5 8.3A1.8 1.8 0 1 0 5.5 4.7a1.8 1.8 0 0 0 0 3.6zM4 20h3V10H4v10zm5.2 0h3v-5.2c0-1.4.3-2.7 2-2.7 1.7 0 1.7 1.6 1.7 2.8V20h3v-5.7c0-2.8-.6-4.9-3.9-4.9-1.6 0-2.6.9-3 1.7h-.1V10h-2.8v10z" fill="currentColor" />
    </svg>
  );
}

function App() {
  return (
    <div className="page-shell">
      <div className="orb orb-coral" aria-hidden="true" />
      <div className="orb orb-teal" aria-hidden="true" />
      <header className="site-header">
        <div className="brand-block">
          <span className="eyebrow">Udayasaran Kumar S</span>
          <span className="status-pill">Open to product-driven mobile work</span>
        </div>
        <nav className="main-nav" aria-label="Primary">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="intro-ribbon" aria-label="Delivery strengths">
          <span>React Native systems</span>
          <span>Payments + automation</span>
          <span>AI-powered product workflows</span>
          <span>Cross-platform delivery</span>
        </section>

        <section className="hero-grid">
          <div className="hero-copy">
            <p className="kicker">React Native Developer</p>
            <h1>
              I build mobile products that feel calm on the surface and rigorous
              underneath.
            </h1>
            <p className="lead" id="about">
              React Native developer with 2+ years of hands-on experience across
              professional and freelance work, building cross-platform apps,
              FinTech workflows, AI-assisted products, and high-trust user
              experiences with React Native, Expo, TypeScript, GraphQL, and
              Firebase.
            </p>

            <div className="hero-actions">
              <a className="primary-button" href={links.resume} download>
                Download Resume
              </a>
              <a className="secondary-button" href={links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a className="secondary-button" href={links.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </div>

            <div className="contact-strip">
              <a href={links.email}>Email me</a>
              <a href={links.phone}>+91 8870407698</a>
              <a href={links.whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
              <a href={links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>

          <aside className="hero-panel">
            <div className="portrait-card">
              <img src="/profile.jpg" alt="Portrait of Udayasaran Kumar S" />
              <div className="portrait-caption">
                <span>Currently shipping</span>
                <strong>Cross-platform mobile systems</strong>
              </div>
            </div>

            <div className="signal-card">
              <div>
                <span className="signal-label">Current role</span>
                <strong>Software Engineer at NeuDayAI</strong>
              </div>
              <div>
                <span className="signal-label">Strengths</span>
                <strong>Mobile architecture, integrations, performance</strong>
              </div>
              <div>
                <span className="signal-label">Reach me</span>
                <strong>+91 8870407698</strong>
              </div>
            </div>
          </aside>
        </section>

        <section className="summary-band" aria-label="Focus areas">
          {focusAreas.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </section>

        <section className="section-block two-column-layout">
          <div>
            <p className="section-kicker">Professional Summary</p>
            <h2>Built for shipping, not just demos.</h2>
            <p className="section-copy">
              My work sits where product thinking, mobile engineering, and
              systems reliability overlap. I have experience integrating
              authentication, payments, realtime workflows, and API-heavy
              features while keeping the interaction layer fast, clear, and
              maintainable.
            </p>
          </div>

          <div className="metric-stack">
            <article>
              <strong>2+ years</strong>
              <span>Professional and freelance delivery across mobile and web.</span>
            </article>
            <article>
              <strong>4 major product themes</strong>
              <span>Mobile SaaS, documentation, FinTech automation, and AI tooling.</span>
            </article>
            <article>
              <strong>End-to-end execution</strong>
              <span>From API integration and UI delivery to testing and release readiness.</span>
            </article>
          </div>
        </section>

        <section className="section-block" id="experience">
          <div className="section-heading-row">
            <div>
              <p className="section-kicker">Experience</p>
              <h2>Recent roles and responsibilities.</h2>
            </div>
          </div>

          <div className="timeline-list">
            {experience.map((item) => (
              <article className="timeline-card" key={item.role}>
                <div className="timeline-header">
                  <div>
                    <h3>{item.role}</h3>
                    <p>{item.company}</p>
                  </div>
                  <span>{item.period}</span>
                </div>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block" id="work">
          <div className="section-heading-row">
            <div>
              <p className="section-kicker">Selected Work</p>
              <h2>Products shaped across mobile, AI, docs, and FinTech.</h2>
            </div>
            <a className="ghost-link" href={links.github} target="_blank" rel="noreferrer">
              Explore GitHub profile
            </a>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.name}>
                <div className="project-topline">
                  <span>{project.type}</span>
                  <strong>{project.year}</strong>
                </div>
                <p className="project-highlight">{project.highlight}</p>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <div className="tag-row">
                  {project.stack.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="project-actions">
                  {project.actions.map((action) => (
                    <a
                      key={action.label}
                      className="mini-action"
                      href={action.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {action.label}
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block toolkit-layout">
          <div>
            <p className="section-kicker">Technical Skills</p>
            <h2>Tooling that supports product velocity.</h2>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <article className="skill-card" key={skill.title}>
                <h3>{skill.title}</h3>
                <div className="tag-row">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block education-contact" id="contact">
          <div>
            <p className="section-kicker">Education</p>
            <h2>Training that led into software delivery.</h2>
            <div className="education-list">
              {education.map((item) => (
                <article key={item.school}>
                  <div>
                    <h3>{item.school}</h3>
                    <p>{item.detail}</p>
                  </div>
                  <span>{item.period}</span>
                </article>
              ))}
            </div>
          </div>

          <aside className="contact-card">
            <p className="section-kicker">Contact</p>
            <h2>Interested in mobile products with real complexity.</h2>
            <p>
              I like teams that care about product detail, system quality, and
              shipping steadily. If that matches your work, reach out.
            </p>
            <div className="contact-detail-stack">
              <a href={links.email}>ssaran3091998@gmail.com</a>
              <a href={links.phone}>+91 8870407698</a>
              <a href={links.whatsapp} target="_blank" rel="noreferrer">WhatsApp: hi I contacted you from your portfolio</a>
            </div>
            <div className="contact-actions">
              <a className="primary-button" href={links.email}>
                Send Email
              </a>
              <a className="secondary-button" href={links.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
              <a className="secondary-button" href={links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </aside>
        </section>
      </main>

      <div className="floating-dock" role="navigation" aria-label="Quick contact actions">
        <a href={links.email} aria-label="Send email">
          <IconMail />
          <span>Email</span>
        </a>
        <a href={links.whatsapp} target="_blank" rel="noreferrer" aria-label="Open WhatsApp chat">
          <IconWhatsApp />
          <span>WhatsApp</span>
        </a>
        <a href={links.github} target="_blank" rel="noreferrer" aria-label="Open GitHub profile">
          <IconGitHub />
          <span>GitHub</span>
        </a>
        <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="Open LinkedIn profile">
          <IconLinkedIn />
          <span>LinkedIn</span>
        </a>
      </div>
    </div>
  );
}

export default App;