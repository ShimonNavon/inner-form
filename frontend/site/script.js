// Breath pacer label — synced to the 10s CSS cycle (4s inhale, 6s exhale)
(function () {
  const label = document.getElementById("pacerLabel");
  if (!label) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches) {
    label.textContent = "לנשום";
    return;
  }
  const CYCLE = 10000;
  const INHALE = 4000;
  const start = performance.now();
  function tick(now) {
    const t = (now - start) % CYCLE;
    label.textContent = t < INHALE ? "שאיפה" : "נשיפה";
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

// Scroll reveal
(function () {
  const sections = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    sections.forEach((s) => s.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  sections.forEach((s) => io.observe(s));
})();
