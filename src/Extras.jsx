import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

const links = ["home", "about", "skills", "projects", "research", "contact"];

export function Nav() {
  const [active, setActive] = useState("home");
  const [light, setLight] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      let now = "home";
      links.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.4) now = id;
      });
      setActive(now);
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  const toggle = (e) => {
    const apply = () => {
      flushSync(() => setLight(!light));
      document.querySelector(".portfolio").classList.toggle("light", !light);
    };
    document.documentElement.style.setProperty("--tx", e.clientX + "px");
    document.documentElement.style.setProperty("--ty", e.clientY + "px");
    if (document.startViewTransition) document.startViewTransition(apply);
    else apply();
  };

  return (
    <header className="topbar">
      <a href="#home" className="logo">Sakib.</a>
      <nav className={open ? "pill open" : "pill"}>
        {links.map((id) => (
          <a key={id} href={`#${id}`} className={active === id ? "on" : ""} onClick={() => setOpen(false)}>{id}</a>
        ))}
      </nav>
      <div className="tools">
        <button onClick={toggle} aria-label="Switch theme">{light ? "☾" : "☀"}</button>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
      </div>
    </header>
  );
}

// [name, left %, top %]
const nodes = [
  ["SEO", 24, 8],          ["Website QC", 76, 8],
  ["Java", 18, 22],        ["React", 82, 22],
  ["Python", 24, 36],      ["JavaScript", 76, 36],
  ["C / C++", 18, 50],     ["MySQL", 82, 50],
  ["HTML / CSS", 24, 64],  ["Vite", 76, 64],
  ["PostgreSQL", 18, 78],  ["Git & GitHub", 82, 78],
  ["Linux", 24, 92],       ["n8n", 76, 92],
];

export function Skills() {
  const ref = useRef(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let id, now = 0;
    // glide towards the scroll position instead of jumping with it
    const tick = () => {
      const r = ref.current.getBoundingClientRect();
      const goal = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      now += (goal - now) * 0.08;
      if (Math.abs(goal - now) < 0.001) now = goal;
      setP(now);
      id = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(id);
  }, []);
  const frame = Math.min(5, Math.floor(p * 7)); // walk in once, then stand
  const shown = Math.ceil(p * 1.3 * nodes.length);

  return (
    <section className="orbit-wrap" id="skills" ref={ref}>
      <div className="orbit-stick">
        <h2>The Toolkit Behind the Work</h2>
        <div className="orbit-area">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            {nodes.map(([n, x, y], i) => (
              <path key={n} className={i < shown ? "draw" : ""} d={`M50 55 Q ${x} 55 ${x} ${y}`} />
            ))}
          </svg>
          <div className="walker" style={{ backgroundPositionX: `${frame * 20}%` }} role="img" aria-label="Sakib walking" />
          {nodes.map(([n, x, y], i) => (
            <span key={n} className={i < shown ? "node show" : "node"} style={{ left: x + "%", top: y + "%", animationDelay: `${i * -0.7}s` }}>{n}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
