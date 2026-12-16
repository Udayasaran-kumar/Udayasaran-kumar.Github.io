import React, { useEffect, useRef } from "react";

/* A light, canvas-drawn starfield behind the page. Static when the visitor prefers reduced motion. */
export default function Starfield() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars = [];
    let raf = 0;
    let meteor = null;
    let w = 0;
    let h = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(340, (w * h) / 4500));
      const tints = ["#e8ecff", "#e8ecff", "#e8ecff", "#bfe9ff", "#ffe2b8", "#d9ccff"];
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() < 0.08 ? Math.random() * 1.2 + 1.3 : Math.random() * 1.2 + 0.3,
        c: tints[Math.floor(Math.random() * tints.length)],
        a: Math.random() * 0.6 + 0.35,
        tw: Math.random() * Math.PI * 2,
        v: Math.random() * 0.06 + 0.01,
      }));
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const alpha = reduce ? s.a : s.a * (0.65 + 0.35 * Math.sin(t / 900 + s.tw));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.c;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (!reduce) {
          s.y += s.v;
          if (s.y > h + 2) {
            s.y = -2;
            s.x = Math.random() * w;
          }
        }
      }
      ctx.globalAlpha = 1;
      if (!reduce) {
        if (!meteor && Math.random() < 0.004) {
          meteor = { x: Math.random() * w * 0.8 + w * 0.2, y: Math.random() * h * 0.4, life: 0 };
        }
        if (meteor) {
          meteor.life += 1;
          const len = 120;
          const x = meteor.x - meteor.life * 7;
          const y = meteor.y + meteor.life * 3.5;
          const g = ctx.createLinearGradient(x, y, x + len, y - len / 2);
          const fade = Math.max(0, 1 - meteor.life / 60);
          g.addColorStop(0, `rgba(255,255,255,${0.9 * fade})`);
          g.addColorStop(1, "rgba(255,255,255,0)");
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + len, y - len / 2);
          ctx.stroke();
          if (meteor.life > 60) meteor = null;
        }
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    draw(0);
    window.addEventListener("resize", resize);
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) raf = requestAnimationFrame(draw);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className="starfield" aria-hidden="true" />;
}
