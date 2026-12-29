let cart = [];
let activeMain = "ALL";
let activeCategory = "ALL";
let searchQuery = "";

const CURRENCY = STORE_CONFIG.currency || "₹";
const categoryGrid = document.getElementById("categoryGrid");
const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const subtabPanel = document.getElementById("subtabPanel");

function applyStoreConfig() {
  document.title = `${STORE_CONFIG.brandName} — ${STORE_CONFIG.headlineLine1}`;
  document.querySelectorAll(".logo").forEach(el => {
    if (STORE_CONFIG.logoImage) {
      el.innerHTML = `<img src="${STORE_CONFIG.logoImage}" alt="${STORE_CONFIG.brandName}" style="height:40px;width:auto;" />`;
    } else {
      el.textContent = STORE_CONFIG.brandName;
    }
  });
  const eyebrow = document.querySelector(".hero-eyebrow");
  const title = document.querySelector(".hero-title");
  const subtitle = document.querySelector(".hero-subtitle");
  const hero = document.querySelector(".hero");
  if (eyebrow) eyebrow.textContent = STORE_CONFIG.eyebrow;
  if (title) title.innerHTML = `${STORE_CONFIG.headlineLine1}<br />${STORE_CONFIG.headlineLine2} <span class="accent">${STORE_CONFIG.headlineHighlight}</span>`;
  if (subtitle) subtitle.textContent = STORE_CONFIG.subtitle;
  if (hero && STORE_CONFIG.heroImage) hero.style.backgroundImage = `url('${STORE_CONFIG.heroImage}')`;
  const left = document.querySelector(".announcement-left span");
  const center = document.querySelector(".announcement-center span");
  if (left) left.textContent = STORE_CONFIG.announcementLeft;
  if (center) center.textContent = STORE_CONFIG.announcementCenter;
  const copy = document.querySelector(".footer-bottom-inner p");
  if (copy) copy.textContent = `© 2026 ${STORE_CONFIG.brandName}. All rights reserved.`;
}

function renderNavigationAndFilters() {
  const nav = document.getElementById("mainNav");
  if (nav) {
    nav.innerHTML = `
      <a href="#" class="nav-link active" onclick="filterByMain('ALL')">HOME</a>
      ${MAIN_CATEGORIES.filter(c => c !== "ALL").map(m => {
        const label = m.toLowerCase() === "home" ? "COMMON MATERIALS" : m.toUpperCase();
        return `<a href="#new-arrivals" class="nav-link" onclick="filterByMain('${m}')">${label}</a>`;
      }).join("")}
      <a href="#new-arrivals" class="nav-link" onclick="filterByMain('ALL')">NEWLY ARRIVED</a>
      <a href="#footer" class="nav-link">ABOUT US</a>
    `;
  }
  const controls = document.querySelector(".section-controls");
  if (controls) {
    controls.innerHTML = MAIN_CATEGORIES.map(m => {
      const label = m.toLowerCase() === "home" ? "COMMON MATERIALS" : m.toUpperCase();
      return `<button class="filter-chip ${activeMain === m ? "active" : ""}" onclick="filterByMain('${m}')">${label}</button>`;
    }).join("");
  }
}

function productCardHTML(p) {
  return `
    <div class="product-card">
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <button class="wishlist-btn" onclick="toggleWishlist(this)" title="Wishlist">♡</button>
        <button class="quick-add-btn" onclick="addToCart(${p.id})">+ Quick Add</button>
      </div>
      <div class="product-name">${p.name}</div>
      <div class="product-price">${CURRENCY}${Number(p.price).toFixed(2)}</div>
      <div class="swatches">
        ${(p.colors || []).map(c => `<span class="swatch" style="background:${c};"></span>`).join("")}
      </div>
    </div>
  `;
}

function renderCategories() {
  categoryGrid.innerHTML = CATEGORIES.map(cat => `
    <div class="category-card ${activeCategory === cat.name ? "active-cat" : ""}" onclick="openCategorySubTab('${cat.name}')">
      <img src="${cat.image}" alt="${cat.name}" loading="lazy" />
      <div class="category-info">
        <h3>${cat.name.toUpperCase()}</h3>
        <span>SHOP NOW</span>
      </div>
    </div>
  `).join("");
}

