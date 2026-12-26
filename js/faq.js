export function initFAQ() {
  const items = document.querySelectorAll(".faq-item");
  items.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    const icon = btn?.querySelector("span");
    if (!btn || btn.dataset.bound === "1") return;

    btn.dataset.bound = "1";
    btn.disabled = false;

    const sync = () => {
      const isOpen = item.classList.contains("active");
      btn.setAttribute("aria-expanded", String(isOpen));
      if (icon) icon.textContent = isOpen ? "−" : "＋";
    };

    sync();
    btn.addEventListener("click", () => {
      item.classList.toggle("active");
      sync();
    });
  });
}

export const initFaq = initFAQ;