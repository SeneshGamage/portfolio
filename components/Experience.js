"use client";
import { useEffect, useRef, useState } from "react";
import { EXPERIENCE as ITEMS } from "../data/content";

const EXTRA_U = [0.52, 0.27, 0.5, 0.3]; // horizontal position of the 3rd, 4th... dots

// Builds one flowing line: down to dot 1, a loop on the left, dot 2, then S-curves for the rest.
function build(n, Cw, V) {
  const P = (u, v) => [u * Cw, v * V];
  const segs = [];
  const seg = (a, b, c, d) => segs.push([a, b, c, d]);
  //seg(P(0.36, 0), P(0.36, 0.12), P(0.56, 0.14), P(0.5, 0.3));
  //seg(P(0.5, 0.3), P(0.465, 0.395), P(0.47, 0.45), P(0.47, 0.5));
  seg(P(0.44, 0), P(0.44, 0.2), P(0.47, 0.3), P(0.47, 0.5));
  const dots = [P(0.47, 0.5)];
  let cur = [0.47, 0.5];
  if (n >= 2) {
    seg(P(0.47, 0.5), P(0.408, 0.792), P(0.365, 1.028), P(0.266, 1.102));
    seg(P(0.266, 1.102), P(0.204, 1.14), P(0.142, 1.071), P(0.135, 0.947));
    seg(P(0.135, 0.947), P(0.129, 0.842), P(0.166, 0.792), P(0.216, 0.805));
    seg(P(0.216, 0.805), P(0.278, 0.817), P(0.334, 0.916), P(0.34, 1.04));
    seg(P(0.34, 1.04), P(0.35, 1.29), P(0.3, 1.35), P(0.3, 1.55));
    dots.push(P(0.3, 1.55));
    cur = [0.3, 1.55];
  }
  for (let i = 2; i < n; i++) {
    const u = EXTRA_U[(i - 2) % EXTRA_U.length], v = cur[1] + 1;
    seg(P(...cur), P(cur[0], cur[1] + 0.5), P(u, v - 0.5), P(u, v));
    dots.push(P(u, v));
    cur = [u, v];
  }
  const H = (cur[1] + 0.65) * V; // the line runs on to the bottom of the grid
  seg(P(...cur), P(cur[0], cur[1] + 0.25), P(cur[0], cur[1] + 0.4), [cur[0] * Cw, H]);

  let d = `M${segs[0][0][0]} ${segs[0][0][1]}`;
  let len = 0, prev = segs[0][0];
  const samples = [{ x: prev[0], y: prev[1], len: 0 }];
  segs.forEach(([a, b, c, e]) => {
    d += ` C${b[0]} ${b[1]} ${c[0]} ${c[1]} ${e[0]} ${e[1]}`;
    for (let k = 1; k <= 40; k++) {
      const t = k / 40, m = 1 - t;
      const x = m * m * m * a[0] + 3 * m * m * t * b[0] + 3 * m * t * t * c[0] + t * t * t * e[0];
      const y = m * m * m * a[1] + 3 * m * m * t * b[1] + 3 * m * t * t * c[1] + t * t * t * e[1];
      len += Math.hypot(x - prev[0], y - prev[1]);
      prev = [x, y];
      samples.push({ x, y, len });
    }
  });
  // how far along the line each dot sits
  const dl = dots.map(([x, y]) => samples.reduce((b, s) => (Math.hypot(s.x - x, s.y - y) < Math.hypot(b.x - x, b.y - y) ? s : b)).len);
  return { d, H, len, dots, dl };
}

export default function Experience() {
  const box = useRef(null);
  const pathRef = useRef(null);
  const [lay, setLay] = useState(null);
  const [on, setOn] = useState("");
  const [key, setKey] = useState(0);

  useEffect(() => {
    let t;
    const f = () => { clearTimeout(t); t = setTimeout(() => setKey((k) => k + 1), 200); };
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);

  useEffect(() => {
    const W = box.current.clientWidth;
    const mobile = W < 760;
    const Cw = mobile ? W - 24 : Math.min(W * 0.75, 1400);
    const V = mobile ? Math.max(Cw, 300) * 0.95 : Math.max(window.innerHeight, 640) * 0.9;
    const g = build(ITEMS.length, Cw, V);
    setOn("");
    setLay({
      W, H: g.H, left0: (W - Cw) / 2, Cw, mobile, d: g.d, dots: g.dots, dl: g.dl,
      R: Math.max(11, Cw * 0.029), sw: mobile ? 2.5 : Math.max(3, Cw * 0.0036), total: g.len * 1.03,
    });
  }, [key]);

  // Reveal the line as you scroll (starts when the section top reaches 20% of the screen).
  useEffect(() => {
    if (!lay) return;
    const el = box.current, path = pathRef.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target = 0, cur = 0, raf, running = false, shown = "";
    const read = () => {
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      target = Math.min(1, Math.max(0, (vh * 0.2 - r.top) / Math.max(1, r.height - vh * 0.6)));
    };
    const tick = () => {
      cur = still ? target : cur + (target - cur) * 0.1;
      const drawn = cur * lay.total;
      path.style.strokeDashoffset = String(lay.total - drawn);
      const k = lay.dl.map((l) => (drawn >= l ? 1 : 0)).join("");
      if (k !== shown) { shown = k; setOn(k); }
      if (Math.abs(target - cur) > 0.0004) raf = requestAnimationFrame(tick);
      else running = false;
    };
    const kick = () => {
      read();
      if (!running) { running = true; raf = requestAnimationFrame(tick); }
    };
    kick();
    window.addEventListener("scroll", kick, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", kick); };
  }, [lay]);

  return (
    <div ref={box} className="xp" style={{ height: lay ? lay.H : 900 }}>
      {lay && (
        <>
          <svg className="xp-canvas" width={lay.W} height={lay.H} viewBox={`0 0 ${lay.W} ${lay.H}`} fill="none" aria-hidden="true">
            <g transform={`translate(${lay.left0} 0)`}>
              <path ref={pathRef} className="xp-path" d={lay.d} strokeWidth={lay.sw} strokeLinecap="round" strokeDasharray={lay.total} strokeDashoffset={lay.total} />
              {lay.dots.map(([x, y], i) => (
                <circle key={i} className={`xp-ball ${on[i] === "1" ? "on" : ""}`} cx={x} cy={y} r={lay.R} />
              ))}
            </g>
          </svg>
          {ITEMS.map((it, i) => {
            const [dx, dy] = lay.dots[i];
            const x = lay.left0 + dx;
            const cls = on[i] === "1" ? "in" : "";
            const left = x + lay.R + lay.Cw * (lay.mobile ? 0.06 : 0.07);
            const width = Math.max(120, Math.min(580, lay.W - left - (lay.mobile ? 12 : 30)));
            return (
              <div key={i}>
                <div className={`xp-year ${cls}`} style={{ top: dy, right: lay.W - (x - lay.R - lay.R * 0.6) }}>{it.year}</div>
                <div className={`xp-text ${cls}`} style={{ top: dy, left, width }}>
                  {it.logo && (() => {
                    const img = <img className="xp-logo" src={it.logo} alt={it.url ? "" : it.org} onError={(e) => (e.currentTarget.style.display = "none")} />;
                    return it.url ? <a href={it.url} target="_blank" rel="noopener noreferrer" loading="lazy" decoding="async" aria-label={it.org}>{img}</a> : img;
                  })()}
                  <p className="xp-line">{it.when} ({it.org}):</p>
                  <p className="xp-role">{it.role}</p>
                </div>
              </div>
            );
          })}
        </>
      )}
    </div>
  );
}