"use strict";
const bands = [
  [18.5, "Az çəkili (Zəif)", "18,5-dən aşağı"],
  [25, "Normal çəki", "18,5-dən 25-ə qədər"],
  [30, "Artıq çəki", "25-dən 30-a qədər"],
  [35, "I dərəcəli piylənmə", "30-dan 35-ə qədər"],
  [40, "II dərəcəli piylənmə", "35-dən 40-a qədər"],
  [Infinity, "III dərəcəli (Morbid) piylənmə", "40 və daha yüksək"]
];
const form = document.querySelector("#bmi-form");
const message = document.querySelector("#field-message");
const ticket = document.querySelector("#result");
const formatNumber = (n, places=1) => n.toLocaleString("az-AZ", {maximumFractionDigits:places, useGrouping:false});
function clearFeedback() {
  message.textContent="";
  ticket.hidden=true;
  for(const input of form.querySelectorAll("input")) input.removeAttribute("aria-invalid");
}
function readMeasurement(input, label, unit) {
  const raw=input.value.trim().replace(",",".");
  const n=Number(raw);
  if (!/^\d+(?:\.\d+)?$/.test(raw) || !Number.isFinite(n) || n<=0 || (unit==="santimetrlə" && n<3)) {
    input.setAttribute("aria-invalid","true");
    message.textContent=label+" "+unit+" müsbət rəqəmlə daxil edin.";
    input.focus(); return null;
  }
  return n;
}
form.addEventListener("reset",clearFeedback);
form.addEventListener("input",clearFeedback);
form.addEventListener("submit",event=>{
  event.preventDefault(); clearFeedback();
  const height=readMeasurement(form.elements.height,"Boyunuzu","santimetrlə");
  if(height===null) return;
  const weight=readMeasurement(form.elements.weight,"Çəkinizi","kiloqramla");
  if(weight===null) return;
  const bmi=Number((weight/(height/100)**2).toPrecision(12));
  if(!Number.isFinite(bmi) || bmi<=0) {
    message.textContent="Daxil etdiyiniz boyu və çəkini yoxlayın.";return;
  }
  const index=bands.findIndex(([limit])=>bmi<limit);
  const [limit,category,range]=bands[index];
  const rounded=Math.round(bmi*10)/10;
  // Keep the number and category consistent when rounding crosses the next threshold.
  const score=rounded>=limit ? "< "+formatNumber(limit) : formatNumber(rounded);
  document.querySelector("#score").textContent=score;
  document.querySelector("#category").textContent=category;
  document.querySelector("#personal-reply").textContent=formatNumber(height,3)+" sm boy və "+formatNumber(weight,3)+" kq çəki üçün hesablanan indeksiniz "+range+" olan BKİ qrupuna düşür.";
  ticket.hidden=false;
});

const waistForm = document.querySelector('#waist-form');
const waistInput = waistForm.querySelector('#waist');
const waistResult = waistForm.querySelector('output');
const choices = document.querySelectorAll('.risk-choice button');
choices.forEach(button => button.addEventListener('click', () => {
  const isWaist = button.getAttribute('aria-controls') === waistForm.id;
  choices.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  form.hidden = document.querySelector('#bmi-help').hidden = isWaist;
  waistForm.hidden = document.querySelector('#waist-help').hidden = !isWaist;
}));
function clearWaist() {
  waistResult.hidden = true;
  waistResult.value = '';
  waistInput.setCustomValidity('');
}
waistForm.addEventListener('input', clearWaist);
waistForm.addEventListener('reset', clearWaist);
waistForm.addEventListener('submit', event => {
  event.preventDefault();
  const raw = waistInput.value.trim().replace(',', '.');
  const value = Number(raw);
  if (!/^\d+(\.\d+)?$/.test(raw) || !Number.isFinite(value) || value <= 0) {
    waistInput.setCustomValidity('Bel çevrənizi müsbət ədədlə daxil edin.');
    waistInput.reportValidity();
    return;
  }
  const [min, risk, high] = waistForm.querySelector('#sex').value === 'f' ? [60,80,88] : [70,94,102];
  const level = value < min ? 'Cədvəlin ölçü aralığından aşağıdır' :
    value < risk ? 'Normal' : value < high ? 'Risk' : 'Yüksək risk';
  waistResult.hidden = false;
  waistResult.value = value.toLocaleString('az-AZ') + ' sm · ' + level;
});