function openCategorySubTab(category) {
  if (activeCategory === category && subtabPanel.classList.contains("open")) {
    closeCategorySubTab();
    return;
  }
  activeCategory = category;
  renderCategories();
  const related = PRODUCTS.filter(p => (p.category || "").toLowerCase() === category.toLowerCase());
  subtabPanel.innerHTML = `
    <div class="subtab-header">
      <div class="subtab-title-wrap">
        <h3>${category}</h3>
        <span class="subtab-count">(${related.length} ${related.length === 1 ? "item" : "items"})</span>
      </div>
      <button class="subtab-close-btn" onclick="closeCategorySubTab()">✕ CLOSE</button>
    </div>
    <div class="product-grid">
      ${related.length ? related.map(productCardHTML).join("") : `<p style="grid-column:1/-1;color:#666;">No items added to ${category} yet.</p>`}
    </div>
  `;
  subtabPanel.classList.add("open");
  subtabPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function closeCategorySubTab() {
  activeCategory = "ALL";
  subtabPanel.classList.remove("open");
  renderCategories();
}

function renderProducts() {
  const filtered = PRODUCTS.filter(p => {
    const matchMain = activeMain === "ALL" || (p.mainCategory || "").toLowerCase() === activeMain.toLowerCase();
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        (p.category || "").toLowerCase().includes(searchQuery.toLowerCase());
    return matchMain && matchSearch;
  });
  if (filtered.length === 0) {
    productGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#666;padding:30px 0;">No products found.</p>`;
    return;
  }
  productGrid.innerHTML = filtered.map(productCardHTML).join("");
}

function filterByMain(main) {
  activeMain = main;
  closeCategorySubTab();
  renderNavigationAndFilters();
  renderProducts();
}

function toggleWishlist(btn) {
  const liked = btn.textContent === "♥";
  btn.textContent = liked ? "♡" : "♥";
  btn.style.color = liked ? "#111" : "#e11d48";
}

function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ ...product, qty: 1 });
  updateCartUI();
  openCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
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
        <p>${CURRENCY}${Number(item.price).toFixed(2)}</p>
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

function openCart() { cartDrawer.classList.add("open"); cartBackdrop.classList.add("open"); }
function closeCart() { cartDrawer.classList.remove("open"); cartBackdrop.classList.remove("open"); }

document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);
document.getElementById("searchToggle").addEventListener("click", () => document.getElementById("searchBar").classList.toggle("open"));
document.getElementById("searchInput").addEventListener("input", (e) => { searchQuery = e.target.value; renderProducts(); });
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("mainNav").classList.toggle("open"));
document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert(`Thanks for subscribing to ${STORE_CONFIG.brandName}!`);
  e.target.reset();
});

// =========================================================
// CUSTOMER LOGIN / SIGN UP / GOOGLE / PHONE (localStorage)
// =========================================================
const authModal = document.getElementById("authModal");
const authBackdrop = document.getElementById("authBackdrop");
const authMainView = document.getElementById("authMainView");
const authGoogleView = document.getElementById("authGoogleView");
const authPhoneView = document.getElementById("authPhoneView");
const authProfileView = document.getElementById("authProfileView");
const authMessage = document.getElementById("authMessage");
let isSignUpMode = false;

function getSavedUsers() { return JSON.parse(localStorage.getItem("sh_users") || "[]"); }
function saveUsers(users) { localStorage.setItem("sh_users", JSON.stringify(users)); }
function getCurrentUser() { return JSON.parse(localStorage.getItem("sh_current_user") || "null"); }
function setCurrentUser(user) {
  if (user) localStorage.setItem("sh_current_user", JSON.stringify(user));
  else localStorage.removeItem("sh_current_user");
}
function showAuthMsg(text, isError = false) {
  authMessage.textContent = text;
  authMessage.className = isError ? "auth-message error" : "auth-message";
}
function showAuthView(view) {
  authMainView.style.display = view === "main" ? "block" : "none";
  authGoogleView.style.display = view === "google" ? "block" : "none";
  authPhoneView.style.display = view === "phone" ? "block" : "none";
  authProfileView.style.display = view === "profile" ? "block" : "none";
  showAuthMsg("");
}
function openAuthModal() {
  const user = getCurrentUser();
  if (user) {
    document.getElementById("profileName").textContent = user.name || "Customer";
    document.getElementById("profileAccount").textContent = user.identifier;
    document.getElementById("loggedInMethod").textContent = `Signed in via ${user.method}`;
    showAuthView("profile");
  } else {
    showAuthView("main");
  }
  authModal.classList.add("open");
  authBackdrop.classList.add("open");
}
function closeAuthModal() {
  authModal.classList.remove("open");
  authBackdrop.classList.remove("open");
}

document.getElementById("accountToggle").addEventListener("click", openAuthModal);
document.getElementById("closeAuth").addEventListener("click", closeAuthModal);
authBackdrop.addEventListener("click", closeAuthModal);

