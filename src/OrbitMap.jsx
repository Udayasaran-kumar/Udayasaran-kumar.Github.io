import React, { useEffect, useMemo, useRef, useState } from "react";
import { projects, rings } from "./data.js";

const SIZE = 640;
const C = SIZE / 2;
const RADII = { work: 118, agents: 198, builds: 278 };
const SPEED = { work: 0.012, agents: -0.008, builds: 0.005 }; // radians per second

/* Interactive "solar system": each project is a planet. Click or tab to a planet to open it. */
export default function OrbitMap() {
  const [selectedId, setSelectedId] = useState("devpilot");
  const [paused, setPaused] = useState(false);
  const [t, setT] = useState(0);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce.current) return undefined;
    let raf = 0;
    let last = performance.now();
    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!paused && !document.hidden) setT((v) => v + dt);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused]);

  const placed = useMemo(() => {
    const byRing = rings.map((r) => projects.filter((p) => p.ring === r.id));
    return byRing.flatMap((list, ri) =>
      list.map((p, i) => {
        const ring = rings[ri];
        const base = (i / list.length) * Math.PI * 2 + ri * 0.7;
        const angle = base + SPEED[ring.id] * t;
        const r = RADII[ring.id];
        return { ...p, color: ring.color, x: C + r * Math.cos(angle), y: C + r * Math.sin(angle) };
      }),
    );
  }, [t]);

  const selected = projects.find((p) => p.id === selectedId);
  const selRing = rings.find((r) => r.id === selected.ring);

  return (
    <div className="orbit-layout">
      <div
        className="orbit-stage"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="group" aria-label="Project orbit map">
          <defs>
            <radialGradient id="sun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff4d6" />
              <stop offset="55%" stopColor="#ffb347" />
              <stop offset="100%" stopColor="#ff7a3d" stopOpacity="0" />
            </radialGradient>
          </defs>
          {rings.map((r) => (
            <circle key={r.id} cx={C} cy={C} r={RADII[r.id]} className="orbit-ring" style={{ stroke: r.color }} />
          ))}
          <circle cx={C} cy={C} r="70" fill="url(#sun)" />
          <text x={C} y={C - 3} className="sun-label">Udayasaran</text>
          <text x={C} y={C + 16} className="sun-sub">Software Engineer</text>
          {placed.map((p) => {
            const active = p.id === selectedId;
            return (
              <g
                key={p.id}
                className={`planet${active ? " is-active" : ""}`}
                transform={`translate(${p.x} ${p.y})`}
                role="button"
                tabIndex={0}
                aria-pressed={active}
                aria-label={`${p.name}: ${p.kind}`}
                onClick={() => setSelectedId(p.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId(p.id);
                  }
                }}
              >
                <circle r={active ? 15 : 11} fill={p.color} className="planet-body" />
                {active && <circle r="22" className="planet-halo" style={{ stroke: p.color }} />}
                <text y={active ? 36 : 28} className="planet-label">{p.name}</text>
              </g>
            );
          })}
        </svg>
        <div className="planet-picker" role="group" aria-label="Pick a project">
          {projects.map((p) => {
            const ring = rings.find((r) => r.id === p.ring);
            return (
              <button
                key={p.id}
                type="button"
                className={p.id === selectedId ? "is-active" : ""}
                style={{ "--accent": ring.color }}
                aria-pressed={p.id === selectedId}
                onClick={() => setSelectedId(p.id)}
              >
                {p.name}
              </button>
            );
          })}
        </div>
        <ul className="orbit-legend" aria-label="Orbit rings">
          {rings.map((r) => (
            <li key={r.id}>
              <span className="dot" style={{ background: r.color }} />
              {r.label}
            </li>
          ))}
        </ul>
      </div>

      <article className="planet-card" aria-live="polite" style={{ "--accent": selRing.color }}>
        <p className="card-kicker">
          {selRing.short} · {selected.year}
        </p>
        <h3>{selected.name}</h3>
        <p className="card-kind">{selected.kind}</p>
        <p>{selected.summary}</p>
        <ul className="card-points">
          {selected.points.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
        <ul className="chips">
          {selected.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="card-actions">
          {selected.links.map((l) => (
            <a key={l.href} className="btn btn-ghost" href={l.href} target="_blank" rel="noreferrer">
              {l.label} ↗
            </a>
          ))}
          {selected.note && <span className="card-note">{selected.note}</span>}
        </div>
      </article>
    </div>
  );
}
