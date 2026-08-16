const menuButton = document.querySelector(".menu-button");
const siteNav = document.querySelector(".site-nav");

menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  siteNav.classList.toggle("is-open", !open);
});

siteNav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuButton?.setAttribute("aria-expanded", "false");
  siteNav.classList.remove("is-open");
}));

const dialog = document.querySelector("#booking-dialog");
const form = document.querySelector("#booking-form");
const steps = [...document.querySelectorAll(".booking-step")];
const indicators = [...document.querySelectorAll(".steps li")];
const back = document.querySelector("[data-booking-back]");
const next = document.querySelector("[data-booking-next]");
const error = document.querySelector(".form-error");
const success = document.querySelector(".booking-success");
let currentStep = 1;

function fieldsForStep(step) {
  return [...steps[step - 1].querySelectorAll("input, select, textarea")];
}

function validateStep(step) {
  const fields = fieldsForStep(step);
  const valid = fields.every((field) => field.checkValidity());
  if (!valid) fields.find((field) => !field.checkValidity())?.reportValidity();
  error.hidden = valid;
  return valid;
}

function updateSummary() {
  const data = new FormData(form);
  const [kind = "–", duration = "–"] = String(data.get("appointment") || "|").split("|");
  const rows = [
    ["Beratung", `${kind} · ${duration} Min.`],
    ["Termin", `${data.get("date") || "–"} um ${data.get("time") || "–"}`],
    ["Kontakt", `${data.get("name") || "–"} · ${data.get("email") || "–"}`]
  ];
  const summary = document.querySelector(".booking-summary");
  summary.replaceChildren(...rows.map(([term, value]) => {
    const row = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = term;
    dd.textContent = value;
    row.append(dt, dd);
    return row;
  }));
}

function showStep(step) {
  currentStep = step;
  steps.forEach((panel, index) => {
    const active = index === step - 1;
    panel.hidden = !active;
    panel.classList.toggle("is-active", active);
  });
  indicators.forEach((indicator, index) => indicator.classList.toggle("is-active", index <= step - 1));
  back.hidden = step === 1;
  next.textContent = step === 4 ? "Demo-Anfrage bestätigen" : "Weiter";
  if (step === 4) updateSummary();
  steps[step - 1].querySelector("h3")?.focus({ preventScroll: true });
}

function resetBooking() {
  form.reset();
  success.hidden = true;
  steps.forEach((step) => step.hidden = false);
  document.querySelector(".dialog-actions").hidden = false;
  error.hidden = true;
  showStep(1);
}

document.querySelectorAll("[data-open-booking]").forEach((button) => button.addEventListener("click", () => {
  resetBooking();
  dialog.showModal();
}));

document.querySelector("[data-close-booking]")?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

next?.addEventListener("click", () => {
  if (!validateStep(currentStep)) return;
  if (currentStep < 4) return showStep(currentStep + 1);
  steps.forEach((step) => step.hidden = true);
  document.querySelector(".steps").hidden = true;
  document.querySelector(".dialog-actions").hidden = true;
  success.hidden = false;
  success.querySelector("h3")?.focus({ preventScroll: true });
});

back?.addEventListener("click", () => showStep(Math.max(1, currentStep - 1)));
form?.addEventListener("submit", (event) => event.preventDefault());
dialog?.addEventListener("close", () => document.querySelector(".steps").hidden = false);

const dateInput = document.querySelector('input[type="date"]');
if (dateInput) dateInput.min = new Date().toISOString().slice(0, 10);

const observer = "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ? new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 })
  : null;

document.querySelectorAll(".reveal").forEach((element) => observer ? observer.observe(element) : element.classList.add("is-visible"));
