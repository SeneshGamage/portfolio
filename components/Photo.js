"use client";
// Shows public/photo.png. If the file is missing, the initials behind it show instead.
export default function Photo() {
  return <img src="/photo.png" alt="Portrait of Don Lena" onError={(e) => (e.currentTarget.style.display = "none")} />;
}