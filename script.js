// 1. Store Products Data
const storeProducts = [
  { id: 1, name: "Super Maize Meal (10kg)", category: "Maize Meal", price: 115.00, icon: "🌽", desc: "Fortified white super maize meal for smooth pap." },
  { id: 2, name: "Super Maize Meal (5kg)", category: "Maize Meal", price: 62.50, icon: "🌽", desc: "Convenient family-size 5kg bag of maize meal." },
  { id: 3, name: "Sunflower Cooking Oil (2L)", category: "Cooking Oil", price: 68.00, icon: "🌻", desc: "Pure triple-refined sunflower cooking oil." },
  { id: 4, name: "Sunflower Cooking Oil (750ml)", category: "Cooking Oil", price: 29.00, icon: "🍾", desc: "Everyday cooking oil bottle for frying & baking." },
  { id: 5, name: "Assorted Cold Drink (2L)", category: "Drinks", price: 24.00, icon: "🥤", desc: "Ice-cold fizzy cola, orange, or lemon soda." },
  { id: 6, name: "Still Spring Water (500ml)", category: "Drinks", price: 10.00, icon: "💧", desc: "Refreshing chilled bottled spring water." },
  { id: 7, name: "Energy Drink Can (500ml)", category: "Drinks", price: 18.50, icon: "⚡", desc: "Instant energy boost for drivers and students." },
  { id: 8, name: "Unleaded 95 Car Petrol (1L)", category: "Car Petrol", price: 22.50, icon: "⛽", desc: "Clean high-octane unleaded petrol per litre." }
];

const PETROL_PRICE_PER_LITRE = 22.50;
let basket = [];

