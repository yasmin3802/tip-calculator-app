/* ==========================================================
   Tip calculator
   Bill + tip % + number of people  ->  tip and total per person
   ========================================================== */

/* ---------- DOM ---------- */
const billInput = document.getElementById("bill");
const peopleInput = document.getElementById("people");
const customInput = document.getElementById("tip-custom");
const tipRadios = document.querySelectorAll('input[name="tip"]');

const peopleError = document.getElementById("people-error");
const tipError = document.getElementById("tip-error");

const tipAmountEl = document.getElementById("tip-amount");
const totalAmountEl = document.getElementById("total-amount");
const resetBtn = document.getElementById("reset");
const statusEl = document.getElementById("status");

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

/* ---------- Helpers ---------- */

// "12.5" -> 12.5, "" -> NaN
function toNumber(text) {
  const cleaned = text.trim();
  return cleaned === "" ? NaN : Number(cleaned);
}

// Keep only digits and (optionally) one decimal point with a limited number of decimals
function cleanDecimal(text, maxDecimals) {
  const onlyAllowed = text.replace(/[^0-9.]/g, "");
  const [whole, ...rest] = onlyAllowed.split(".");
  if (rest.length === 0) return whole;
  return `${whole}.${rest.join("").slice(0, maxDecimals)}`;
}

// Rounds to whole cents: 4.2765 -> 4.28
function toCents(value) {
  return Math.round(value * 100) / 100;
}

// The chosen tip %, from a button or the custom box (null if none chosen yet)
function getTipPercent() {
  const custom = toNumber(customInput.value);
  if (!Number.isNaN(custom)) return custom;

  const checked = document.querySelector('input[name="tip"]:checked');
  return checked ? Number(checked.value) : null;
}

function setError(group, errorEl, message) {
  errorEl.textContent = message;
  group.classList.toggle("is-invalid", message !== "");
}

/* ---------- Calculation ---------- */
function calculate() {
  const bill = toNumber(billInput.value);
  const people = toNumber(peopleInput.value);
  const tip = getTipPercent();

  // Messages shown next to the labels
  const peopleGroup = peopleInput.closest(".input");
  setError(peopleGroup, peopleError, people === 0 ? "Can't be zero" : "");

  const tooHigh = tip !== null && tip > 100;
  setError(customInput, tipError, tooHigh ? "Max is 100" : "");

  // Only calculate when every value makes sense
  const ready = bill > 0 && people >= 1 && tip !== null && !tooHigh;

  if (!ready) {
    showAmounts(0, 0);
  } else {
    const tipPerPerson = (bill * (tip / 100)) / people;
    const totalPerPerson = bill / people + tipPerPerson;
    showAmounts(toCents(tipPerPerson), toCents(totalPerPerson));
    announceLater();
  }

  // Reset is only useful once something has been entered
  const hasInput =
    billInput.value !== "" || peopleInput.value !== "" || tip !== null;
  resetBtn.disabled = !hasInput;
}

function showAmounts(tip, total) {
  tipAmountEl.textContent = money.format(tip);
  totalAmountEl.textContent = money.format(total);
}

/* ---------- Screen reader announcement (waits until the user stops typing) ---------- */
let announceTimer;

function announceLater() {
  clearTimeout(announceTimer);
  announceTimer = setTimeout(() => {
    statusEl.textContent =
      `Tip amount ${tipAmountEl.textContent} per person. ` +
      `Total ${totalAmountEl.textContent} per person.`;
  }, 700);
}

/* ---------- Events ---------- */
billInput.addEventListener("input", () => {
  billInput.value = cleanDecimal(billInput.value, 2);
  calculate();
});

peopleInput.addEventListener("input", () => {
  peopleInput.value = peopleInput.value.replace(/\D/g, "");
  calculate();
});

// Choosing a button clears the custom box
tipRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    customInput.value = "";
    calculate();
  });
});

// Typing a custom tip un-selects the buttons
customInput.addEventListener("input", () => {
  customInput.value = cleanDecimal(customInput.value, 2);
  tipRadios.forEach((radio) => {
    radio.checked = false;
  });
  calculate();
});

resetBtn.addEventListener("click", () => {
  billInput.value = "";
  peopleInput.value = "";
  customInput.value = "";
  tipRadios.forEach((radio) => {
    radio.checked = false;
  });
  statusEl.textContent = "";

  billInput.focus(); // move focus first, because the button becomes disabled
  calculate();
});

/* ---------- Start ---------- */
calculate();
