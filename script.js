(() => {
  const root = document.documentElement;
  root.classList.add("js");

  document.getElementById("year").textContent = new Date().getFullYear();

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reveal on scroll
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Count-up numbers
  const counters = document.querySelectorAll("[data-count]");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = +el.dataset.count;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / 1400, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        co.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => { el.textContent = "0"; co.observe(el); });
  }

  // Lightbox: shows the original file at its native size
  const box = document.getElementById("lightbox");
  const boxImg = box.querySelector("img");
  document.querySelectorAll("#gallery button").forEach((btn) => {
    btn.addEventListener("click", () => {
      boxImg.src = btn.dataset.full;
      boxImg.alt = btn.querySelector("img").alt;
      box.showModal();
    });
  });
  box.addEventListener("click", (e) => { if (e.target !== boxImg) box.close(); });
})();
