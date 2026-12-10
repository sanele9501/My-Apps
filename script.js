// Inline SVG artwork per product type so every item always displays a picture
function renderItemArtwork(product) {
  const artByKey = {
    maize: `
      <svg viewBox="0 0 240 140" class="product-svg" role="img" aria-label="${product.name}">
        <rect width="240" height="140" rx="8" fill="#eff6ff"/>
        <path d="M72 24 H168 L180 116 H60 Z" fill="#ffffff" stroke="#0f294a" stroke-width="3"/>
        <rect x="80" y="48" width="80" height="36" rx="6" fill="#1e40af"/>
        <circle cx="120" cy="66" r="11" fill="#f59e0b"/>
      </svg>
    `,
    oil: `
      <svg viewBox="0 0 240 140" class="product-svg" role="img" aria-label="${product.name}">
        <rect width="240" height="140" rx="8" fill="#eff6ff"/>
        <rect x="106" y="16" width="28" height="14" rx="3" fill="#0f294a"/>
        <path d="M102 30 H138 L154 56 V116 H86 V56 Z" fill="#fef3c7" stroke="#0f294a" stroke-width="3"/>
        <rect x="94" y="68" width="52" height="28" rx="4" fill="#1e40af"/>
      </svg>
    `,
    drink: `
      <svg viewBox="0 0 240 140" class="product-svg" role="img" aria-label="${product.name}">
        <rect width="240" height="140" rx="8" fill="#eff6ff"/>
        <path d="M96 26 H144 L138 116 H102 Z" fill="#dbeafe" stroke="#0f294a" stroke-width="3"/>
        <line x1="126" y1="12" x2="117" y2="42" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
        <rect x="100" y="58" width="40" height="28" rx="4" fill="#1e40af"/>
      </svg>
    `,
    water: `
      <svg viewBox="0 0 240 140" class="product-svg" role="img" aria-label="${product.name}">
        <rect width="240" height="140" rx="8" fill="#eff6ff"/>
        <rect x="108" y="16" width="24" height="14" rx="3" fill="#1e40af"/>
        <path d="M102 30 H138 L146 54 V116 H94 V54 Z" fill="#e0f2fe" stroke="#0f294a" stroke-width="3"/>
        <path d="M120 62 C110 77 109 89 120 96 C131 89 130 77 120 62 Z" fill="#2563eb"/>
      </svg>
    `,
    energy: `
      <svg viewBox="0 0 240 140" class="product-svg" role="img" aria-label="${product.name}">
        <rect width="240" height="140" rx="8" fill="#eff6ff"/>
        <rect x="92" y="22" width="56" height="94" rx="9" fill="#1e40af" stroke="#0f294a" stroke-width="3"/>
        <polygon points="123,38 107,68 120,68 116,96 135,64 121,64" fill="#f59e0b"/>
      </svg>
    `,
    bread: `
      <svg viewBox="0 0 240 140" class="product-svg" role="img" aria-label="${product.name}">
        <rect width="240" height="140" rx="8" fill="#eff6ff"/>
        <path d="M64 68 C64 40 92 30 120 30 C148 30 176 40 176 68 V114 H64 Z" fill="#fde68a" stroke="#0f294a" stroke-width="3"/>
        <path d="M64 68 C64 48 90 42 120 42 C150 42 176 48 176 68" fill="none" stroke="#f59e0b" stroke-width="4"/>
      </svg>
    `,
    yogurt: `
      <svg viewBox="0 0 240 140" class="product-svg" role="img" aria-label="${product.name}">
        <rect width="240" height="140" rx="8" fill="#eff6ff"/>
        <path d="M78 36 H162 L150 116 H90 Z" fill="#ffffff" stroke="#0f294a" stroke-width="3"/>
        <rect x="72" y="26" width="96" height="12" rx="4" fill="#1e40af"/>
        <circle cx="120" cy="76" r="14" fill="#f59e0b"/>
      </svg>
    `,
    milk: `
      <svg viewBox="0 0 240 140" class="product-svg" role="img" aria-label="${product.name}">
        <rect width="240" height="140" rx="8" fill="#eff6ff"/>
        <polygon points="86,46 122,26 154,46 154,116 86,116" fill="#ffffff" stroke="#0f294a" stroke-width="3"/>
        <rect x="94" y="64" width="52" height="30" rx="4" fill="#1e40af"/>
      </svg>
    `,
    eggs: `
      <svg viewBox="0 0 240 140" class="product-svg" role="img" aria-label="${product.name}">
        <rect width="240" height="140" rx="8" fill="#eff6ff"/>
        <ellipse cx="88" cy="76" rx="18" ry="25" fill="#fef3c7" stroke="#0f294a" stroke-width="3"/>
        <ellipse cx="120" cy="70" rx="18" ry="25" fill="#ffffff" stroke="#0f294a" stroke-width="3"/>
        <ellipse cx="152" cy="76" rx="18" ry="25" fill="#fef3c7" stroke="#0f294a" stroke-width="3"/>
      </svg>
    `,
    meat: `
      <svg viewBox="0 0 240 140" class="product-svg" role="img" aria-label="${product.name}">
        <rect width="240" height="140" rx="8" fill="#eff6ff"/>
        <rect x="66" y="42" width="108" height="72" rx="11" fill="#fecaca" stroke="#0f294a" stroke-width="3"/>
        <circle cx="100" cy="78" r="15" fill="#dc2626"/>
        <circle cx="140" cy="78" r="15" fill="#dc2626"/>
      </svg>
    `,
    salt: `
      <svg viewBox="0 0 240 140" class="product-svg" role="img" aria-label="${product.name}">
        <rect width="240" height="140" rx="8" fill="#eff6ff"/>
        <rect x="108" y="18" width="24" height="14" rx="3" fill="#1e40af"/>
        <rect x="94" y="32" width="52" height="84" rx="8" fill="#ffffff" stroke="#0f294a" stroke-width="3"/>
        <rect x="100" y="58" width="40" height="32" rx="4" fill="#dbeafe" stroke="#1e40af" stroke-width="2"/>
        <circle cx="111" cy="74" r="2.5" fill="#0f294a"/>
        <circle cx="120" cy="74" r="2.5" fill="#0f294a"/>
        <circle cx="129" cy="74" r="2.5" fill="#0f294a"/>
      </svg>
    `,
    sugar: `
      <svg viewBox="0 0 240 140" class="product-svg" role="img" aria-label="${product.name}">
        <rect width="240" height="140" rx="8" fill="#eff6ff"/>
        <path d="M78 30 H162 L172 116 H68 Z" fill="#ffffff" stroke="#0f294a" stroke-width="3"/>
        <rect x="86" y="52" width="68" height="36" rx="5" fill="#1e40af"/>
        <polygon points="120,58 129,70 120,82 111,70" fill="#f59e0b"/>
      </svg>
    `,
    tea: `
      <svg viewBox="0 0 240 140" class="product-svg" role="img" aria-label="${product.name}">
        <rect width="240" height="140" rx="8" fill="#eff6ff"/>
        <rect x="74" y="36" width="92" height="78" rx="7" fill="#fef3c7" stroke="#0f294a" stroke-width="3"/>
        <rect x="86" y="48" width="68" height="28" rx="4" fill="#1e40af"/>
        <circle cx="120" cy="92" r="9" fill="#d97706"/>
      </svg>
    `
  };

  return artByKey[product.art] || artByKey.sugar;
}

