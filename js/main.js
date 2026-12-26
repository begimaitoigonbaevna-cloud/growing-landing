import { STORAGE_KEYS, readStorage, writeStorage } from "./storage.js";
import { initTheme } from "./theme.js";
import { initFAQ } from "./faq.js";
import { initForm } from "./form.js";
import { reload } from "./content.js";
import { loadBlog } from "./blog.js";

function initSessionVisits() {
  const visitsEl = document.querySelector("#session-visits");
  const nextCount = Number(readStorage(sessionStorage, STORAGE_KEYS.visits, 0) || 0) + 1;
  writeStorage(sessionStorage, STORAGE_KEYS.visits, nextCount);
  if (visitsEl) visitsEl.textContent = `Загрузок в этой вкладке: ${nextCount}`;
}

async function init() {
  initSessionVisits();
  initTheme();
  initFAQ();
  initForm();

  await Promise.allSettled([reload(), loadBlog()]);
}

init().catch(console.error);