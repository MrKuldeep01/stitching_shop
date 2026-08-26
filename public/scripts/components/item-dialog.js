const WHATSAPP_NUMBER = "919728541543";

const dialog = document.getElementById("item-dialog");
const body = dialog?.querySelector(".item-dialog-body");

if (dialog) {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

export function openItemDialog(item) {
  if (!dialog || !body) return;

  const messageText = encodeURIComponent(`Hi, I'm interested in "${item.name}".`);

  body.innerHTML = `
    <img src="${item.image}" alt="${item.name}" class="item-dialog-img" />
    <p class="item-dialog-category">${item.category}</p>
    <h3 class="item-dialog-name">${item.name}</h3>
    <p class="item-dialog-price">₹${item.price.toLocaleString("en-IN")}</p>
    <a class="btn btn-primary" href="https://wa.me/${WHATSAPP_NUMBER}?text=${messageText}" target="_blank" rel="noopener">
      <i class="ri-whatsapp-line" aria-hidden="true"></i> WhatsApp Us
    </a>
  `;

  dialog.showModal();
}
