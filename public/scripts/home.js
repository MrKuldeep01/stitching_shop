import "./nav.js";
import { fetchCatalogItems, buildDisplayList } from "./data/catalog-api.js";
import { testimonials } from "./data/testimonials-data.js";
import { renderCatalog } from "./components/catalog.js";
import { renderTestimonials } from "./components/testimonials.js";

// Render local content first so it doesn't wait on the catalog API.
const testimonialsGrid = document.querySelector("[data-testimonials-grid]");
if (testimonialsGrid) renderTestimonials(testimonials, testimonialsGrid, { initialCount: 3 });

const catalogPreview = document.querySelector("[data-catalog-preview]");
if (catalogPreview) {
  catalogPreview.innerHTML = '<li class="catalog-loading">Loading…</li>';
  const catalog = await fetchCatalogItems();
  renderCatalog(buildDisplayList(catalog, 6), catalogPreview);
}