document.getElementById("togglePassword").addEventListener("click", () => {
  const pw = document.getElementById("authPassword");
  pw.type = pw.type === "password" ? "text" : "password";
});

document.getElementById("authSwitchLink").addEventListener("click", (e) => {
  e.preventDefault();
  isSignUpMode = !isSignUpMode;
  document.getElementById("authTitle").textContent = isSignUpMode ? "Create Account" : "Welcome";
  document.getElementById("authSubtitle").textContent = isSignUpMode
    ? "Sign up to start shopping with Srinivasa Handlooms"
    : "Login to your Srinivasa Handlooms";
  document.getElementById("nameFieldGroup").style.display = isSignUpMode ? "flex" : "none";
  document.getElementById("forgotRow").style.display = isSignUpMode ? "none" : "block";
  document.getElementById("authSubmitBtn").textContent = isSignUpMode ? "→ Sign Up Now" : "→ Login Now";
  document.getElementById("authSwitchPrompt").textContent = isSignUpMode ? "Already have an account?" : "Don't have an account?";
  document.getElementById("authSwitchLink").textContent = isSignUpMode ? "Login" : "Sign Up";
  showAuthMsg("");
});

document.getElementById("forgotPwLink").addEventListener("click", (e) => {
  e.preventDefault();
  showAuthMsg("Please sign up again or login using Phone / Google.", false);
});

document.getElementById("authForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("authName").value.trim();
  const identifier = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value;
  const users = getSavedUsers();
  if (isSignUpMode) {
    if (users.some(u => u.identifier.toLowerCase() === identifier.toLowerCase())) {
      showAuthMsg("An account with this email/username already exists.", true);
      return;
    }
    const newUser = { name: name || identifier, identifier, password, method: "Email" };
    users.push(newUser);
    saveUsers(users);
    setCurrentUser(newUser);
    showAuthMsg("Account created & saved!");
    setTimeout(closeAuthModal, 600);
  } else {
    const found = users.find(u => u.identifier.toLowerCase() === identifier.toLowerCase() && u.password === password);
    if (!found) {
      showAuthMsg("Account not found or wrong password. Try Sign Up.", true);
      return;
    }
    setCurrentUser(found);
    showAuthMsg("Login successful!");
    setTimeout(closeAuthModal, 500);
  }
});

document.getElementById("openGoogleLogin").addEventListener("click", () => showAuthView("google"));
document.getElementById("openPhoneLogin").addEventListener("click", () => showAuthView("phone"));
document.querySelectorAll(".backToMainAuth").forEach(link => {
  link.addEventListener("click", (e) => { e.preventDefault(); showAuthView("main"); });
});

document.getElementById("googleLoginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("googleEmail").value.trim();
  const password = document.getElementById("googlePassword").value;
  const users = getSavedUsers();
  const userObj = { name: email.split("@")[0], identifier: email, password, method: "Google" };
  if (!users.some(u => u.identifier.toLowerCase() === email.toLowerCase())) {
    users.push(userObj);
    saveUsers(users);
  }
  setCurrentUser(userObj);
  showAuthMsg("Signed in with Google & saved!");
  setTimeout(closeAuthModal, 500);
});

document.getElementById("phoneLoginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const phone = document.getElementById("phoneNumber").value.trim();
  const name = document.getElementById("phoneName").value.trim() || "Customer";
  const users = getSavedUsers();
  const userObj = { name, identifier: `+91 ${phone}`, password: "", method: "Phone" };
  if (!users.some(u => u.identifier === userObj.identifier)) {
    users.push(userObj);
    saveUsers(users);
  }
  setCurrentUser(userObj);
  showAuthMsg("Signed in with Phone & saved!");
  setTimeout(closeAuthModal, 500);
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  setCurrentUser(null);
  showAuthView("main");
  showAuthMsg("Logged out successfully.");
});

applyStoreConfig();
renderNavigationAndFilters();
renderCategories();
renderProducts();


// =========================================================
// CHECKOUT & PRICE DETAILS WITH OPTIONAL COUPON
// =========================================================
const FREE_SHIPPING_MIN = 2999;
const SHIPPING_FEE = 99;

const AVAILABLE_COUPONS = {
  WELCOME10: { type: "percent", value: 10, minOrder: 0, label: "10% OFF" },
  SAVE200: { type: "flat", value: 200, minOrder: 1500, label: "₹200 OFF" }
};

let appliedCoupon = null;

const checkoutModal = document.getElementById("checkoutModal");
const checkoutBackdrop = document.getElementById("checkoutBackdrop");

