// App logic — automatically reads from products.js
let cart = [];
let activeCategory = "ALL";
let searchQuery = "";

const categoryGrid = document.getElementById("categoryGrid");
const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");

// Render Categories
function renderCategories() {
  categoryGrid.innerHTML = CATEGORIES.map(cat => `
    <div class="category-card" onclick="filterByCategory('${cat.name}')">
      <img src="${cat.image}" alt="${cat.name}" loading="lazy" />
      <div class="category-info">
        <h3>${cat.name.toUpperCase()}</h3>
        <span>SHOP NOW</span>
      </div>
    </div>
  `).join("");
}

// Render Products
function renderProducts() {
  const filtered = PRODUCTS.filter(p => {
    const matchCat = activeCategory === "ALL" || p.category.toLowerCase() === activeCategory.toLowerCase();
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#666;">No products found.</p>`;
    return;
  }

  productGrid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <button class="wishlist-btn" onclick="toggleWishlist(this)" title="Wishlist">♡</button>
        <button class="quick-add-btn" onclick="addToCart(${p.id})">+ Quick Add</button>
      </div>
      <div class="product-name">${p.name}</div>
      <div class="product-price">${CURRENCY}${p.price.toFixed(2)}</div>
      <div class="swatches">
        ${(p.colors || []).map(c => `<span class="swatch" style="background:${c};"></span>`).join("")}
      </div>
    </div>
  `).join("");
}

function filterByCategory(category) {
  activeCategory = category;
  document.querySelectorAll(".filter-chip").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.category.toLowerCase() === category.toLowerCase());
  });
  renderProducts();
  document.getElementById("new-arrivals").scrollIntoView({ behavior: "smooth" });
}

function toggleWishlist(btn) {
  const liked = btn.textContent === "♥";
  btn.textContent = liked ? "♡" : "♥";
  btn.style.color = liked ? "#111" : "#e11d48";
}

// Cart Functions
function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  openCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  cartCount.textContent = totalQty;
  cartSubtotalEl.textContent = `${CURRENCY}${subtotal.toFixed(2)}`;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-cart">Your bag is currently empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>${CURRENCY}${item.price.toFixed(2)}</p>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      </div>
    </div>
  `).join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
}

// Event Listeners
document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

document.getElementById("searchToggle").addEventListener("click", () => {
  document.getElementById("searchBar").classList.toggle("open");
});

document.getElementById("searchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});

document.querySelectorAll(".filter-chip").forEach(btn => {
  btn.addEventListener("click", () => filterByCategory(btn.dataset.category));
});

document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thanks for subscribing to URBANX drops!");
  e.target.reset();
});

// Initialize
renderCategories();
renderProducts();
