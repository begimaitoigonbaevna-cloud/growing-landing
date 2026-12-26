import { STORAGE_KEYS, readStorage, removeStorage, writeStorage } from "./storage.js";

const SERVICE_MAP = {
  1: "landing",
  2: "layout",
  3: "interactive",
  4: "webapp"
};

function setFieldError(input, errorEl, message) {
  if (errorEl) errorEl.textContent = message;
  input?.classList.toggle("invalid", Boolean(message));
  input?.classList.toggle("valid", !message && Boolean(input.value?.trim()));
}

export function selectContactServiceById(serviceId) {
  const select = document.querySelector("#contact-service");
  const mapped = SERVICE_MAP[serviceId];
  if (select && mapped) {
    select.value = mapped;
    select.dispatchEvent(new Event("change", { bubbles: true }));
    select.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

export function initForm() {
  const form = document.querySelector("#contact-form");
  if (!form || form.dataset.bound === "1") return;
  form.dataset.bound = "1";

  const nameInput = form.querySelector("#contact-name");
  const emailInput = form.querySelector("#contact-email");
  const phoneInput = form.querySelector("#contact-phone");
  const serviceSelect = form.querySelector("#contact-service");
  const messageInput = form.querySelector("#contact-message");
  const agreementInput = form.querySelector("#contact-agreement");
  const countEl = form.querySelector("#message-count");
  const statusBox = form.querySelector("#form-status");
  const statusText = form.querySelector("#status-text");
  const spinner = form.querySelector(".spinner");
  const submitBtn = form.querySelector("#send-btn");

  const draft = readStorage(localStorage, STORAGE_KEYS.draft, "");
  if (typeof draft === "string" && messageInput && !messageInput.value) {
    messageInput.value = draft;
  }
  if (countEl && messageInput) {
    countEl.textContent = String(messageInput.value.length);
  }

  messageInput?.addEventListener("input", () => {
    if (countEl) countEl.textContent = String(messageInput.value.length);
    writeStorage(localStorage, STORAGE_KEYS.draft, messageInput.value);
  });

  const validate = () => {
    let ok = true;

    const nameVal = nameInput?.value.trim() || "";
    const nameErr = form.querySelector("#name-error");
    if (nameVal.length < 2) {
      setFieldError(nameInput, nameErr, "Введите имя (минимум 2 символа).");
      ok = false;
    } else {
      setFieldError(nameInput, nameErr, "");
    }

    const emailVal = emailInput?.value.trim() || "";
    const emailErr = form.querySelector("#email-error");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      setFieldError(emailInput, emailErr, "Введите корректный email.");
      ok = false;
    } else {
      setFieldError(emailInput, emailErr, "");
    }

    const phoneVal = phoneInput?.value.trim() || "";
    const phoneErr = form.querySelector("#phone-error");
    if (phoneVal.replace(/\D/g, "").length < 9) {
      setFieldError(phoneInput, phoneErr, "Введите телефон в формате +996.");
      ok = false;
    } else {
      setFieldError(phoneInput, phoneErr, "");
    }

    const serviceVal = serviceSelect?.value || "";
    const serviceErr = form.querySelector("#service-error");
    if (!serviceVal) {
      setFieldError(serviceSelect, serviceErr, "Выберите услугу.");
      ok = false;
    } else {
      setFieldError(serviceSelect, serviceErr, "");
    }

    const msgVal = messageInput?.value.trim() || "";
    const msgErr = form.querySelector("#message-error");
    if (msgVal.length < 5) {
      setFieldError(messageInput, msgErr, "Сообщение должно быть не короче 5 символов.");
      ok = false;
    } else {
      setFieldError(messageInput, msgErr, "");
    }

    const agrErr = form.querySelector("#agreement-error");
    if (!agreementInput?.checked) {
      if (agrErr) agrErr.textContent = "Необходимо согласие с правилами.";
      ok = false;
    } else if (agrErr) {
      agrErr.textContent = "";
    }

    return ok;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (submitBtn) submitBtn.disabled = true;
    statusBox?.classList.remove("is-hidden");
    spinner?.classList.remove("is-hidden");
    if (statusText) statusText.textContent = "Отправка...";

    await new Promise((r) => setTimeout(r, 500));

    spinner?.classList.add("is-hidden");
    if (statusText) statusText.textContent = "Заявка отправлена!";
    if (submitBtn) submitBtn.disabled = false;

    removeStorage(localStorage, STORAGE_KEYS.draft);
    if (countEl) countEl.textContent = "0";
    form.reset();
  });
}