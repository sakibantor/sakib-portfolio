export default function initFx() {
  const root = document.querySelector(".portfolio");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = root.querySelectorAll(".hero2 .stage, .hero-bottom, .marquee, .orbit-stick > h2, .section-heading, .about-grid > *, .skill-card, .project-card, .research-card, .interest-card, .contact-card");
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    // show when it comes into view, reset when fully gone, so it replays
    if (e.intersectionRatio >= 0.12) e.target.dataset.in = "1";
    else if (!e.isIntersecting) delete e.target.dataset.in;
  }), { threshold: [0, 0.12] });
  if (!still) items.forEach((el) => { el.dataset.reveal = "1"; io.observe(el); });

  const move = (e) => {
    root.style.setProperty("--mx", e.clientX + "px");
    root.style.setProperty("--my", e.clientY + "px");
    const card = e.target.closest(".project-card, .skill-card, .interest-card");
    if (!card || still) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    card.style.setProperty("--x", x * 100 + "%");
    card.style.setProperty("--y", y * 100 + "%");
    card.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 8}deg)`;
  };
  const out = (e) => {
    const card = e.target.closest(".project-card, .skill-card, .interest-card");
    if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
  };
  const scroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    root.style.setProperty("--progress", max > 0 ? scrollY / max : 0);
  };
  root.addEventListener("pointermove", move);
  root.addEventListener("pointerout", out);
  addEventListener("scroll", scroll, { passive: true });
  return () => {
    io.disconnect();
    root.removeEventListener("pointermove", move);
    root.removeEventListener("pointerout", out);
    removeEventListener("scroll", scroll);
  };
}
