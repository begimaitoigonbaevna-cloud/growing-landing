import { loadJSON } from "./api.js";
import { STORAGE_KEYS, readStorage, writeStorage } from "./storage.js";
import { initTheme } from "./theme.js";
import { initFaq } from "./faq.js";
import { initForm, selectContactServiceById } from "./form.js";
import { setServices } from "./services.js";
import { setProjects } from "./projects.js";
import { setReviews } from "./reviews.js";
import { initBlog } from "./blog.js";

const sectionsUI = {
  projects: {
    file: "data/projects.json",
    emptyText: "Проектов пока нет.",
    errorText: "Не удалось загрузить проекты.",
    loading: false,
    setter: (data) => setProjects(data),
    ui: {
      statusEl: document.querySelector("#projects-status"),
      retryBtn: document.querySelector("#projects-retry"),
      listEl: document.querySelector("#projects-list")
    }
  },
  services: {
    file: "data/services.json",
    emptyText: "Услуг пока нет.",
    errorText: "Не удалось загрузить услуги.",
    loading: false,
    setter: (data) => setServices(data, { onSelectService: (s) => selectContactServiceById(s.id) }),
    ui: {
      statusEl: document.querySelector("#services-status"),
      retryBtn: document.querySelector("#services-retry"),
      listEl: document.querySelector("#services-list")
    }
  },
  reviews: {
    file: "data/reviews.json",
    emptyText: "Отзывов пока нет.",
    errorText: "Не удалось загрузить отзывы.",
    loading: false,
    setter: (data) => setReviews(data),
    ui: {
      statusEl: document.querySelector("#reviews-status"),
      retryBtn: document.querySelector("#reviews-retry"),
      listEl: document.querySelector("#reviews-list")
    }
  }
};

function initSessionVisits() {
  const visitsEl = document.querySelector("#session-visits");
  const nextCount = Number(readStorage(sessionStorage, STORAGE_KEYS.visits, 0) || 0) + 1;
  writeStorage(sessionStorage, STORAGE_KEYS.visits, nextCount);
  if (visitsEl) visitsEl.textContent = `Загрузок в этой вкладке: ${nextCount}`;
}

function showState(ui, state, message = "") {
  const { statusEl, retryBtn, listEl } = ui;
  if (!statusEl || !listEl) return;

  if (state === "loading") {
    statusEl.textContent = message || "Загрузка...";
    statusEl.hidden = false;
    if (retryBtn) {
      retryBtn.hidden = true;
      retryBtn.disabled = true;
    }
    listEl.hidden = true;
    return;
  }

  if (state === "error") {
    statusEl.textContent = message || "Не удалось загрузить данные.";
    statusEl.hidden = false;
    if (retryBtn) {
      retryBtn.hidden = false;
      retryBtn.disabled = false;
    }
    listEl.hidden = true;
    listEl.textContent = "";
    return;
  }

  if (state === "empty") {
    statusEl.textContent = message || "Пока пусто.";
    statusEl.hidden = false;
    if (retryBtn) {
      retryBtn.hidden = true;
      retryBtn.disabled = false;
    }
    listEl.hidden = true;
    listEl.textContent = "";
    return;
  }

  statusEl.textContent = "";
  statusEl.hidden = true;
  if (retryBtn) {
    retryBtn.hidden = true;
    retryBtn.disabled = false;
  }
  listEl.hidden = false;
}

async function loadSection(key) {
  const section = sectionsUI[key];
  if (!section || section.loading) return;

  section.loading = true;
  const { retryBtn } = section.ui;
  if (retryBtn) retryBtn.disabled = true;

  try {
    showState(section.ui, "loading", "Загрузка...");
    const data = await loadJSON(section.file);
    if (!Array.isArray(data)) {
      throw new Error(`Некорректный формат данных в ${section.file}`);
    }

    section.setter(data);
    showState(section.ui, data.length === 0 ? "empty" : "success", section.emptyText);
  } catch (error) {
    console.error(`Ошибка загрузки ${section.file}:`, error);
    showState(section.ui, "error", error?.message || section.errorText);
  } finally {
    section.loading = false;
    if (retryBtn) retryBtn.disabled = false;
  }
}

function bindRetries() {
  Object.keys(sectionsUI).forEach((key) => {
    const btn = sectionsUI[key].ui.retryBtn;
    if (!btn || btn.dataset.bound === "1") return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", () => loadSection(key));
  });
}

async function init() {
  initSessionVisits();
  initTheme();
  initFaq();
  initForm();
  bindRetries();

  await Promise.all([
    loadSection("projects"),
    loadSection("services"),
    loadSection("reviews"),
    initBlog()
  ]);
}

init();