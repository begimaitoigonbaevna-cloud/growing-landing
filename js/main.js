import { loadJSON } from "./api.js";

const sectionsUI = {
  projects: {
    file: "data/projects.json",
    emptyText: "Проектов пока нет.",
    errorText: "Не удалось загрузить проекты.",
    loading: false,
    setter: (data) => window.setProjects?.(data),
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
    setter: (data) => window.setServices?.(data),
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
    setter: (data) => window.setReviews?.(data),
    ui: {
      statusEl: document.querySelector("#reviews-status"),
      retryBtn: document.querySelector("#reviews-retry"),
      listEl: document.querySelector("#reviews-list")
    }
  }
};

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

function renderContent(section, data) {
  section.setter(data);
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

    renderContent(section, data);

    if (data.length === 0) {
      showState(section.ui, "empty", section.emptyText);
    } else {
      showState(section.ui, "success");
    }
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
    if (!btn) return;
    btn.addEventListener("click", () => {
      loadSection(key);
    });
  });
}

async function init() {
  bindRetries();
  await Promise.all([
    loadSection("projects"),
    loadSection("services"),
    loadSection("reviews")
  ]);
}

init();