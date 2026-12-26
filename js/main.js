import { loadJSON } from "./api.js";

const sectionsUI = {
  projects: {
    file: "projects.json",
    emptyText: "Проектов пока нет.",
    errorText: "Не удалось загрузить проекты.",
    setter: (data) => window.setProjects?.(data),
    ui: {
      statusEl: document.querySelector("#projects-status"),
      retryBtn: document.querySelector("#projects-retry"),
      listEl: document.querySelector("#projects-list")
    }
  },
  services: {
    file: "services.json",
    emptyText: "Услуг пока нет.",
    errorText: "Не удалось загрузить услуги.",
    setter: (data) => window.setServices?.(data),
    ui: {
      statusEl: document.querySelector("#services-status"),
      retryBtn: document.querySelector("#services-retry"),
      listEl: document.querySelector("#services-list")
    }
  },
  reviews: {
    file: "reviews.json",
    emptyText: "Отзывов пока нет.",
    errorText: "Не удалось загрузить отзывы.",
    setter: (data) => window.setReviews?.(data),
    ui: {
      statusEl: document.querySelector("#reviews-status"),
      retryBtn: document.querySelector("#reviews-retry"),
      listEl: document.querySelector("#reviews-list")
    }
  }
};

function setSectionState(ui, state, message = "") {
  const { statusEl, retryBtn, listEl } = ui;
  if (!statusEl || !listEl) return;

  if (state === "loading") {
    statusEl.textContent = message || "Загрузка...";
    statusEl.hidden = false;
    if (retryBtn) retryBtn.hidden = true;
    listEl.hidden = true;
    return;
  }

  if (state === "error") {
    statusEl.textContent = message || "Не удалось загрузить данные.";
    statusEl.hidden = false;
    if (retryBtn) retryBtn.hidden = false;
    listEl.hidden = true;
    listEl.textContent = "";
    return;
  }

  if (state === "empty") {
    statusEl.textContent = message || "Пока пусто.";
    statusEl.hidden = false;
    if (retryBtn) retryBtn.hidden = true;
    listEl.hidden = true;
    listEl.textContent = "";
    return;
  }

  statusEl.textContent = "";
  statusEl.hidden = true;
  if (retryBtn) retryBtn.hidden = true;
  listEl.hidden = false;
}

async function loadSection(key) {
  const section = sectionsUI[key];
  if (!section) return;

  setSectionState(section.ui, "loading", "Загрузка...");

  try {
    const data = await loadJSON(section.file);
    if (!Array.isArray(data)) {
      throw new Error(`Некорректный формат данных в ${section.file}`);
    }

    section.setter(data);

    if (data.length === 0) {
      setSectionState(section.ui, "empty", section.emptyText);
    } else {
      setSectionState(section.ui, "success");
    }
  } catch (error) {
    console.error(`Ошибка загрузки ${section.file}:`, error);
    setSectionState(section.ui, "error", section.errorText);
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
