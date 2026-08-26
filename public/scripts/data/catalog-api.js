import { localCatalogItems } from "./catalog-data.js";

// Free, no-auth-required product API (https://dummyjson.com) — used here for
// real clothing photos/descriptions instead of hand-picked hotlinked images.
// Each category only holds 5 products, so we pull from a few clothing
// categories and combine them to have enough items for a full catalog page.
const CATEGORIES = [
  { slug: "mens-shirts", label: "Men's Shirts" },
  { slug: "tops", label: "Tops" },
  { slug: "womens-dresses", label: "Women's Dresses" },
];

function toRupees(usdPrice) {
  return Math.round((usdPrice * 83) / 10) * 10;
}

function normalizeApiProduct(product, label) {
  return {
    id: `api-${product.id}`,
    name: product.title,
    category: label,
    price: toRupees(product.price),
    image: product.thumbnail,
    description: product.description,
  };
}

async function fetchCategory({ slug, label }) {
  const response = await fetch(`https://dummyjson.com/products/category/${slug}`);
  if (!response.ok) throw new Error(`Catalog API responded ${response.status} for ${slug}`);
  const data = await response.json();
  return data.products.map((product) => normalizeApiProduct(product, label));
}

// Returns { apiItems, localItems } separately so callers can build a
// display list that keeps our own service item last, no matter how many
// items are shown.
export async function fetchCatalogItems() {
  try {
    const categoryResults = await Promise.all(CATEGORIES.map(fetchCategory));
    return { apiItems: categoryResults.flat(), localItems: localCatalogItems };
  } catch (error) {
    console.warn("Catalog API unavailable, showing local items only.", error);
    return { apiItems: [], localItems: localCatalogItems };
  }
}

// Builds a display list of at most `limit` items with the local items
// (our own services, not fetched products) always placed at the end.
export function buildDisplayList({ apiItems, localItems }, limit) {
  const apiCount = Math.max(limit - localItems.length, 0);
  return [...apiItems.slice(0, apiCount), ...localItems.slice(0, limit)];
}
