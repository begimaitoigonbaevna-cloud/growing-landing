function createServiceCard(service, index, onSelectService) {
  const card = document.createElement("article");
  card.className = "service-card";

  const icon = document.createElement("div");
  icon.className = "service-icon";
  icon.textContent = service.icon || "✦";

  const num = document.createElement("span");
  num.className = "card-number";
  num.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = service.title || "";

  const desc = document.createElement("p");
  desc.textContent = service.description || "";

  const arrow = document.createElement("span");
  arrow.className = "card-arrow";
  arrow.textContent = "↗";

  card.append(icon, num, title, desc, arrow);

  if (typeof onSelectService === "function" && service.id) {
    card.style.cursor = "pointer";
    card.addEventListener("click", () => onSelectService(service));
  }

  return card;
}

export function setServices(items, { onSelectService } = {}) {
  const listEl = document.querySelector("#services-list");
  if (!listEl) return;

  listEl.replaceChildren();
  (Array.isArray(items) ? items : []).forEach((service, idx) => {
    listEl.appendChild(createServiceCard(service, idx, onSelectService));
  });
}