"use client";
import { useEffect, useState } from "react";

// Full-screen loader that fades out once the page has loaded (shown for at least 0.7s).
// While it covers the page, it puts you back where you were (or at the #section in the address).
export default function LoadingScreen() {
  const [hide, setHide] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const key = "scroll:" + window.location.pathname;
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    const save = () => { try { sessionStorage.setItem(key, String(window.scrollY)); } catch {} };
    window.addEventListener("pagehide", save);

    const nav = performance.getEntriesByType("navigation")[0];
    const reloaded = !!nav && (nav.type === "reload" || nav.type === "back_forward");
    const start = Date.now();
    let r1, r2, timer;

    const settle = () => {
      let y = 0;
      try { y = Number(sessionStorage.getItem(key)) || 0; } catch {}
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (reloaded && y > 0) window.scrollTo({ top: y, left: 0, behavior: "instant" });
      else if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
      window.dispatchEvent(new Event("scroll-restored"));
      document.documentElement.classList.add("smooth"); // smooth scrolling only after the page has settled
    };

    const finish = () => {
      // wait two frames so every section has its final height
      r1 = requestAnimationFrame(() => {
        r2 = requestAnimationFrame(() => {
          settle();
          timer = setTimeout(() => setHide(true), Math.max(0, 700 - (Date.now() - start)));
        });
      });
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish);

    return () => {
      window.removeEventListener("pagehide", save);
      window.removeEventListener("load", finish);
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!hide) return;
    const t = setTimeout(() => setGone(true), 700);
    return () => clearTimeout(t);
  }, [hide]);

  if (gone) return null;
  return (
    <div className={`ls ${hide ? "hide" : ""}`} role="status" aria-label="Loading" aria-hidden={hide}>
      <div className="ls-dots"><span className="ls-dot" /><span className="ls-dot" /><span className="ls-dot" /></div>
    </div>
  );
}