// 1. Store Products Data
const storeProducts = [
  { id: 1, name: "Super Maize Meal (10kg)", category: "Maize Meal", price: 115.00, art: "maize", desc: "Fortified white super maize meal for smooth pap." },
  { id: 2, name: "Super Maize Meal (5kg)", category: "Maize Meal", price: 62.50, art: "maize", desc: "Convenient family-size 5kg bag of maize meal." },
  { id: 3, name: "Sunflower Cooking Oil (2L)", category: "Cooking Oil", price: 68.00, art: "oil", desc: "Pure triple-refined sunflower cooking oil." },
  { id: 4, name: "Sunflower Cooking Oil (750ml)", category: "Cooking Oil", price: 29.00, art: "oil", desc: "Everyday cooking oil bottle for frying & baking." },
  { id: 5, name: "Assorted Cold Drink (2L)", category: "Drinks", price: 24.00, art: "drink", desc: "Ice-cold fizzy cola, orange, or lemon soda." },
  { id: 6, name: "Still Spring Water (500ml)", category: "Drinks", price: 10.00, art: "water", desc: "Refreshing chilled bottled spring water." },
  { id: 7, name: "Energy Drink Can (500ml)", category: "Drinks", price: 18.50, art: "energy", desc: "Instant energy boost for students and shoppers." },
  { id: 8, name: "White Bread Loaf (700g)", category: "Bakery", price: 18.00, art: "bread", desc: "Soft freshly baked sliced white bread for sandwiches & toast." },
  { id: 9, name: "Dairy Yogurt Tub (500g)", category: "Dairy", price: 21.00, art: "yogurt", desc: "Creamy chilled strawberry or vanilla dairy yogurt." },
  { id: 10, name: "Fresh Full Cream Milk (1L)", category: "Dairy", price: 23.50, art: "milk", desc: "Chilled full cream milk for coffee, cereal & baking." },
  { id: 11, name: "Large Eggs (6 Pack)", category: "Dairy & Eggs", price: 26.00, art: "eggs", desc: "Six fresh large farm eggs for everyday meals." },
  { id: 12, name: "Braai Boerewors (500g)", category: "Meat", price: 58.00, art: "meat", desc: "Seasoned traditional sausage pack ready for pan or braai." },
  { id: 13, name: "Chicken Drumsticks (1kg)", category: "Meat", price: 64.00, art: "meat", desc: "Fresh chicken drumsticks for stews, roasting, or frying." },
  { id: 14, name: "Fine Table Salt (500g)", category: "Pantry", price: 11.50, art: "salt", desc: "Iodated fine table salt for cooking and seasoning." },
  { id: 15, name: "White Sugar (2kg)", category: "Pantry", price: 46.00, art: "sugar", desc: "Refined white crystal sugar for tea, coffee & baking." },
  { id: 16, name: "Rooibos Tea Bags (40 Pack)", category: "Pantry", price: 27.50, art: "tea", desc: "Rich, caffeine-free South African rooibos tea bags." }
];

