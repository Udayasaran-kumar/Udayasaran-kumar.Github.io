import React from "react";
import Starfield from "./Starfield.jsx";
import OrbitMap from "./OrbitMap.jsx";
import { education, experience, links, mail, projects, rings, skills } from "./data.js";

const publicBuilds = projects.filter((p) => p.ring !== "work").length;
const liveApps = projects.filter((p) => p.links.some((l) => l.label === "Live" || l.label === "Play")).length;

function Icon({ d }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={d} fill="currentColor" />
    </svg>
  );
}
const ICONS = {
  mail: "M3 5h18v14H3V5zm2 2v.2L12 12l7-4.8V7H5zm14 10V9.4l-6.4 4.4a1 1 0 0 1-1.2 0L5 9.4V17h14z",
  github:
    "M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2a2.7 2.7 0 0 0-1.1-1.5c-.9-.6.1-.6.1-.6a2.1 2.1 0 0 1 1.5 1 2.2 2.2 0 0 0 3 .9c.1-.6.4-1 .7-1.2-2.3-.3-4.7-1.1-4.7-5a3.9 3.9 0 0 1 1-2.6 3.7 3.7 0 0 1 .1-2.6s.8-.3 2.7 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .4.9.4 1.8.1 2.6a3.9 3.9 0 0 1 1 2.6c0 3.9-2.4 4.7-4.7 5 .4.3.8 1 .8 2v3c0 .3.2.6.7.5A10 10 0 0 0 12 2z",
  linkedin:
    "M5.5 8.3A1.8 1.8 0 1 0 5.5 4.7a1.8 1.8 0 0 0 0 3.6zM4 20h3V10H4v10zm5.2 0h3v-5.2c0-1.4.3-2.7 2-2.7 1.7 0 1.7 1.6 1.7 2.8V20h3v-5.7c0-2.8-.6-4.9-3.9-4.9-1.6 0-2.6.9-3 1.7h-.1V10h-2.8v10z",
  whatsapp:
    "M12 2a10 10 0 0 0-8.7 15l-1.3 5 5.1-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .7.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.3-5.8c-.2-.1-1.3-.7-1.5-.8-.2-.1-.3-.1-.5.1l-.7.8c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.5-.6.2-.4c.1-.1.1-.3 0-.4l-.7-1.7c-.1-.3-.3-.3-.5-.3H8.8c-.2 0-.4.1-.6.3a2.6 2.6 0 0 0-.8 1.9c0 1.1.8 2.2.9 2.4.1.1 1.6 2.4 3.9 3.4 2.2 1 2.2.6 2.6.6.4 0 1.3-.5 1.5-1 .2-.5.2-.9.1-1-.1-.1-.3-.2-.5-.3z",
};

