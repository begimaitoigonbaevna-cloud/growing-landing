export function initFaq() {
  const items = document.querySelectorAll(".faq-item");
  items.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    const icon = btn?.querySelector("span");
    if (!btn) return;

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