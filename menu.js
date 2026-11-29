"use strict";
const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const menu = one(".menu");
function closeMenu() {
  one("nav").classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}
menu.addEventListener("click", () => {
  const open = one("nav").classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
all("nav a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && one("nav").classList.contains("open")) { closeMenu(); menu.focus(); }
});

