"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

// Edit these entries. Put logo files in public/logos/ and set the path (or leave "" for no logo).
const ITEMS = [
  { year: "20XX", when: "20XX - Today", org: "University of Colombo School of Computing", role: "BSc in Computer Science", logo: "/logos/ucsc.png" },
  { year: "20XX", when: "20XX - 20XX", org: "WSO2", role: "Site Reliability Engineering Intern", logo: "/logos/wso2.png" },
];
const SEG = 600, RAD = 8;

export default function Experience() {
  const box = useRef(null);
  const cv = useRef(null);
  const [lay, setLay] = useState({ W: 0, H: 0, R: 46, mobile: false, pts: [] });
  const [drawn, setDrawn] = useState(0);
  const [key, setKey] = useState(0);

  useEffect(() => {
    let t;
    const on = () => { clearTimeout(t); t = setTimeout(() => setKey((k) => k + 1), 200); };
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);

  useEffect(() => {
    const el = box.current;
    const W = el.clientWidth;
    const mobile = W < 760;
    const vh = mobile ? 420 : Math.max(window.innerHeight, 640); // height given to each entry
    const n = ITEMS.length;
    const H = n * vh;
    const R = mobile ? 14 : 46;
    const ink = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#30355d";

    // Path: enters from the top, bends around each dot, and runs down to the end of the grid.
    const dotX = (i) => (mobile ? W * (i % 2 ? 0.4 : 0.3) : W * (i % 2 ? 0.42 : 0.48));
    const bend = mobile ? W * 0.1 : W * 0.06;
    const ctrl = [[dotX(0) - bend * 1.2, 0]];
    ITEMS.forEach((_, i) => {
      const s = i % 2 ? -1 : 1, x = dotX(i), y = (i + 0.5) * vh;
      ctrl.push([x - s * bend, y - 0.36 * vh], [x, y], [x - s * bend * 0.9, y + 0.34 * vh]);
    });
    ctrl.push([dotX(n - 1), H]);
    const curve = new THREE.CatmullRomCurve3(ctrl.map(([x, y]) => new THREE.Vector3(x, -y, 0)));

    const ys = [];
    for (let j = 0; j <= SEG; j++) ys.push(-curve.getPointAt(j / SEG).y);
    const pts = ITEMS.map((_, i) => {
      const y = (i + 0.5) * vh;
      let j = 0;
      while (j < SEG && ys[j] < y) j++;
      return { x: dotX(i), y, j };
    });
    setLay({ W, H, R, mobile, pts });

    const renderer = new THREE.WebGLRenderer({ canvas: cv.current, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    const scene = new THREE.Scene();
    const cam = new THREE.OrthographicCamera(0, W, 0, -H, -10, 10);
    const mat = new THREE.MeshBasicMaterial({ color: ink });
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, SEG, mobile ? 2 : 2.5, RAD, false), mat);
    scene.add(tube);
    const dotGeo = new THREE.CircleGeometry(R, 56);
    const dots = pts.map((o) => {
      const m = new THREE.Mesh(dotGeo, mat);
      m.position.set(o.x, -o.y, 0);
      m.scale.setScalar(0.001);
      scene.add(m);
      return m;
    });

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target = 0, cur = 0, raf;
    const read = () => {
      const r = el.getBoundingClientRect();
      const yDraw = window.innerHeight * 0.62 - r.top;
      let j = 0;
      while (j < SEG && ys[j] < yDraw) j++;
      if (r.bottom <= window.innerHeight + 40) j = SEG; // finish the line at the end of the grid
      target = j;
      setDrawn(j);
    };
    read();
    window.addEventListener("scroll", read, { passive: true });

    const loop = () => {
      cur = still ? target : cur + (target - cur) * 0.18;
      tube.geometry.setDrawRange(0, Math.round(cur) * RAD * 6);
      dots.forEach((m, i) => {
        const goal = cur >= pts[i].j ? 1 : 0.001;
        m.scale.setScalar(still ? goal : m.scale.x + (goal - m.scale.x) * 0.16);
      });
      renderer.render(scene, cam);
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", read);
      renderer.dispose();
      tube.geometry.dispose();
      dotGeo.dispose();
      mat.dispose();
    };
  }, [key]);

  const { W, H, R, mobile, pts } = lay;
  return (
    <div ref={box} className="xp" style={{ height: H || ITEMS.length * 420 }}>
      <canvas ref={cv} className="xp-canvas" />
      {pts.map((o, i) => {
        const it = ITEMS[i];
        const on = drawn >= o.j - 1 ? "in" : "";
        const left = mobile ? W * 0.58 : o.x + R + W * 0.1;
        const gap = mobile ? 8 : 24;
        return (
          <div key={i}>
            <div className={`xp-year ${on}`} style={{ top: o.y, right: W - (o.x - R - gap) }}>{it.year}</div>
            <div className={`xp-text ${on}`} style={{ top: o.y, left, width: Math.max(120, Math.min(580, W - left - (mobile ? 14 : 30))) }}>
              {it.logo && <img className="xp-logo" src={it.logo} alt="" onError={(e) => (e.currentTarget.style.display = "none")} />}
              <p className="xp-line">{it.when} ({it.org}):</p>
              <p className="xp-role">{it.role}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}