"use client";
import { useState } from "react";
// Shows public/photo.png. If the file is missing, the initials show instead.
export default function Photo() {
  const [ok, setOk] = useState(true);
  return ok ? <img src="/assets/photo.webp" alt="Portrait of Senesh Gamage" onError={() => setOk(false)} fetchPriority="high" /> : <b>DL</b>;
}