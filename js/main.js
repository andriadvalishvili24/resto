const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");
const navClose = document.querySelector(".nav-close");
const overlay = document.querySelector(".overlay");

function toggleMenu() {
  const isOpen = nav.classList.toggle("open");
  overlay.classList.toggle("show", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  burger.setAttribute("aria-expanded", String(isOpen));
}

if (burger) {
  burger.addEventListener("click", toggleMenu);
}
if (navClose) {
  navClose.addEventListener("click", toggleMenu);
}
if (overlay) {
  overlay.addEventListener("click", toggleMenu);
}

if (window.AOS) {
  AOS.init({
    duration: 700,
    easing: "ease-out-cubic",
    once: true,
    offset: 40,
    disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches
  });
}