let cart = JSON.parse(localStorage.getItem("mondeCart") || "[]");
let lastCompletedSlip = null;

// 2. Render Product Slider & Dropdown Options
function initStore() {
  const track = document.getElementById("productTrack");
  const select = document.getElementById("itemSelect");
  const guestInput = document.getElementById("guestLabelInput");

  if (guestInput) {
    guestInput.value = localStorage.getItem("mondeGuestLabel") || "";
  }

  track.innerHTML = "";
  select.innerHTML = "";

  storeProducts.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-image-wrap">
        ${renderItemArtwork(product)}
      </div>
      <div>
        <div class="product-category">${product.category}</div>
        <div class="product-title">${product.name}</div>
        <p class="product-desc">${product.desc}</p>
      </div>
      <div class="product-footer">
        <span class="price-tag">R${product.price.toFixed(2)}</span>
        <button class="btn btn-accent" onclick="quickAdd(${product.id})">+ Add to Cart</button>
      </div>
    `;
    track.appendChild(card);

    const option = document.createElement("option");
    option.value = product.id;
    option.textContent = `${product.name} — R${product.price.toFixed(2)}`;
    select.appendChild(option);
  });

  renderCart();
}

function saveGuestLabel() {
  const input = document.getElementById("guestLabelInput");
  if (input) {
    localStorage.setItem("mondeGuestLabel", input.value);
  }
}

function getShopperLabel() {
  const customGuest = (document.getElementById("guestLabelInput")?.value || "").trim();
  return customGuest ? `Guest: ${customGuest}` : "Guest Shopper";
}

// 3. Horizontal Slider Controls
function slideProducts(offset) {
  const track = document.getElementById("productTrack");
  track.scrollBy({ left: offset, behavior: "smooth" });
}

// 4. Shopping Cart & Price Calculator Functions
function saveCart() {
  localStorage.setItem("mondeCart", JSON.stringify(cart));
}

function showToast(message) {
  const toast = document.getElementById("cartToast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

function openCartDrawer() {
  document.getElementById("cartDrawer").classList.add("active");
  document.getElementById("cartDrawerOverlay").classList.add("active");
}

function closeCartDrawer() {
  document.getElementById("cartDrawer").classList.remove("active");
  document.getElementById("cartDrawerOverlay").classList.remove("active");
}

function quickAdd(productId) {
  const product = storeProducts.find(p => p.id === productId);
  if (!product) return;
  addItemToCart(product.name, 1, product.price);
}

function addSelectedItem() {
  const id = parseInt(document.getElementById("itemSelect").value);
  const qty = parseInt(document.getElementById("itemQty").value);
  if (isNaN(qty) || qty < 1) {
    alert("Please enter a valid quantity (at least 1).");
    return;
  }
  const product = storeProducts.find(p => p.id === id);
  if (product) {
    addItemToCart(product.name, qty, product.price);
  }
}

function addItemToCart(name, qty, unitPrice) {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ name, qty, unitPrice });
  }
  saveCart();
  renderCart();
  showToast(`Added ${qty}x${name} to cart`);
}

function updateCartQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
  renderCart();
}

function removeCartItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
}

function getCartGrandTotal() {
  return cart.reduce((sum, item) => sum + item.qty * item.unitPrice, 0);
}

function renderCart() {
  const tbody = document.getElementById("cartBody");
  const drawerBody = document.getElementById("drawerCartItems");
  const totalEl = document.getElementById("grandTotal");
  const drawerTotalEl = document.getElementById("drawerGrandTotal");
  const badgeEl = document.getElementById("cartBadge");
  const countEl = document.getElementById("cartItemCount");

  const totalItemsCount = cart.reduce((sum, item) => sum + item.qty, 0);
  badgeEl.textContent = totalItemsCount;
  countEl.textContent = totalItemsCount;

  if (cart.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="4" style="text-align: center; color: var(--muted); padding: 1.5rem 0;">
          Your cart is empty. Slide products above or use the form!
        </td>
      </tr>
    `;
    drawerBody.innerHTML = `
      <p style="text-align: center; color: var(--muted); margin-top: 2rem;">
        Your shopping cart is currently empty.
      </p>
    `;
    totalEl.textContent = "R0.00";
    drawerTotalEl.textContent = "R0.00";
    return;
  }

  let grandTotal = 0;
  tbody.innerHTML = "";
  drawerBody.innerHTML = "";

  cart.forEach((item, index) => {
    const subtotal = item.qty * item.unitPrice;
    grandTotal += subtotal;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td><strong>${item.name}</strong><br><small style="color:var(--muted)">@ R${item.unitPrice.toFixed(2)}</small></td>
      <td>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateCartQty(${index}, -1)">-</button>
          <span>${item.qty}x</span>
          <button class="qty-btn" onclick="updateCartQty(${index}, 1)">+</button>
        </div>
      </td>
      <td><strong>R${subtotal.toFixed(2