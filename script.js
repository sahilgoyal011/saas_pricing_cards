// Orbit pricing page — billing toggle and interactions
"use strict";

const billingButtons = {
  monthly: document.getElementById("monthly"),
  yearly: document.getElementById("yearly")
};
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");
const billingNote = document.getElementById("billing-note");
const toast = document.getElementById("toast");

function setBillingPeriod(period) {
  const isYearly = period === "yearly";

  prices.forEach((price) => {
    price.classList.add("changing");
    window.setTimeout(() => {
      price.textContent = price.dataset[period];
      price.classList.remove("changing");
    }, 120);
  });

  units.forEach((unit) => {
    unit.textContent = isYearly ? "per year" : "per month";
  });

  Object.entries(billingButtons).forEach(([key, button]) => {
    const active = key === period;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  billingNote.textContent = isYearly
    ? "Best value: save approximately 20% with yearly billing."
    : "Flexible monthly billing. Cancel anytime.";
}

billingButtons.monthly.addEventListener("click", () => setBillingPeriod("monthly"));
billingButtons.yearly.addEventListener("click", () => setBillingPeriod("yearly"));

let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2800);
}

document.querySelectorAll(".plan-cta").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    const plan = button.dataset.plan;
    showToast(`${plan} plan selected — this is a demo, so no purchase was made.`);
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
setBillingPeriod("monthly");
