import { useEffect, useState } from "react";

export default function Intro() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setDone(true), still ? 0 : 2900);
    return () => clearTimeout(t);
  }, []);
  if (done) return null;
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-name">
        {"SAKIB".split("").map((ch, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.1}s` }}>{ch}</span>
        ))}
      </div>
      <div className="intro-line" />
      <p>Web Development & AI Automation</p>
    </div>
  );
}
