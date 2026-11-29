"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

// Edit these entries. Add as many as you like; the section grows automatically.
const ITEMS = [
  { year: "20XX", when: "20XX - Today", org: "University of Colombo School of Computing", role: "BSc in Computer Science" },
  { year: "20XX", when: "20XX - 20XX", org: "WSO2", role: "Site Reliability Engineering Intern" },
];
const STEP = 230;

export default function Experience() {
  const box = useRef(null);
  const cv = useRef(null);
  const [pts, setPts] = useState([]);
  const [p, setP] = useState(0);
  const [key, setKey] = useState(0);
  const H = ITEMS.length * STEP + 120;

  useEffect(() => {
    const on = () => setKey((k) => k + 1);
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);

  useEffect(() => {
    const el = box.current;
    const W = el.clientWidth;
    const mobile = W < 700;
    const cx = mobile ? 28 : W * 0.3;
    const amp = mobile ? 10 : Math.min(120, W * 0.1);
    const n = ITEMS.length;
    const ink = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#2b2f5a";

    const ctrl = [];
    const k = n * 2 + 1;
    for (let i = 0; i <= k; i++) ctrl.push(new THREE.Vector3(cx + Math.sin(i * 1.3) * amp, -(60 + ((H - 120) * i) / k), 0));
    const curve = new THREE.CatmullRomCurve3(ctrl);

    const renderer = new THREE.WebGLRenderer({ canvas: cv.current, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    const scene = new THREE.Scene();
    const cam = new THREE.OrthographicCamera(0, W, 0, -H, -10, 10);

    const SEG = 300, RAD = 8;
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, SEG, 2.5, RAD, false), new THREE.MeshBasicMaterial({ color: ink }));
    scene.add(tube);

    const marks = ITEMS.map((_, i) => {
      const t = (i + 0.5) / n;
      const v = curve.getPointAt(t);
      const m = new THREE.Mesh(new THREE.SphereGeometry(13, 28, 28), new THREE.MeshBasicMaterial({ color: ink }));
      m.position.copy(v);
      m.scale.setScalar(0.001);
      scene.add(m);
      return { m, t, y: -v.y, x: v.x };
    });
    setPts(marks.map(({ t, x, y }) => ({ t, x, y })));

    let prog = 0, raf;
    const read = () => {
      const r = el.getBoundingClientRect();
      prog = Math.min(1, Math.max(0, (window.innerHeight * 0.7 - r.top - 60) / (H - 120)));
      setP(prog);
    };
    read();
    window.addEventListener("scroll", read, { passive: true });

    const loop = () => {
      tube.geometry.setDrawRange(0, Math.floor(prog * SEG) * RAD * 6);
      marks.forEach((o) => {
        const target = prog >= o.t - 0.02 ? 1 : 0.001;
        o.m.scale.setScalar(o.m.scale.x + (target - o.m.scale.x) * 0.15);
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
    };
  }, [key, H]);

  return (
    <div ref={box} className="xp" style={{ height: H }}>
      <canvas ref={cv} className="xp-canvas" />
      {pts.map((o, i) => (
        <div key={i} className={`xp-item ${p >= o.t - 0.02 ? "in" : ""}`} style={{ top: o.y - 26, left: o.x + 34 }}>
          <small>{ITEMS[i].year} | {ITEMS[i].when}</small>
          <b>{ITEMS[i].role}</b>
          <span>{ITEMS[i].org}</span>
        </div>
      ))}
      {pts.map((o, i) => (
        <div key={"y" + i} className={`xp-bigyear ${p >= o.t - 0.02 ? "in" : ""}`} style={{ top: o.y - 22, right: `calc(100% - ${o.x - 34}px)` }}>
          {ITEMS[i].year}
        </div>
      ))}
    </div>
  );
}
