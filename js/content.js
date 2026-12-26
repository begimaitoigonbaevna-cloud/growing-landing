import { loadJSON } from "./api.js";
import { setServices } from "./services.js";
import { setProjects } from "./projects.js";
import { setReviews, startReviewsSlider } from "./reviews.js";
import { selectContactServiceById } from "./form.js";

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
    setter: (data) =>
      setServices(data, {
        onSelectService: (service) => selectContactServiceById(service.id)
      }),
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
    setter: (data) => {
      setReviews(data);
      startReviewsSlider();
    },
    ui: {
      statusEl: document.querySelector("#reviews-status"),
      retryBtn: document.querySelector("#reviews-retry"),
      listEl: document.querySelector("#reviews-list")
    }
  }
};

function showState(ui, mode, message = "") {
  const { statusEl, retryBtn, listEl } = ui;
  if (!statusEl || !listEl) return;

  if (mode === "loading") {
    statusEl.textContent = message || "Загрузка...";
    statusEl.hidden = false;
    if (retryBtn) {
      retryBtn.hidden = true;
      retryBtn.disabled = true;
    }
    listEl.hidden = true;
    return;
  }

  if (mode === "error") {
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

  if (mode === "empty") {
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
    showState(
      section.ui,
      data.length === 0 ? "empty" : "success",
      section.emptyText
    );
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
    btn.addEventListener("click", () => {
      loadSection(key);
    });
  });
}

export async function reload() {
  bindRetries();
  await Promise.allSettled([
    loadSection("projects"),
    loadSection("services"),
    loadSection("reviews")
  ]);
}