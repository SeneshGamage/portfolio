"use client";
import { useEffect, useState } from "react";

// Desktop: shows after you scroll down. Phone: appears when you scroll up, hides when you scroll down or stop.
export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let last = window.scrollY, t;
    const on = () => {
      const y = window.scrollY;
      if (window.innerWidth <= 820) {
        clearTimeout(t);
        const up = y < last;
        setShow(y > 300 && up);
        if (y > 300 && up) t = setTimeout(() => setShow(false), 3000);
      } else {
        setShow(y > 300);
      }
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener("scroll", on); };
  }, []);
  return (
    <a href="#top" className={`top ${show ? "show" : ""}`} aria-hidden={!show} tabIndex={show ? 0 : -1} aria-label="Back to top">
      <span className="arr">&uarr;</span>
      <span className="txt">back to top</span>
    </a>
  );
}