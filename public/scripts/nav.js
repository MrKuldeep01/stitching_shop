const header = document.querySelector(".site-header");
const toggle = header?.querySelector(".nav-toggle");
const links = header?.querySelector(".nav-links");

function closeNav() {
  if (!links || !toggle) return;
  links.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
}

function initNav() {
  if (!header || !toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNav));

  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) closeNav();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNav();
  });
}

initNav();