function openCheckout() {
  if (cart.length === 0) {
    alert("Your bag is empty. Please add items before checkout.");
    return;
  }
  closeCart();

  const user = typeof getCurrentUser === "function" ? getCurrentUser() : null;
  if (user) {
    if (user.name && !document.getElementById("custName").value) {
      document.getElementById("custName").value = user.name;
    }
    if (user.method === "Phone" && user.identifier) {
      const digits = user.identifier.replace(/\D/g, "").slice(-10);
      document.getElementById("custPhone").value = digits;
    }
  }

  renderCheckoutSummary();
  checkoutModal.classList.add("open");
  checkoutBackdrop.classList.add("open");
}

function closeCheckout() {
  checkoutModal.classList.remove("open");
  checkoutBackdrop.classList.remove("open");
}

function renderCheckoutSummary() {
  const listEl = document.getElementById("checkoutItemsList");
  listEl.innerHTML = cart.map(item => `
    <div class="co-item">
      <span class="co-item-name">${item.name} × ${item.qty}</span>
      <span>${CURRENCY}${(item.price * item.qty).toFixed(2)}</span>
    </div>
  `).join("");

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  let discount = 0;
  const discountRow = document.getElementById("coDiscountRow");
  if (appliedCoupon && AVAILABLE_COUPONS[appliedCoupon]) {
    const c = AVAILABLE_COUPONS[appliedCoupon];
    if (subtotal >= c.minOrder) {
      discount = c.type === "percent" ? (subtotal * c.value) / 100 : c.value;
      discountRow.style.display = "flex";
      document.getElementById("coCouponName").textContent = appliedCoupon;
      document.getElementById("coDiscount").textContent = `-${CURRENCY}${discount.toFixed(2)}`;
    } else {
      appliedCoupon = null;
      discountRow.style.display = "none";
    }
  } else {
    discountRow.style.display = "none";
  }

  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = afterDiscount >= FREE_SHIPPING_MIN || afterDiscount === 0 ? 0 : SHIPPING_FEE;
  const grandTotal = afterDiscount + shipping;

  document.getElementById("coSubtotal").textContent = `${CURRENCY}${subtotal.toFixed(2)}`;
  document.getElementById("coShipping").textContent = shipping === 0 ? "FREE" : `${CURRENCY}${shipping.toFixed(2)}`;
  document.getElementById("coShippingNote").textContent =
    shipping === 0 ? "(Free shipping applied)" : `(Free over ${CURRENCY}${FREE_SHIPPING_MIN})`;
  document.getElementById("coTotal").textContent = `${CURRENCY}${grandTotal.toFixed(2)}`;
  document.getElementById("placeOrderBtn").textContent = `PLACE ORDER (${CURRENCY}${grandTotal.toFixed(2)})`;
}

document.getElementById("openCheckoutBtn").addEventListener("click", openCheckout);
document.getElementById("closeCheckout").addEventListener("click", closeCheckout);
checkoutBackdrop.addEventListener("click", closeCheckout);

document.getElementById("applyCouponBtn").addEventListener("click", () => {
  const code = document.getElementById("couponInput").value.trim().toUpperCase();
  const msgEl = document.getElementById("couponMsg");
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  if (!code) {
    msgEl.textContent = "No coupon entered — continuing without coupon.";
    msgEl.className = "coupon-msg";
    return;
  }

  const coupon = AVAILABLE_COUPONS[code];
  if (!coupon) {
    msgEl.textContent = "Invalid coupon code. Try WELCOME10 or SAVE200.";
    msgEl.className = "coupon-msg error";
    return;
  }

  if (subtotal < coupon.minOrder) {
    msgEl.textContent = `Minimum order of ${CURRENCY}${coupon.minOrder} required for ${code}.`;
    msgEl.className = "coupon-msg error";
    return;
  }

  appliedCoupon = code;
  document.getElementById("removeCouponBtn").style.display = "inline-block";
  msgEl.textContent = `Coupon ${code} (${coupon.label}) applied!`;
  msgEl.className = "coupon-msg";
  renderCheckoutSummary();
});

document.getElementById("removeCouponBtn").addEventListener("click", () => {
  appliedCoupon = null;
  document.getElementById("couponInput").value = "";
  document.getElementById("removeCouponBtn").style.display = "none";
  document.getElementById("couponMsg").textContent = "Coupon removed.";
  document.getElementById("couponMsg").className = "coupon-msg";
  renderCheckoutSummary();
});

