const menuButton = document.querySelector(".menu-button");
const menuLabel = menuButton?.querySelector(".visually-hidden");
const siteNav = document.querySelector(".site-nav");

function setMenu(open) {
  menuButton?.setAttribute("aria-expanded", String(open));
  siteNav?.classList.toggle("is-open", open);
  if (menuLabel) menuLabel.textContent = open ? "Menü schliessen" : "Menü öffnen";
}

menuButton?.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
siteNav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteNav?.classList.contains("is-open")) {
    setMenu(false);
    menuButton?.focus();
  }
});

const dialog = document.querySelector("#booking-dialog");
const form = document.querySelector("#booking-form");
const stepList = document.querySelector(".steps");
const steps = [...document.querySelectorAll(".booking-step")];
const indicators = [...document.querySelectorAll(".steps li")];
const back = document.querySelector("[data-booking-back]");
const next = document.querySelector("[data-booking-next]");
const actions = document.querySelector(".dialog-actions");
const error = document.querySelector(".form-error");
const success = document.querySelector(".booking-success");
let currentStep = 1;
let bookingTrigger = null;

function fieldsForStep(step) {
  return [...steps[step - 1].querySelectorAll("input, select, textarea")];
}

function validateStep(step) {
  const invalid = fieldsForStep(step).find((field) => !field.checkValidity());
  error.hidden = !invalid;
  if (invalid) invalid.reportValidity();
  return !invalid;
}

function updateSummary() {
  const data = new FormData(form);
  const [kind = "–", duration = "–"] = String(data.get("appointment") || "|").split("|");
  const date = data.get("date") ? new Intl.DateTimeFormat("de-CH", { dateStyle: "long" }).format(new Date(`${data.get("date")}T12:00:00`)) : "–";
  const rows = [
    ["Beratung", `${kind} · ${duration} Min.`],
    ["Termin", `${date} um ${data.get("time") || "–"}`],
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

function showStep(step, focus = true) {
  currentStep = step;
  steps.forEach((panel, index) => {
    const active = index === step - 1;
    panel.hidden = !active;
    panel.classList.toggle("is-active", active);
  });
  indicators.forEach((indicator, index) => indicator.classList.toggle("is-active", index <= step - 1));
  back.hidden = step === 1;
  next.textContent = step === 4 ? "Demo-Anfrage bestätigen" : "Weiter";
  error.hidden = true;
  if (step === 4) updateSummary();
  if (focus) steps[step - 1].querySelector("h3")?.focus({ preventScroll: true });
}

function resetBooking(appointment = "") {
  form.reset();
  success.hidden = true;
  stepList.hidden = false;
  actions.hidden = false;
  if (appointment) {
    const option = [...form.elements.appointment].find((input) => input.value === appointment);
    if (option) option.checked = true;
  }
  showStep(1, false);
}

document.querySelectorAll("[data-open-booking]").forEach((button) => button.addEventListener("click", () => {
  bookingTrigger = button;
  resetBooking(button.dataset.appointment || "");
  dialog.showModal();
  requestAnimationFrame(() => {
    const selected = form.querySelector('input[name="appointment"]:checked');
    (selected || form.querySelector('input[name="appointment"]'))?.focus();
  });
}));

document.querySelector("[data-close-booking]")?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog?.addEventListener("close", () => {
  stepList.hidden = false;
  bookingTrigger?.focus();
});

next?.addEventListener("click", () => {
  if (!validateStep(currentStep)) return;
  if (currentStep < 4) return showStep(currentStep + 1);
  steps.forEach((step) => step.hidden = true);
  stepList.hidden = true;
  actions.hidden = true;
  success.hidden = false;
  success.querySelector("h3")?.focus({ preventScroll: true });
});
back?.addEventListener("click", () => showStep(Math.max(1, currentStep - 1)));
form?.addEventListener("submit", (event) => event.preventDefault());

const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  dateInput.min = localDate;
}

const observer = "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ? new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.08, rootMargin: "0px 0px -30px" })
  : null;

document.querySelectorAll(".reveal").forEach((element) => observer ? observer.observe(element) : element.classList.add("is-visible"));
