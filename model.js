"use strict";
const professional = one("#professional");
const entry = one("#enter-pro");
function showProfessional(open) {
  professional.hidden = !open;
  entry.setAttribute("aria-expanded", String(open));
  entry.textContent = open ? "Bölməni bağla" : "Tibb işçisiyəm, bölməni aç";
  if (open) scheduleFrame();
}
entry.addEventListener("click", () => {
  const open = professional.hidden;
  showProfessional(open);
  if (open) one("#products").scrollIntoView({behavior: reduced.matches ? "instant" : "smooth"});
});

const steps = all("[data-step]");
const stage = one(".model-stage");
const section = one("#products");
const pin = one(".product-pin");
const pen = one("#pen");
const label = one("#callout");
let frame = 0;
let manualStep = 0;
const markers = [0.155,0.335,0.78];
const clamp = value => Math.max(0, Math.min(1, value));
function drawProduct() {
  frame = 0;
  if (professional.hidden || !stage.clientWidth) return;
  const bounds = section.getBoundingClientRect();
  const travel = Math.max(0, section.offsetHeight - pin.offsetHeight);
  const scrollDriven = !reduced.matches && travel > 20;
  const progress = scrollDriven ? clamp(-bounds.top / travel) : manualStep / 2;
  const active = scrollDriven ? Math.min(2, Math.floor(progress * 3)) : manualStep;
  const tilt = reduced.matches ? 0 : -27 + 58 * progress;
  pen.style.transform = "perspective(900px) rotateZ(" + tilt + "deg) rotateY(" + (reduced.matches ? 0 : -22 + 44 * progress) + "deg)";
  steps.forEach((button,index) => button.setAttribute("aria-pressed", String(index === active)));
  label.textContent = steps[active].textContent;
  const width = stage.clientWidth, height = stage.clientHeight;
  const offset = (markers[active] - .5) * pen.clientHeight;
  const angle = tilt * Math.PI / 180;
  const x = width * .5 - offset * Math.sin(angle);
  const y = height * .5 + offset * Math.cos(angle);
  label.style.top = Math.max(10,Math.min(height - label.offsetHeight - 10, y - 38)) + "px";
  const endX = label.offsetLeft;
  const endY = label.offsetTop + label.offsetHeight / 2;
  one("#lead").setAttribute("d", "M " + x + " " + y + " L " + (endX - 13) + " " + endY + " L " + endX + " " + endY);
  one("#point").setAttribute("cx",x); one("#point").setAttribute("cy",y);
}
function scheduleFrame() { if (!frame) frame = requestAnimationFrame(drawProduct); }
window.addEventListener("scroll",scheduleFrame,{passive:true});
window.addEventListener("resize",scheduleFrame);
reduced.addEventListener("change",scheduleFrame);
pen.addEventListener("load",scheduleFrame);
steps.forEach((button,index) => button.addEventListener("click", () => {
  manualStep = index;
  const travel = Math.max(0,section.offsetHeight - pin.offsetHeight);
  if (!reduced.matches && travel > 20) window.scrollTo({top: scrollY + section.getBoundingClientRect().top + travel * [0,.50,.98][index], behavior:"instant"});
  scheduleFrame();
}));
all("[data-dose]").forEach(button => button.addEventListener("click", () => {
  const dose = button.dataset.dose;
  pen.src = "assets/pen-" + dose + ".webp";
  pen.alt = "TirzaTrim " + dose + " mg qələmi";
  one("#dose-name").textContent = dose + " mg / 0.6 ml";
  all("[data-dose]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  scheduleFrame();
}));

const reader = one("#reader");
let page = 1;
const titles = ["Üz qabığı","SURPASS-2","SURMOUNT-5","Yekun və istinadlar"];
function showPage(value) {
  page = Math.max(1,Math.min(4,value));
  one("#brochure-page").src = "assets/brochure-" + page + ".webp";
  one("#brochure-page").alt = "Broşür, " + page + "-ci səhifə. " + titles[page-1];
  one("#page-num").textContent = page + " / 4 · " + titles[page-1];
  one("#prev").disabled = page === 1; one("#next").disabled = page === 4;
  one(".reader-image").classList.remove("zoom"); one("#zoom").textContent = "Böyüt";
  one(".reader-image").scrollTo(0,0);
}
all("[data-page]").forEach(button => button.addEventListener("click", () => {
  showPage(Number(button.dataset.page)); reader.showModal();
}));
one("#prev").addEventListener("click", () => showPage(page-1));
one("#next").addEventListener("click", () => showPage(page+1));
one("#zoom").addEventListener("click", () => {
  one("#zoom").textContent = one(".reader-image").classList.toggle("zoom") ? "Kiçilt" : "Böyüt";
});
one("#close-reader").addEventListener("click", () => reader.close());
reader.addEventListener("keydown", event => {
  if(event.key === "ArrowLeft") showPage(page-1);
  if(event.key === "ArrowRight") showPage(page+1);
});
