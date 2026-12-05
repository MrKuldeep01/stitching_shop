import { openItemDialog } from "./item-dialog.js";

function cardMarkup(item, index) {
  return `
    <li
      class="catalog-card"
      data-index="${index}"
      tabindex="0"
      role="button"
      aria-label="View details for ${item.name}"
    >
      <div class="catalog-card-img">
        <img src="${item.image}" alt="${item.name}" loading="lazy" decoding="async" />
      </div>
      <div class="catalog-card-body">
        <p class="catalog-card-category">${item.category}</p>
        <h3 class="catalog-card-name">${item.name}</h3>
        <p class="catalog-card-price">₹${item.price.toLocaleString("en-IN")}</p>
      </div>
      <span class="catalog-card-cta" aria-hidden="true">
        View details <i class="ri-arrow-right-line" aria-hidden="true"></i>
      </span>
    </li>`;
}

export function renderCatalog(items, container) {
  container.innerHTML = items.map(cardMarkup).join("");

  function openCard(card) {
    openItemDialog(items[Number(card.dataset.index)]);
  }

  container.addEventListener("click", (event) => {
    const card = event.target.closest(".catalog-card");
    if (card) openCard(card);
  });

  container.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest(".catalog-card");
    if (!card) return;
    event.preventDefault();
    openCard(card);
  });
}
