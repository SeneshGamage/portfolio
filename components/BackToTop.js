"use client";
import { useEffect, useState } from "react";

export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 300);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <a href="#top" className={`top ${show ? "show" : ""}`} aria-hidden={!show} tabIndex={show ? 0 : -1} aria-label="Back to top">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z" />
      </svg>
      <span className="txt">back to top</span>
    </a>
  );
}