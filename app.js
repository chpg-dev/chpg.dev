const header = document.querySelector("[data-header]");
const counters = document.querySelectorAll("[data-count-to]");

const formatCompact = (value) =>
  new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);

const animateCounters = () => {
  counters.forEach((counter) => {
    const target = Number(counter.dataset.countTo || 0);
    const start = performance.now();
    const duration = 1200;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = formatCompact(Math.round(target * eased));

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  });
};

const setHeaderState = () => {
  header.toggleAttribute("data-scrolled", window.scrollY > 18);
};

window.addEventListener("scroll", setHeaderState, { passive: true });
window.addEventListener("load", () => {
  setHeaderState();
  animateCounters();
});
