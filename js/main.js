const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");
const navClose = document.querySelector(".nav-close");
const overlay = document.querySelector(".overlay");

function toggleMenu() {
  const isOpen = nav.classList.toggle("open");
  overlay.classList.toggle("show", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  burger.setAttribute("aria-expanded", isOpen);
}

burger.addEventListener("click", toggleMenu);
navClose.addEventListener("click", toggleMenu);
overlay.addEventListener("click", toggleMenu);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) toggleMenu();
});

AOS.init({
  duration: 700,
  easing: "ease-out-cubic",
  once: true,
  offset: 40,
  disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches
});
