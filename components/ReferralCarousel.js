"use client";
import { useEffect, useRef, useState } from "react";

const L = (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const R = (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

// Used only on localhost: open /?demo=13 to fake that many referrals and test the dots.
const SAMPLE = [
  { name: "Jane Doe", designation: "Engineering Manager", company: "Example Corp", comment: "Don picks things up quickly and delivers clean, reliable work." },
  { name: "John Smith", designation: "Senior Engineer", company: "Sample Systems", comment: "A great teammate who explains ideas clearly and always follows through." },
  { name: "Sam Lee", designation: "Team Lead", company: "Demo Labs", comment: "Curious, careful and kind. He finished a tricky integration early." },
];

export default function ReferralCarousel({ items: given }) {
  const [items, setItems] = useState(given);
  const [v, setV] = useState(3); // cards in view: 3 on desktop, 2 on tablet, 1 on phones
  const [pos, setPos] = useState(0);
  const [hold, setHold] = useState(false);
  const touchX = useRef(null);

  useEffect(() => {
    if (process.env.NODE_ENV === "production") return;
    const d = Number(new URLSearchParams(window.location.search).get("demo"));
    if (d > 0) setItems(Array.from({ length: d }, (_, i) => ({ id: "demo" + i, ...SAMPLE[i % SAMPLE.length] })));
  }, []);

  useEffect(() => {
    const f = () => setV(window.innerWidth <= 820 ? 1 : window.innerWidth <= 1024 ? 2 : 3);
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);

  const few = items.length <= 6; // few referrals: one dot each. Many: one dot per page.
  const shown = few ? items : items.slice(0, 6 * v); // newest first
  const cnt = shown.length;
  const pages = Math.ceil(cnt / v);
  const maxPos = Math.max(0, cnt - v);
  const at = Math.min(pos, maxPos);
  const page = Math.min(pages - 1, Math.ceil(at / v));
  const dots = few ? cnt : pages;
  const showDots = cnt > v;

  const go = (d) =>
    setPos(() => {
      if (few) {
        let q = at + d;
        if (q > maxPos) q = 0;
        if (q < 0) q = maxPos;
        return q;
      }
      return Math.min(((page + d + pages) % pages) * v, maxPos);
    });
  const jump = (i) => setPos(few ? Math.min(Math.max(i - Math.floor(v / 2), 0), maxPos) : Math.min(i * v, maxPos));

  const goRef = useRef(go);
  goRef.current = go;
  useEffect(() => {
    if (!showDots || hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => goRef.current(1), 4000);
    return () => clearInterval(id);
  }, [showDots, hold]);

  const pause = { onMouseEnter: () => setHold(true), onMouseLeave: () => setHold(false), onFocus: () => setHold(true), onBlur: () => setHold(false) };

  return (
    <div className="refs">
      <div
        className="rvp"
        {...pause}
        onTouchStart={(e) => { setHold(true); touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          setTimeout(() => setHold(false), 5000);
        }}
      >
        <div className="rtrack" style={{ "--v": v, "--pos": at }}>
          {shown.map((r) => (
            <blockquote className="card ref" key={r.id}>
              <p>&ldquo;{r.comment}&rdquo;</p>
              <footer><b>{r.name}</b><span>{r.designation}, {r.company}</span>{r.relationship && <em>{r.relationship}</em>}</footer>
            </blockquote>
          ))}
        </div>
      </div>

      {showDots && (
        <div className="dpill" {...pause}>
          <div className="drow">
            <i className="dcap" style={few ? { left: at * 24 + 2, width: v * 24 - 4 } : { left: page * 24 + 2, width: 20 }} />
            {Array.from({ length: dots }, (_, i) => {
              const end = i === 0 || i === dots - 1;
              const on = few ? i >= at && i < at + v : i === page;
              const label = i === 0 ? "Previous referral" : i === dots - 1 ? "Next referral" : `Go to referral ${i + 1}`;
              return (
                <button
                  key={i}
                  type="button"
                  aria-label={label}
                  className={`${end ? "end" : ""} ${on ? "on" : ""}`.trim()}
                  onClick={() => (i === 0 ? go(-1) : i === dots - 1 ? go(1) : jump(i))}
                >
                  <b />
                  {i === 0 ? L : i === dots - 1 ? R : null}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}