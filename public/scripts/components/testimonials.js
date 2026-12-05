function starsMarkup(rating) {
  return Array.from({ length: 5 }, (_, i) =>
    i < rating
      ? '<i class="ri-star-fill" aria-hidden="true"></i>'
      : '<i class="ri-star-line" aria-hidden="true"></i>'
  ).join("");
}

function cardMarkup(testimonial) {
  return `
    <li class="testimonial-card">
      <div class="testimonial-header">
        <img src="${testimonial.image}" alt="${testimonial.name}" class="testimonial-avatar" width="44" height="44" loading="lazy" decoding="async" />
        <div>
          <span class="testimonial-name">${testimonial.name}</span>
          <span class="testimonial-badge">Verified Customer</span>
        </div>
      </div>
      <div class="testimonial-rating" aria-label="${testimonial.rating} out of 5 stars">
        ${starsMarkup(testimonial.rating)}
      </div>
      <p class="testimonial-message">${testimonial.message}</p>
    </li>`;
}

export function renderTestimonials(testimonials, container, { initialCount = 3 } = {}) {
  const toggle = document.querySelector("[data-testimonials-toggle]");
  let expanded = false;

  function paint() {
    const visible = expanded ? testimonials : testimonials.slice(0, initialCount);
    container.innerHTML = visible.map(cardMarkup).join("");
    if (toggle) toggle.textContent = expanded ? "Show less" : "Show more";
  }

  paint();

  if (!toggle) return;
  if (testimonials.length <= initialCount) {
    toggle.hidden = true;
    return;
  }

  toggle.addEventListener("click", () => {
    expanded = !expanded;
    paint();
  });
}
