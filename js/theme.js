import { STORAGE_KEYS, readStorage, writeStorage } from "./storage.js";

function applyTheme(btn, isDark) {
  document.body.classList.toggle("dark", isDark);
  document.documentElement.dataset.theme = isDark ? "dark" : "light";

  if (!btn) return;
  btn.disabled = false;
  btn.setAttribute("aria-pressed", String(isDark));
  btn.setAttribute("aria-label", isDark ? "Включить светлую тему" : "Включить тёмную тему");
  btn.textContent = isDark ? "☀" : "☾";
}

export function initTheme() {
  const btn = document.querySelector("#theme-toggle");
  if (!btn || btn.dataset.bound === "1") return;
  btn.dataset.bound = "1";

  const saved = readStorage(localStorage, STORAGE_KEYS.theme, null);
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  let isDark = typeof saved === "boolean" ? saved : prefersDark;

  applyTheme(btn, isDark);

  btn.addEventListener("click", () => {
    isDark = !isDark;
    writeStorage(localStorage, STORAGE_KEYS.theme, isDark);
    applyTheme(btn, isDark);
  });
}