import { requestJSON } from "./api.js";

const API_BASE = "https://jsonplaceholder.typicode.com";
const PAGE_SIZE = 6;

const state = {
  posts: [],
  usersById: new Map(),
  query: "",
  authorId: "all",
  limit: PAGE_SIZE,
  loading: false,
  commentsCache: new Map(),
  commentsInFlight: new Map()
};

function getElements() {
  return {
    section: document.querySelector("#blog"),
    searchInput: document.querySelector("#blog-search"),
    authorSelect: document.querySelector("#blog-author"),
    statusEl: document.querySelector("#blog-status"),
    retryBtn: document.querySelector("#blog-retry"),
    listEl: document.querySelector("#blog-list"),
    moreBtn: document.querySelector("#blog-more")
  };
}

function setBlogSectionState(els, mode, message = "") {
  const { statusEl, retryBtn, listEl, moreBtn } = els;
  if (!statusEl || !listEl) return;

  if (mode === "loading") {
    statusEl.textContent = message || "Загрузка...";
    statusEl.hidden = false;
    if (retryBtn) {
      retryBtn.hidden = true;
      retryBtn.disabled = true;
    }
    listEl.hidden = true;
    if (moreBtn) moreBtn.hidden = true;
    return;
  }

  if (mode === "error") {
    statusEl.textContent = message || "Не удалось загрузить записи блога.";
    statusEl.hidden = false;
    if (retryBtn) {
      retryBtn.hidden = false;
      retryBtn.disabled = false;
    }
    listEl.hidden = true;
    listEl.textContent = "";
    if (moreBtn) moreBtn.hidden = true;
    return;
  }

  if (mode === "empty") {
    statusEl.textContent = message || "Записей не найдено.";
    statusEl.hidden = false;
    if (retryBtn) {
      retryBtn.hidden = true;
      retryBtn.disabled = false;
    }
    listEl.hidden = true;
    listEl.textContent = "";
    if (moreBtn) moreBtn.hidden = true;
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

function populateAuthors(selectEl, users) {
  if (!selectEl) return;
  const currentValue = state.authorId;
  selectEl.replaceChildren();

  const allOpt = document.createElement("option");
  allOpt.value = "all";
  allOpt.textContent = "Все авторы";
  selectEl.appendChild(allOpt);

  users.forEach((user) => {
    const opt = document.createElement("option");
    opt.value = String(user.id);
    opt.textContent = user.name;
    selectEl.appendChild(opt);
  });

  const hasCurrent = Array.from(selectEl.options).some((o) => o.value === currentValue);
  selectEl.value = hasCurrent ? currentValue : "all";
  state.authorId = selectEl.value;
}

function getFilteredPosts() {
  const q = state.query.trim().toLowerCase();
  return state.posts.filter((post) => {
    const matchesAuthor =
      state.authorId === "all" || String(post.userId) === state.authorId;
    const matchesTitle = !q || String(post.title || "").toLowerCase().includes(q);
    return matchesAuthor && matchesTitle;
  });
}

function setCommentsState(box, mode, message = "", comments = []) {
  const statusEl = box.querySelector(".blog-comments-status");
  const retryBtn = box.querySelector(".blog-comments-retry");
  const itemsEl = box.querySelector(".blog-comments-list");

  if (mode === "loading") {
    statusEl.textContent = message || "Загрузка комментариев...";
    statusEl.hidden = false;
    retryBtn.hidden = true;
    retryBtn.disabled = true;
    itemsEl.hidden = true;
    return;
  }

  if (mode === "error") {
    statusEl.textContent = message || "Не удалось загрузить комментарии.";
    statusEl.hidden = false;
    retryBtn.hidden = false;
    retryBtn.disabled = false;
    itemsEl.hidden = true;
    itemsEl.textContent = "";
    return;
  }

  if (mode === "empty") {
    statusEl.textContent = message || "Комментариев пока нет.";
    statusEl.hidden = false;
    retryBtn.hidden = true;
    itemsEl.hidden = true;
    itemsEl.textContent = "";
    return;
  }

  statusEl.textContent = "";
  statusEl.hidden = true;
  retryBtn.hidden = true;
  itemsEl.hidden = false;
  itemsEl.replaceChildren();

  comments.forEach((comment) => {
    const li = document.createElement("li");
    li.className = "blog-comment-item";

    const authorLine = document.createElement("strong");
    authorLine.textContent = `${comment.name} (${comment.email})`;

    const bodyLine = document.createElement("p");
    bodyLine.textContent = comment.body;

    li.appendChild(authorLine);
    li.appendChild(bodyLine);
    itemsEl.appendChild(li);
  });
}

async function loadComments(postId) {
  return requestJSON(`${API_BASE}/posts/${postId}/comments`);
}

async function loadPostComments(postId, box, { force = false } = {}) {
  if (!force && state.commentsCache.has(postId)) {
    const cached = state.commentsCache.get(postId);
    setCommentsState(box, cached.length ? "success" : "empty", "", cached);
    return;
  }

  setCommentsState(box, "loading", "Загрузка комментариев...");

  let promise = state.commentsInFlight.get(postId);
  if (!promise) {
    promise = loadComments(postId)
      .then((comments) => {
        const list = Array.isArray(comments) ? comments : [];
        state.commentsCache.set(postId, list);
        return list;
      })
      .finally(() => {
        state.commentsInFlight.delete(postId);
      });
    state.commentsInFlight.set(postId, promise);
  }

  try {
    const list = await promise;
    setCommentsState(box, list.length ? "success" : "empty", "", list);
  } catch (error) {
    console.error(`Ошибка загрузки комментариев для поста ${postId}:`, error);
    setCommentsState(
      box,
      "error",
      error?.message || "Не удалось загрузить комментарии."
    );
  }
}

function createPostCard(post, users) {
  const article = document.createElement("article");
  article.className = "blog-card";

  const titleEl = document.createElement("h3");
  titleEl.className = "blog-card-title";
  titleEl.textContent = post.title;

  const authorObj = users.find((user) => user.id === post.userId) || state.usersById.get(post.userId);
  const authorEl = document.createElement("p");
  authorEl.className = "blog-card-author";
  authorEl.textContent = `Автор: ${authorObj?.name || "Неизвестный автор"}`;

  const bodyEl = document.createElement("p");
  bodyEl.className = "blog-card-body";
  bodyEl.textContent = post.body;

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "button button-outline blog-comments-toggle";
  toggleBtn.textContent = "Читать подробнее";
  toggleBtn.setAttribute("aria-expanded", "false");

  const commentsBox = document.createElement("div");
  commentsBox.className = "blog-comments";
  commentsBox.hidden = true;

  const statusEl = document.createElement("p");
  statusEl.className = "blog-comments-status";
  statusEl.setAttribute("role", "status");
  statusEl.hidden = true;

  const retryBtn = document.createElement("button");
  retryBtn.type = "button";
  retryBtn.className = "button button-outline blog-comments-retry";
  retryBtn.textContent = "Повторить";
  retryBtn.hidden = true;

  const listEl = document.createElement("ul");
  listEl.className = "blog-comments-list";
  listEl.hidden = true;

  commentsBox.appendChild(statusEl);
  commentsBox.appendChild(retryBtn);
  commentsBox.appendChild(listEl);

  retryBtn.addEventListener("click", () => {
    loadPostComments(post.id, commentsBox, { force: true });
  });

  toggleBtn.addEventListener("click", async () => {
    const isOpen = !commentsBox.hidden;
    if (isOpen) {
      commentsBox.hidden = true;
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.textContent = "Читать подробнее";
      return;
    }

    commentsBox.hidden = false;
    toggleBtn.setAttribute("aria-expanded", "true");
    toggleBtn.textContent = "Скрыть комментарии";
    await loadPostComments(post.id, commentsBox);
  });

  article.appendChild(titleEl);
  article.appendChild(authorEl);
  article.appendChild(bodyEl);
  article.appendChild(toggleBtn);
  article.appendChild(commentsBox);

  return article;
}

function renderBlog(els) {
  const filtered = getFilteredPosts();

  if (filtered.length === 0) {
    setBlogSectionState(els, "empty", "Записей по выбранным фильтрам не найдено.");
    return;
  }

  setBlogSectionState(els, "success");
  const visiblePosts = filtered.slice(0, state.limit);
  const users = Array.from(state.usersById.values());

  els.listEl.replaceChildren();
  visiblePosts.forEach((post) => {
    els.listEl.appendChild(createPostCard(post, users));
  });

  if (els.moreBtn) {
    els.moreBtn.hidden = state.limit >= filtered.length;
  }
}

async function loadBlogData(els) {
  if (state.loading) return;
  state.loading = true;
  setBlogSectionState(els, "loading", "Загрузка записей блога...");

  try {
    const [posts, users] = await Promise.all([
      requestJSON(`${API_BASE}/posts`),
      requestJSON(`${API_BASE}/users`)
    ]);

    if (!Array.isArray(posts) || !Array.isArray(users)) {
      throw new Error("Некорректный формат ответа API для блога.");
    }

    state.posts = posts;
    state.usersById = new Map(users.map((user) => [user.id, user]));
    state.limit = PAGE_SIZE;

    populateAuthors(els.authorSelect, users);
    renderBlog(els);
  } catch (error) {
    console.error("Ошибка загрузки блога:", error);
    setBlogSectionState(
      els,
      "error",
      error?.message || "Не удалось загрузить записи блога."
    );
  } finally {
    state.loading = false;
  }
}

function bindBlogEvents(els) {
  if (els.searchInput && els.searchInput.dataset.bound !== "1") {
    els.searchInput.dataset.bound = "1";
    els.searchInput.addEventListener("input", () => {
      state.query = els.searchInput.value;
      state.limit = PAGE_SIZE;
      renderBlog(els);
    });
  }

  if (els.authorSelect && els.authorSelect.dataset.bound !== "1") {
    els.authorSelect.dataset.bound = "1";
    els.authorSelect.addEventListener("change", () => {
      state.authorId = els.authorSelect.value;
      state.limit = PAGE_SIZE;
      renderBlog(els);
    });
  }

  if (els.retryBtn && els.retryBtn.dataset.bound !== "1") {
    els.retryBtn.dataset.bound = "1";
    els.retryBtn.addEventListener("click", () => {
      loadBlog();
    });
  }

  if (els.moreBtn && els.moreBtn.dataset.bound !== "1") {
    els.moreBtn.dataset.bound = "1";
    els.moreBtn.addEventListener("click", () => {
      state.limit += PAGE_SIZE;
      renderBlog(els);
    });
  }
}

export async function loadBlog() {
  const els = getElements();
  if (!els.section || !els.listEl) return;
  bindBlogEvents(els);
  await loadBlogData(els);
}