export default function App() {
  return (
    <>
      <Starfield />
      <div className="aurora" aria-hidden="true">
        <span className="blob blob-1" />
        <span className="blob blob-2" />
        <span className="blob blob-3" />
      </div>
      <div className="grid-glow" aria-hidden="true" />
      <a className="skip" href="#main">Skip to content</a>

      <header className="site-header">
        <a className="brand" href="#top">
          <span className="brand-dot" aria-hidden="true" />
          Udayasaran Kumar S
        </a>
        <nav aria-label="Primary">
          <a href="#orbit">Orbit</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-grid">
          <div className="hero-copy">
          <p className="status-pill">
            <span className="pulse" aria-hidden="true" /> Open to remote full-stack, React Native and AI engineering roles
          </p>
          <h1>
            I build products in TypeScript, and AI agents that <em>prove</em> their fixes.
          </h1>
          <p className="lead">
            Software engineer with 2.5 years across React, React Native and Node.js. At NeuDay AI I ship mobile apps,
            APIs and data-quality tools for an AI document product. On my own, I build agents that only accept a fix once
            the original failure is shown to pass.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={links.resume} download>
              Download résumé
            </a>
            <a className="btn btn-ghost" href="#orbit">
              Explore my work
            </a>
            <a className="btn btn-ghost" href={links.email} target="_blank" rel="noreferrer">
              Email me
            </a>
          </div>
          </div>
          <figure className="portrait">
            <div className="portrait-orbit orbit-a" aria-hidden="true"><span /></div>
            <div className="portrait-orbit orbit-b" aria-hidden="true"><span /></div>
            <div className="portrait-frame">
              <img src="./profile.jpg" alt="Udayasaran Kumar S" width="613" height="407" />
            </div>
            <figcaption className="portrait-tag">
              <span className="pulse" aria-hidden="true" /> Udayasaran Kumar S · Software Engineer
            </figcaption>
          </figure>
          </div>
          <dl className="stats">
            <div>
              <dt>2.5 yrs</dt>
              <dd>shipping TypeScript</dd>
            </div>
            <div>
              <dt>30+</dt>
              <dd>React Native screens in production</dd>
            </div>
            <div>
              <dt>{publicBuilds}</dt>
              <dd>public builds, {liveApps} live</dd>
            </div>
            <div>
              <dt>Madurai</dt>
              <dd>India · remote, IST</dd>
            </div>
          </dl>
        </section>

        <section className="section" id="orbit" aria-labelledby="orbit-title">
          <div className="section-head">
            <p className="kicker">Orbit map</p>
            <h2 id="orbit-title">Everything I've built, in one system.</h2>
            <p className="section-sub">
              Inner ring: product work at NeuDay AI. Middle: AI agents. Outer: hackathon and side builds. Click or tab to a
              planet.
            </p>
          </div>
          <OrbitMap />
        </section>

        <section className="section" id="experience" aria-labelledby="exp-title">
          <div className="section-head">
            <p className="kicker">Experience</p>
            <h2 id="exp-title">Where I've shipped.</h2>
          </div>
          <div className="timeline">
            {experience.map((job) => (
              <article className="panel job" key={job.role}>
                <div className="job-head">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="muted">{job.company}</p>
                  </div>
                  <span className="period">{job.period}</span>
                </div>
                <ul>
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="projects" aria-labelledby="proj-title">
          <div className="section-head">
            <p className="kicker">Projects</p>
            <h2 id="proj-title">The same work, as a list.</h2>
          </div>
          {rings.map((ring) => (
            <div className="project-group" key={ring.id} style={{ "--accent": ring.color }}>
              <h3 className="group-title">
                <span className="dot" style={{ background: ring.color }} /> {ring.label}
              </h3>
              <div className="project-grid">
                {projects
                  .filter((p) => p.ring === ring.id)
                  .map((p) => (
                    <article className="panel project" key={p.id}>
                      <p className="card-kicker">
                        {p.kind} · {p.year}
                      </p>
                      <h4>{p.name}</h4>
                      <p>{p.summary}</p>
                      <ul className="chips">
                        {p.stack.slice(0, 5).map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                      <div className="card-actions">
                        {p.links.length ? (
                          p.links.map((l) => (
                            <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                              {l.label} ↗
                            </a>
                          ))
                        ) : (
                          <a href={mail(`About ${p.name}`, `Hi Udayasaran, I'd like a walkthrough of ${p.name}.`)} target="_blank" rel="noreferrer">
                            Ask for a walkthrough
                          </a>
                        )}
                      </div>
                    </article>
                  ))}
              </div>
            </div>
          ))}
        </section>

        <section className="section two-col" aria-label="Skills and education">
          <div>
            <div className="section-head">
              <p className="kicker">Skills</p>
              <h2>Toolkit.</h2>
            </div>
            <div className="skills">
              {skills.map((g) => (
                <div className="panel" key={g.title}>
                  <h3>{g.title}</h3>
                  <ul className="chips">
                    {g.items.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="section-head">
              <p className="kicker">Education</p>
              <h2>Training.</h2>
            </div>
            <div className="panel">
              <ul className="edu">
                {education.map((e) => (
                  <li key={e.school}>
                    <strong>{e.school}</strong>
                    <span>{e.detail}</span>
                    <span className="muted">{e.period}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <div className="panel contact-card">
            <p className="kicker">Contact</p>
            <h2 id="contact-title">Hiring for a remote role? Let's talk.</h2>
            <p className="section-sub">Based in Madurai, India. Notice period: up to 60 days.</p>
            <div className="contact-links">
              <a href={links.email} target="_blank" rel="noreferrer">
                <Icon d={ICONS.mail} /> {links.emailPlain}
              </a>
              <a href={links.whatsapp} target="_blank" rel="noreferrer">
                <Icon d={ICONS.whatsapp} /> WhatsApp
              </a>
              <a href={links.linkedin} target="_blank" rel="noreferrer">
                <Icon d={ICONS.linkedin} /> LinkedIn
              </a>
              <a href={links.github} target="_blank" rel="noreferrer">
                <Icon d={ICONS.github} /> GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Udayasaran Kumar S · Built with React and Vite</p>
      </footer>
    </>
  );
}
