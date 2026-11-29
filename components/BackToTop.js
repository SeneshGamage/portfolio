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
    <a href="#top" className={`top ${show ? "show" : ""}`} aria-hidden={!show} tabIndex={show ? 0 : -1}>
      &uarr;&nbsp;back to top
    </a>
  );
}
