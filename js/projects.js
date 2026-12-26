import { STORAGE_KEYS, readStorage, writeStorage } from "./storage.js";

const PAGE_SIZE = 4;

const state = {
  items: [],
  query: "",
  category: "all",
  tech: "all",
  sort: "default",
  favoritesOnly: false,
  favorites: new Set(readStorage(localStorage, STORAGE_KEYS.favorites, [])),
  limit: PAGE_SIZE
};

function restoreFilters() {
  const saved = readStorage(localStorage, STORAGE_KEYS.filters, null);
  if (!saved || typeof saved !== "object") return;
  state.category = saved.category || "all";
  state.tech = saved.tech || "all";
  state.sort = saved.sort || "default";
}

function persistFilters() {
  writeStorage(localStorage, STORAGE_KEYS.filters, {
    category: state.category,
    tech: state.tech,
    sort: state.sort
  });
}

function getFilteredAndSorted() {
  const q = state.query.trim().toLowerCase();

  const filtered = state.items.filter((p) => {
    if (state.favoritesOnly && !state.favorites.has(p.id)) return false;
    if (state.category !== "all" && p.category !== state.category) return false;
    const techs = Array.isArray(p.technologies) ? p.technologies : [];
    if (state.tech !== "all" && !techs.includes(state.tech)) return false;

    if (!q) return true;
    const hay = `${p.title || ""} ${p.description || ""} ${techs.join(" ")}`.toLowerCase();
    return hay.includes(q);
  });

  const sorted = [...filtered];
  if (state.sort === "name-asc") sorted.sort((a, b) => a.title.localeCompare(b.title, "ru"));
  if (state.sort === "name-desc") sorted.sort((a, b) => b.title.localeCompare(a.title, "ru"));
  if (state.sort === "rating-desc") sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  if (state.sort === "year-desc") sorted.sort((a, b) => (b.year || 0) - (a.year || 0));

  return sorted;
}

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-item-card";

  if (project.image) {
    const img = document.createElement("img");
    img.className = "project-item-image";
    img.src = project.image;
    img.alt = project.title || "Проект";
    img.loading = "lazy";
    card.appendChild(img);
  }

  const title = document.createElement("h3");
  title.textContent = project.title || "";

  const desc = document.createElement("p");
  desc.textContent = project.description || "";

  const techsWrap = document.createElement("div");
  techsWrap.className = "project-item-techs";
  (project.technologies || []).forEach((t) => {
    const tag = document.createElement("span");
    tag.className = "project-tech-tag";
    tag.textContent = t;
    techsWrap.appendChild(tag);
  });

  const meta = document.createElement("div");
  meta.className = "project-item-meta";
  meta.textContent = `Год: ${project.year ?? "—"} · Рейтинг: ${project.rating ?? "—"}/5`;

  const favBtn = document.createElement("button");
  favBtn.type = "button";
  const isFav = state.favorites.has(project.id);
  favBtn.className = `favorite-btn${isFav ? " is-favorite" : ""}`;
  favBtn.setAttribute("aria-pressed", String(isFav));
  favBtn.textContent = isFav ? "♥ В избранном" : "♡ В избранное";
  favBtn.addEventListener("click", () => {
    if (state.favorites.has(project.id)) {
      state.favorites.delete(project.id);
    } else {
      state.favorites.add(project.id);
    }
    writeStorage(localStorage, STORAGE_KEYS.favorites, [...state.favorites]);
    renderProjects();
  });

  card.append(title, desc, techsWrap, meta, favBtn);
  return card;
}

function renderProjects() {
  const listEl = document.querySelector("#projects-list");
  const countEl = document.querySelector("#count");
  const emptyEl = document.querySelector("#empty-state");
  const moreBtn = document.querySelector("#show-more");
  const favCountEl = document.querySelector("#favorites-count");
  const favFilterBtn = document.querySelector("#favorites-filter-btn");

  if (favCountEl) favCountEl.textContent = String(state.favorites.size);
  if (favFilterBtn) favFilterBtn.setAttribute("aria-pressed", String(state.favoritesOnly));

  const filtered = getFilteredAndSorted();
  const visible = filtered.slice(0, state.limit);

  if (listEl) {
    listEl.replaceChildren();
    visible.forEach((p) => listEl.appendChild(createProjectCard(p)));
  }

  if (countEl) {
    countEl.textContent = `Найдено: ${filtered.length} из ${state.items.length} (показано: ${visible.length})`;
  }
  if (emptyEl) {
    emptyEl.classList.toggle("hidden", filtered.length > 0);
  }
  if (moreBtn) {
    moreBtn.classList.toggle("hidden", state.limit >= filtered.length);
  }
}

function bindControls() {
  const searchInput = document.querySelector("#project-search");
  const clearBtn = document.querySelector("#clear-search");
  const filtersWrap = document.querySelector("#project-filters");
  const techSelect = document.querySelector("#tech");
  const sortSelect = document.querySelector("#sort");
  const favFilterBtn = document.querySelector("#favorites-filter-btn");
  const moreBtn = document.querySelector("#show-more");

  if (techSelect) techSelect.value = state.tech;
  if (sortSelect) sortSelect.value = state.sort;
  filtersWrap?.querySelectorAll(".category").forEach((btn) => {
    btn.classList.toggle("is-selected", btn.dataset.category === state.category);
  });

  if (searchInput && searchInput.dataset.bound !== "1") {
    searchInput.dataset.bound = "1";
    searchInput.addEventListener("input", () => {
      state.query = searchInput.value;
      state.limit = PAGE_SIZE;
      renderProjects();
    });
  }

  if (clearBtn && clearBtn.dataset.bound !== "1") {
    clearBtn.dataset.bound = "1";
    clearBtn.addEventListener("click", () => {
      state.query = "";
      state.limit = PAGE_SIZE;
      if (searchInput) searchInput.value = "";
      renderProjects();
    });
  }

  if (filtersWrap && filtersWrap.dataset.bound !== "1") {
    filtersWrap.dataset.bound = "1";
    filtersWrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".category");
      if (!btn) return;
      state.category = btn.dataset.category || "all";
      state.limit = PAGE_SIZE;
      filtersWrap.querySelectorAll(".category").forEach((b) => {
        b.classList.toggle("is-selected", b === btn);
      });
      persistFilters();
      renderProjects();
    });
  }

  if (favFilterBtn && favFilterBtn.dataset.bound !== "1") {
    favFilterBtn.dataset.bound = "1";
    favFilterBtn.addEventListener("click", () => {
      state.favoritesOnly = !state.favoritesOnly;
      state.limit = PAGE_SIZE;
      renderProjects();
    });
  }

  if (techSelect && techSelect.dataset.bound !== "1") {
    techSelect.dataset.bound = "1";
    techSelect.addEventListener("change", () => {
      state.tech = techSelect.value;
      state.limit = PAGE_SIZE;
      persistFilters();
      renderProjects();
    });
  }

  if (sortSelect && sortSelect.dataset.bound !== "1") {
    sortSelect.dataset.bound = "1";
    sortSelect.addEventListener("change", () => {
      state.sort = sortSelect.value;
      state.limit = PAGE_SIZE;
      persistFilters();
      renderProjects();
    });
  }

  if (moreBtn && moreBtn.dataset.bound !== "1") {
    moreBtn.dataset.bound = "1";
    moreBtn.addEventListener("click", () => {
      state.limit += PAGE_SIZE;
      renderProjects();
    });
  }
}

export function setProjects(items) {
  state.items = Array.isArray(items) ? items : [];
  restoreFilters();
  state.limit = PAGE_SIZE;
  bindControls();
  renderProjects();
}