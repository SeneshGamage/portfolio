"use client";
import { useEffect, useRef, useState } from "react";

export default function ReferralCarousel({ items }) {
  const row = useRef(null);
  const [paused, setPaused] = useState(false);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    const el = row.current;
    const check = () => setScrollable(el.scrollWidth > el.clientWidth + 4);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [items.length]);

  const move = (dir) => {
    const el = row.current;
    if (!el || !el.firstElementChild) return;
    const step = el.firstElementChild.offsetWidth + 22;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    if (dir > 0 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir < 0 && el.scrollLeft <= 4) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  // Auto-advance only when there are more cards than fit; pauses on hover, focus and touch.
  useEffect(() => {
    if (!scrollable || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => move(1), 4000);
    return () => clearInterval(id);
  }, [paused, scrollable]);

  return (
    <div
      className="car"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setTimeout(() => setPaused(false), 5000)}
    >
      {scrollable && <button className="arrow" aria-label="Previous referral" onClick={() => move(-1)}>&larr;</button>}
      <div className="track" ref={row} tabIndex={0} aria-label="Referrals">
        {items.map((r) => (
          <blockquote className="card ref" key={r.id}>
            <p>&ldquo;{r.comment}&rdquo;</p>
            <footer><b>{r.name}</b><span>{r.designation}, {r.company}</span></footer>
          </blockquote>
        ))}
      </div>
      {scrollable && <button className="arrow" aria-label="Next referral" onClick={() => move(1)}>&rarr;</button>}
    </div>
  );
}