import "./nav.js";
import { fetchCatalogItems, buildDisplayList } from "./data/catalog-api.js";
import { renderCatalog } from "./components/catalog.js";

const catalogGrid = document.querySelector("[data-catalog-grid]");
if (catalogGrid) {
  catalogGrid.innerHTML = '<li class="catalog-loading">Loading…</li>';
  const catalog = await fetchCatalogItems();
  renderCatalog(buildDisplayList(catalog, 12), catalogGrid);
}
