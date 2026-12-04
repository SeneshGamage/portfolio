"use client";
import { useEffect, useState } from "react";

// On phones the menu hides when you scroll down and returns when you scroll up.
export default function Header() {
  const [hide, setHide] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setHide(window.innerWidth <= 820 && y > 80 && y > last);
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={hide ? "hide" : ""}>
      <nav className="nav" aria-label="Main">
        <a className="logo" href="/">dl</a>
        <ul>
          <li><a href="/#skills">Skills</a></li>
          <li><a href="/#work">My Work</a></li>
          <li><a href="/#experience">Experience</a></li>
          <li><a href="/#referrals">Referrals</a></li>
          <li><a href="/#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}