document.getElementById("checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  const payMethod = document.querySelector('input[name="payMethod"]:checked').value;
  const totalText = document.getElementById("coTotal").textContent;
  const orderId = "SH" + Math.floor(100000 + Math.random() * 900000);

  const savedOrders = JSON.parse(localStorage.getItem("sh_orders") || "[]");
  savedOrders.unshift({
    id: orderId,
    date: new Date().toLocaleString("en-IN"),
    name,
    phone,
    address,
    payMethod,
    coupon: appliedCoupon || "None",
    total: totalText,
    status: "Order Placed",
    stepIndex: 0,
    items: cart.map(i => ({ name: i.name, qty: i.qty, price: i.price }))
  });
  localStorage.setItem("sh_orders", JSON.stringify(savedOrders));

  alert(`Order Placed Successfully!\n\nOrder ID: ${orderId}\nName: ${name}\nPayment: ${payMethod}\nTotal Paid: ${totalText}\n\nYou can track this order anytime using Order ID: ${orderId}`);

  cart = [];
  appliedCoupon = null;
  document.getElementById("couponInput").value = "";
  document.getElementById("removeCouponBtn").style.display = "none";
  document.getElementById("couponMsg").textContent = "";
  e.target.reset();
  updateCartUI();
  closeCheckout();
});


// =========================================================
// TRACK ORDER MODAL (reads saved orders from localStorage)
// =========================================================
const trackModal = document.getElementById("trackModal");
const trackBackdrop = document.getElementById("trackBackdrop");
const trackResult = document.getElementById("trackResult");
const trackRecentOrders = document.getElementById("trackRecentOrders");

function getSavedOrders() {
  return JSON.parse(localStorage.getItem("sh_orders") || "[]");
}

function renderRecentOrders() {
  const orders = getSavedOrders();
  if (orders.length === 0) {
    trackRecentOrders.innerHTML = `<p style="font-size:12px;color:#666;">No orders placed on this browser yet. Place an order at Checkout to get a Track ID.</p>`;
    return;
  }
  trackRecentOrders.innerHTML = `
    <h4>Your Recent Orders</h4>
    ${orders.slice(0, 6).map(o => `<button type="button" class="recent-order-chip" onclick="showTrackedOrder('${o.id}')">${o.id}</button>`).join("")}
  `;
}

function showTrackedOrder(orderId) {
  const id = orderId.trim().toUpperCase();
  document.getElementById("trackOrderInput").value = id;
  const order = getSavedOrders().find(o => o.id.toUpperCase() === id);
  if (!order) {
    trackResult.innerHTML = `<div class="track-error">Order ID <strong>${id}</strong> not found. Please check and try again.</div>`;
    return;
  }

  const steps = ["Order Placed", "Packed", "Shipped", "Delivered"];
  const currentStep = typeof order.stepIndex === "number" ? order.stepIndex : 0;

  trackResult.innerHTML = `
    <div class="track-card">
      <div class="track-card-top">
        <div>
          <strong>Order ID: ${order.id}</strong><br />
          <small style="color:#666;">Placed on ${order.date}</small>
        </div>
        <span class="track-status-badge">${order.status}</span>
      </div>

      <div class="track-steps">
        ${steps.map((s, idx) => `<div class="track-step ${idx <= currentStep ? "done" : ""}">${s}</div>`).join("")}
      </div>

      <div class="track-meta">
        <div><strong>Customer:</strong> ${order.name} (${order.phone})</div>
        <div><strong>Address:</strong> ${order.address}</div>
        <div><strong>Payment:</strong> ${order.payMethod} &nbsp;|&nbsp; <strong>Coupon:</strong> ${order.coupon}</div>
        <div><strong>Total Amount:</strong> ${order.total}</div>
      </div>

      <div class="track-items">
        ${order.items.map(item => `<div><span>${item.name} × ${item.qty}</span><span>${CURRENCY}${(item.price * item.qty).toFixed(2)}</span></div>`).join("")}
      </div>
    </div>
  `;
}

function openTrackModal(e) {
  if (e) e.preventDefault();
  trackResult.innerHTML = "";
  renderRecentOrders();
  trackModal.classList.add("open");
  trackBackdrop.classList.add("open");
}

function closeTrackModal() {
  trackModal.classList.remove("open");
  trackBackdrop.classList.remove("open");
}

const trackTopBtn = document.getElementById("trackOrderTopBtn");
const trackFooterBtn = document.getElementById("trackOrderFooterBtn");
if (trackTopBtn) trackTopBtn.addEventListener("click", openTrackModal);
if (trackFooterBtn) trackFooterBtn.addEventListener("click", openTrackModal);
document.getElementById("closeTrack").addEventListener("click", closeTrackModal);
trackBackdrop.addEventListener("click", closeTrackModal);

document.getElementById("trackOrderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  showTrackedOrder(document.getElementById("trackOrderInput").value);
});
