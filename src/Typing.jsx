import { useEffect, useState } from "react";

const words = const words = ["Web Developer", "AI Automation Intern", "SEO & Website QC"];

export default function Typing() {
  const [[i, n, back], set] = useState([0, 0, false]);
  useEffect(() => {
    const word = words[i];
    const wait = !back && n === word.length ? 1400 : back ? 45 : 90;
    const t = setTimeout(() => {
      if (!back && n === word.length) set([i, n, true]);
      else if (back && n === 0) set([(i + 1) % words.length, 0, false]);
      else set([i, n + (back ? -1 : 1), back]);
    }, wait);
    return () => clearTimeout(t);
  }, [i, n, back]);
  return <p className="typing">{words[i].slice(0, n)}<span className="caret" /></p>;
}
