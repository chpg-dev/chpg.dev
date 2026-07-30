const header = document.querySelector("[data-header]");

const setHeaderState = () => {
  header.toggleAttribute("data-scrolled", window.scrollY > 18);
};

window.addEventListener("scroll", setHeaderState, { passive: true });
window.addEventListener("load", () => {
  setHeaderState();
});
