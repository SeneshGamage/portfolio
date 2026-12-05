"use client";
import { useEffect, useState } from "react";

// Full-screen loader that fades out once the page has loaded (shown for at least 0.7s).
export default function LoadingScreen() {
  const [hide, setHide] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const done = () => setTimeout(() => setHide(true), Math.max(0, 700 - (Date.now() - start)));
    if (document.readyState === "complete") { done(); return; }
    window.addEventListener("load", done);
    return () => window.removeEventListener("load", done);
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