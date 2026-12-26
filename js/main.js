import { loadJSON } from "./api.js";

async function loadContent() {
  return Promise.all([
    loadJSON("projects.json"),
    loadJSON("services.json"),
    loadJSON("reviews.json")
  ]);
}

function showLoadError(message) {
  const statusEl =
    document.querySelector("#data-error") ||
    document.querySelector("#form-status") ||
    document.querySelector("#projects-list");

  if (!statusEl) return;

  statusEl.hidden = false;
  statusEl.classList.remove("is-hidden", "loading", "success");
  statusEl.classList.add("error", "error-banner");
  statusEl.textContent = message;
}

async function init() {
  try {
    const [projects, services, reviews] = await loadContent();

    if (
      !Array.isArray(projects) ||
      !Array.isArray(services) ||
      !Array.isArray(reviews)
    ) {
      throw new Error("Некорректный формат данных в одном из JSON-файлов.");
    }

    console.log("Lab 15 — параллельная загрузка OK:", {
      projects: projects.length,
      services: services.length,
      reviews: reviews.length
    });

    if (typeof window.setProjects === "function") {
      window.setProjects(projects);
    }
    if (typeof window.setServices === "function") {
      window.setServices(services);
    }
    if (typeof window.setReviews === "function") {
      window.setReviews(reviews);
    }
  } catch (error) {
    console.error("Ошибка параллельной загрузки:", error);
    showLoadError(
      "Не удалось загрузить данные портфолио. Проверьте подключение или обновите страницу."
    );
  }
}

init();