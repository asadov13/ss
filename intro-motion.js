"use strict";
(() => {
  const section=document.querySelector(".atlas-intro");
  const button=section.querySelector(".atlas-toggle");
  button.hidden=false;
  button.addEventListener("click",()=>{
    const paused=section.dataset.paused!=="true";
    section.dataset.paused=String(paused);
    const label=paused?"Animasiyanı davam etdir":"Animasiyanı dayandır";
    button.textContent=paused?"▷":"Ⅱ";
    button.setAttribute("aria-label",label);
    button.title=label;
  });
})();
