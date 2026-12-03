"use client";
import { useEffect, useRef, useState } from "react";

export default function ReferralCarousel({ items }) {
  const row = useRef(null);
  const [paused, setPaused] = useState(false);

  const move = (dir) => {
    const el = row.current;
    if (!el || !el.firstElementChild) return;
    const step = el.firstElementChild.offsetWidth + 22;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    if (dir > 0 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir < 0 && el.scrollLeft <= 4) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  // Auto-advance every 4s; pauses on hover, focus and touch, and for reduced motion.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => move(1), 4000);
    return () => clearInterval(id);
  }, [paused]);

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
      <button className="arrow" aria-label="Previous referral" onClick={() => move(-1)}>&larr;</button>
      <div className="track" ref={row} tabIndex={0} aria-label="Referrals">
        {items.map((r) => (
          <blockquote className="card ref" key={r.id}>
            <p>&ldquo;{r.comment}&rdquo;</p>
            <footer><b>{r.name}</b><span>{r.designation}, {r.company}</span></footer>
          </blockquote>
        ))}
      </div>
      <button className="arrow" aria-label="Next referral" onClick={() => move(1)}>&rarr;</button>
    </div>
  );
}
