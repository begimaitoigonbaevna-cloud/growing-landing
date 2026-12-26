const state = {
  items: [],
  index: 0,
  timerId: null
};

function getInitials(name = "") {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("") || "GL"
  );
}

function renderReview() {
  const textEl = document.querySelector("#review-text");
  const authorEl = document.querySelector("#review-author");
  const roleEl = document.querySelector("#review-role");
  const avatarEl = document.querySelector(".review-avatar");
  const starsEl = document.querySelector(".review-stars");
  const counterEl = document.querySelector("#review-counter");
  const prevBtn = document.querySelector("#prev-review");
  const nextBtn = document.querySelector("#next-review");

  const current = state.items[state.index];
  if (!current) return;

  if (textEl) textEl.textContent = current.text || "";
  if (authorEl) authorEl.textContent = current.author || "";
  if (roleEl) roleEl.textContent = current.role || "";
  if (avatarEl) avatarEl.textContent = getInitials(current.author);
  if (starsEl) {
    const rating = Math.max(1, Math.min(5, Number(current.rating) || 5));
    starsEl.textContent = "★".repeat(rating) + "☆".repeat(5 - rating);
  }
  if (counterEl) {
    const cur = String(state.index + 1).padStart(2, "0");
    const total = String(state.items.length).padStart(2, "0");
    counterEl.textContent = `${cur} / ${total}`;
  }

  const disabled = state.items.length <= 1;
  if (prevBtn) prevBtn.disabled = disabled;
  if (nextBtn) nextBtn.disabled = disabled;
}

export function stopReviewsSlider() {
  if (state.timerId !== null) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

export function startReviewsSlider(intervalMs = 6000) {
  stopReviewsSlider();
  if (state.items.length <= 1) return;
  state.timerId = setInterval(() => {
    state.index = (state.index + 1) % state.items.length;
    renderReview();
  }, intervalMs);
}

function bindControls() {
  const prevBtn = document.querySelector("#prev-review");
  const nextBtn = document.querySelector("#next-review");
  if (!prevBtn || !nextBtn || prevBtn.dataset.bound === "1") return;

  prevBtn.dataset.bound = "1";
  nextBtn.dataset.bound = "1";

  prevBtn.addEventListener("click", () => {
    if (!state.items.length) return;
    state.index = (state.index - 1 + state.items.length) % state.items.length;
    renderReview();
    startReviewsSlider();
  });

  nextBtn.addEventListener("click", () => {
    if (!state.items.length) return;
    state.index = (state.index + 1) % state.items.length;
    renderReview();
    startReviewsSlider();
  });
}

export function setReviews(items) {
  state.items = Array.isArray(items) ? items : [];
  state.index = 0;
  bindControls();
  renderReview();
  startReviewsSlider();
}