"use strict";
const gallery = document.querySelector("#dose-gallery");
const switches = [...document.querySelectorAll(".view-switch button")];
for (const button of switches) {
  button.addEventListener("click", () => {
    const mode = button.dataset.view;
    gallery.dataset.mode = mode;
    for (const item of switches) item.setAttribute("aria-pressed", String(item === button));
    for (const photo of gallery.querySelectorAll("img")) {
      const showing = photo.classList.contains(mode === "box" ? "carton" : "instrument");
      photo.setAttribute("aria-hidden",String(!showing));
    }
  });
}