// 2. Render Product Slider & Dropdown Options
function initStore() {
  const track = document.getElementById("productTrack");
  const select = document.getElementById("itemSelect");

  track.innerHTML = "";
  select.innerHTML = "";

  storeProducts.forEach(product => {
    // Slider Card
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div>
        <div class="product-icon">${product.icon}</div>
        <div class="product-category">${product.category}</div>
        <div class="product-title">${product.name}</div>
        <p class="product-desc">${product.desc}</p>
      </div>
      <div class="product-footer">
        <span class="price-tag">R${product.price.toFixed(2)}</span>
        <button class="btn btn-accent" onclick="quickAdd(${product.id})">+ Add</button>
      </div>
    `;
    track.appendChild(card);

    // Dropdown Option (exclude petrol since petrol has its own litre input)
    if (product.category !== "Car Petrol") {
      const option = document.createElement("option");
      option.value = product.id;
      option.textContent = `${product.name} — R${product.price.toFixed(2)}`;
      select.appendChild(option);
    }
  });

  checkLoggedInUser();
}

// 3. Horizontal Slider Controls
function slideProducts(offset) {
  const track = document.getElementById("productTrack");
  track.scrollBy({ left: offset, behavior: "smooth" });
}

// 4. Price Calculator Functions
function quickAdd(productId) {
  const product = storeProducts.find(p => p.id === productId);
  if (!product) return;

  if (product.category === "Car Petrol") {
    addItemToBasket("Unleaded 95 Petrol", 1, PETROL_PRICE_PER_LITRE, "L");
  } else {
    addItemToBasket(product.name, 1, product.price, "x");
  }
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
    addItemToBasket(product.name, qty, product.price, "x");
  }
}

function addPetrol() {
  const litres = parseFloat(document.getElementById("petrolLitres").value);
  if (isNaN(litres) || litres <= 0) {
    alert("Please enter a valid number of petrol litres.");
    return;
  }
  addItemToBasket("Unleaded 95 Petrol", litres, PETROL_PRICE_PER_LITRE, "L");
  document.getElementById("petrolLitres").value = "";
}

function addItemToBasket(name, qty, unitPrice, unitLabel) {
  const existing = basket.find(item => item.name === name);
  if (existing) {
    existing.qty += qty;
  } else {
    basket.push({ name, qty, unitPrice, unitLabel });
  }
  renderBasket();
}

function removeBasketItem(index) {
  basket.splice(index, 1);
  renderBasket();
}

function clearBasket() {
  basket = [];
  renderBasket();
}

function renderBasket() {
  const tbody = document.getElementById("basketBody");
  const totalEl = document.getElementById("grandTotal");

  if (basket.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="4" style="text-align: center; color: var(--muted); padding: 1.5rem 0;">
          No items added yet. Slide products above or use the form!
        </td>
      </tr>
    `;
    totalEl.textContent = "R0.00";
    return;
  }

  let grandTotal = 0;
  tbody.innerHTML = "";

  basket.forEach((item, index) => {
    const subtotal = item.qty * item.unitPrice;
    grandTotal += subtotal;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td><strong>${item.name}</strong><br><small style="color:var(--muted)">@ R${item.unitPrice.toFixed(2)}</small></td>
      <td>${item.qty}${item.unitLabel}</td>
      <td><strong>R${subtotal.toFixed(2)}</strong></td>
      <td><button class="btn btn-danger" onclick="removeBasketItem(${index})">X</button></td>
    `;
    tbody.appendChild(row);
  });

  totalEl.textContent = `R${grandTotal.toFixed(2)}`;
}

function checkoutOrder() {
  if (basket.length === 0) {
    alert("Your basket is empty! Add items or petrol before checking out.");
    return;
  }
  const currentUser = JSON.parse(localStorage.getItem("mondeCurrentUser"));
  if (!currentUser) {
    alert("Please login or register an account before completing your order.");
    openAuthModal("login");
    return;
  }
  const total = document.getElementById("grandTotal").textContent;
  alert(`Thank you, ${currentUser.fullName}! Your Monde Tuckshop order (${total}) has been placed.`);
  clearBasket();
}

// 5. Registration & Login Authentication (Stored in Browser LocalStorage)
function openAuthModal(tab) {
  document.getElementById("authModal").classList.add("active");
  switchAuthTab(tab);
}

function closeAuthModal() {
  document.getElementById("authModal").classList.remove("active");
  clearAuthAlert();
}

function switchAuthTab(tab) {
  clearAuthAlert();
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const tabLogin = document.getElementById("tabLogin");
  const tabRegister = document.getElementById("tabRegister");

  if (tab === "login") {
    loginForm.style.display = "block";
    registerForm.style.display = "none";
    tabLogin.classList.add("active");
    tabRegister.classList.remove("active");
  } else {
    loginForm.style.display = "none";
    registerForm.style.display = "block";
    tabLogin.classList.remove("active");
    tabRegister.classList.add("active");
  }
}

function showAuthAlert(message, type) {
  const alertBox = document.getElementById("authAlert");
  alertBox.textContent = message;
  alertBox.className = `alert ${type}`;
}

function clearAuthAlert() {
  const alertBox = document.getElementById("authAlert");
  alertBox.className = "alert";
  alertBox.textContent = "";
}

function handleRegister(event) {
  event.preventDefault();
  const fullName = document.getElementById("regFullName").value.trim();
  const username = document.getElementById("regUsername").value.trim().toLowerCase();
  const password = document.getElementById("regPassword").value;

  const users = JSON.parse(localStorage.getItem("mondeUsers") || "[]");
  if (users.some(u => u.username === username)) {
    showAuthAlert("That username is already taken. Please choose another.", "error");
    return;
  }

  const newUser = { fullName, username, password };
  users.push(newUser);
  localStorage.setItem("mondeUsers", JSON.stringify(users));
  localStorage.setItem("mondeCurrentUser", JSON.stringify(newUser));

  showAuthAlert("Account registered! Logging you in...", "success");
  setTimeout(() => {
    closeAuthModal();
    checkLoggedInUser();
    document.getElementById("registerForm").reset();
  }, 900);
}

function handleLogin(event) {
  event.preventDefault();
  const username = document.getElementById("loginUsername").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;

  const users = JSON.parse(localStorage.getItem("mondeUsers") || "[]");
  const matchedUser = users.find(u => u.username === username && u.password === password);

  if (!matchedUser) {
    showAuthAlert("Invalid username or password. Register if you don't have an account.", "error");
    return;
  }

  localStorage.setItem("mondeCurrentUser", JSON.stringify(matchedUser));
  showAuthAlert(`Welcome back, ${matchedUser.fullName}!`, "success");
  setTimeout(() => {
    closeAuthModal();
    checkLoggedInUser();
    document.getElementById("loginForm").reset();
  }, 800);
}

function logoutUser() {
  localStorage.removeItem("mondeCurrentUser");
  checkLoggedInUser();
}

function checkLoggedInUser() {
  const userArea = document.getElementById("userStatusArea");
  const currentUser = JSON.parse(localStorage.getItem("mondeCurrentUser"));

  if (currentUser) {
    userArea.innerHTML = `
      <span>Hi, <strong>${currentUser.fullName}</strong></span>
      <button class="btn btn-danger" onclick="logoutUser()">Logout</button>
    `;
  } else {
    userArea.innerHTML = `
      <span>Guest Shopper</span>
      <button class="btn btn-accent" onclick="openAuthModal('login')">Login / Register</button>
    `;
  }
}

// Initialize App on Page Load
window.addEventListener("DOMContentLoaded", initStore);
