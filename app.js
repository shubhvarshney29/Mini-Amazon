/* ============================================================
   Mini Amazon — Vanilla JS multi-page store with router
   ============================================================ */

/* ---------- State ---------- */
const state = {
  search: "",
  categories: new Set(),
  maxPrice: 1000,
  minRating: 0,
  sort: "default",
  cart: loadStorage("cart", []),       // [{ id, qty }]
  wishlist: loadStorage("wishlist", []) // [id, id, ...]
};

/* ---------- LocalStorage Helpers ---------- */
function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}


/* ---------- Shorthand ---------- */
const $ = (sel) => document.querySelector(sel);
const app = () => document.getElementById("app");
const overlay = () => document.getElementById("overlay");

/* Fallback image if a live URL ever fails to load */
const FALLBACK_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'>
       <rect width='100%' height='100%' fill='#e3e6e6'/>
       <text x='50%' y='50%' font-size='90' text-anchor='middle'
             dominant-baseline='central'>🛍️</text>
     </svg>`
  );
const imgError = `onerror="this.onerror=null;this.src='${FALLBACK_IMG}'"`;

/* ============================================================
   ROUTER
   ============================================================ */
const routes = {
  "/home": renderHome,
  "/shop": renderShop,
  "/category": renderCategory, // /category/Electronics
  "/product": renderProduct,   // /product/5
  "/deals": renderDeals,
  "/about": renderAbout
};

function router() {
  const hash = location.hash.slice(1) || "/home"; // e.g. "/product/5"
  const parts = hash.split("/").filter(Boolean);  // ["product","5"]
  const base = "/" + (parts[0] || "home");
  const param = parts[1] ? decodeURIComponent(parts[1]) : null;

  const view = routes[base] || renderHome;
  view(param);

  highlightNav(base, param);
  window.scrollTo(0, 0);
}

function highlightNav(base, param) {
  document.querySelectorAll("[data-nav]").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === location.hash);
  });
}

/* ============================================================
   SHARED: product card + filtering pipeline
   ============================================================ */
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return "★".repeat(full) + (half ? "½" : "") + ` <span>(${rating})</span>`;
}

function productCard(p) {
  const inWish = state.wishlist.includes(p.id);
  const discount = p.oldPrice
    ? `<span class="card-old">$${p.oldPrice.toFixed(2)}</span>`
    : "";
  return `
    <div class="card">
      <button class="wish-heart ${inWish ? "active" : ""}" data-wish="${p.id}">
        ${inWish ? "♥" : "♡"}
      </button>
      <a class="card-img" href="#/product/${p.id}">
        <img src="${p.img}" alt="${p.name}" loading="lazy" ${imgError} />
      </a>
      <div class="card-body">
        <span class="card-cat">${p.category}</span>
        <a class="card-title" href="#/product/${p.id}">${p.name}</a>
        <div class="card-rating">${renderStars(p.rating)}</div>
        <div class="card-price">$${p.price.toFixed(2)} ${discount}</div>
        <button class="add-cart" data-add="${p.id}">Add to Cart</button>
      </div>
    </div>`;
}

/* Apply current search/filter/sort state to a given list */
function applyFilters(list) {
  if (state.search.trim()) {
    const q = state.search.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }
  if (state.categories.size > 0) {
    list = list.filter((p) => state.categories.has(p.category));
  }
  list = list.filter((p) => p.price <= state.maxPrice);
  list = list.filter((p) => p.rating >= state.minRating);

  switch (state.sort) {
    case "price-asc":   list = [...list].sort((a, b) => a.price - b.price); break;
    case "price-desc":  list = [...list].sort((a, b) => b.price - a.price); break;
    case "rating-desc": list = [...list].sort((a, b) => b.rating - a.rating); break;
    case "name-asc":    list = [...list].sort((a, b) => a.name.localeCompare(b.name)); break;
  }
  return list;
}

/* ============================================================
   VIEW: HOME
   ============================================================ */
let bannerIndex = 0;
let bannerTimer = null;

function renderHome() {
  clearInterval(bannerTimer);

  const featured = [...PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 4);
  const deals = PRODUCTS.filter((p) => p.oldPrice).slice(0, 4);

  app().innerHTML = `
    <!-- Hero carousel -->
    <section class="hero" id="hero">
      ${BANNERS.map(
        (b, i) => `
        <div class="hero-slide ${i === 0 ? "active" : ""}" style="background-image:url('${b.img}')">
          <div class="hero-text">
            <h2>${b.title}</h2>
            <p>${b.subtitle}</p>
            <a class="btn-primary hero-btn" href="${b.link}">${b.cta}</a>
          </div>
        </div>`
      ).join("")}
      <button class="hero-arrow left" id="heroPrev">‹</button>
      <button class="hero-arrow right" id="heroNext">›</button>
      <div class="hero-dots">
        ${BANNERS.map((_, i) => `<span class="dot ${i === 0 ? "active" : ""}" data-dot="${i}"></span>`).join("")}
      </div>
    </section>

    <!-- Category tiles -->
    <section class="section">
      <h2 class="section-title">Shop by Category</h2>
      <div class="cat-tiles">
        ${CATEGORY_TILES.map(
          (c) => `
          <a class="cat-tile" href="#/category/${c.name}">
            <img src="${c.img}" alt="${c.name}" loading="lazy" ${imgError} />
            <span>${c.name}</span>
          </a>`
        ).join("")}
      </div>
    </section>

    <!-- Featured -->
    <section class="section">
      <div class="section-head">
        <h2 class="section-title">Top Rated</h2>
        <a class="see-all" href="#/shop">See all →</a>
      </div>
      <div class="product-grid">${featured.map(productCard).join("")}</div>
    </section>

    <!-- Deals strip -->
    <section class="section">
      <div class="section-head">
        <h2 class="section-title">🔥 Today's Deals</h2>
        <a class="see-all" href="#/deals">See all →</a>
      </div>
      <div class="product-grid">${deals.map(productCard).join("")}</div>
    </section>
  `;

  initHeroCarousel();
}

function initHeroCarousel() {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".dot");
  if (!slides.length) return;
  bannerIndex = 0;

  const show = (i) => {
    bannerIndex = (i + slides.length) % slides.length;
    slides.forEach((s, idx) => s.classList.toggle("active", idx === bannerIndex));
    dots.forEach((d, idx) => d.classList.toggle("active", idx === bannerIndex));
  };

  $("#heroNext").onclick = () => show(bannerIndex + 1);
  $("#heroPrev").onclick = () => show(bannerIndex - 1);
  dots.forEach((d) => (d.onclick = () => show(Number(d.dataset.dot))));

  bannerTimer = setInterval(() => show(bannerIndex + 1), 4500);
}

/* ============================================================
   VIEW: SHOP (full grid + sidebar filters)
   ============================================================ */
function renderShop(presetCategory) {
  app().innerHTML = `
    <div class="layout">
      <aside class="sidebar">
        <h3>Filters</h3>
        <div class="filter-group">
          <label>Category</label>
          <div id="categoryFilters"></div>
        </div>
        <div class="filter-group">
          <label>Max Price: <span id="priceLabel">$${state.maxPrice}</span></label>
          <input type="range" id="priceRange" min="0" max="1000" value="${state.maxPrice}" step="10" />
        </div>
        <div class="filter-group">
          <label>Minimum Rating</label>
          <select id="ratingFilter">
            <option value="0">All ratings</option>
            <option value="4">4★ &amp; up</option>
            <option value="3">3★ &amp; up</option>
            <option value="2">2★ &amp; up</option>
          </select>
        </div>
        <button class="btn-clear" id="clearFilters">Clear Filters</button>
      </aside>

      <section class="content">
        <div class="toolbar">
          <span id="resultCount">0 products</span>
          <div class="sort-wrap">
            <label for="sortSelect">Sort by:</label>
            <select id="sortSelect">
              <option value="default">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Rating: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>
        <div class="product-grid" id="productGrid"></div>
        <p class="empty-state" id="emptyState" hidden>No products match your filters. 🛍️</p>
      </section>
    </div>
  `;

  renderCategoryFilters();
  // restore control values
  $("#ratingFilter").value = String(state.minRating);
  $("#sortSelect").value = state.sort;
  bindShopControls();
  renderGrid();
}

function renderGrid() {
  const grid = $("#productGrid");
  if (!grid) return;
  const list = applyFilters([...PRODUCTS]);
  grid.innerHTML = list.map(productCard).join("");
  $("#resultCount").textContent =
    `${list.length} product${list.length !== 1 ? "s" : ""}`;
  $("#emptyState").hidden = list.length !== 0;
}

function renderCategoryFilters() {
  const cats = [...new Set(PRODUCTS.map((p) => p.category))].sort();
  const box = $("#categoryFilters");
  box.innerHTML = cats
    .map(
      (c) => `
      <label class="check-row">
        <input type="checkbox" value="${c}" class="cat-check"
          ${state.categories.has(c) ? "checked" : ""} /> ${c}
      </label>`
    )
    .join("");

  box.querySelectorAll(".cat-check").forEach((cb) => {
    cb.addEventListener("change", (e) => {
      e.target.checked
        ? state.categories.add(e.target.value)
        : state.categories.delete(e.target.value);
      renderGrid();
    });
  });
}

function bindShopControls() {
  $("#priceRange").addEventListener("input", (e) => {
    state.maxPrice = Number(e.target.value);
    $("#priceLabel").textContent = `$${state.maxPrice}`;
    renderGrid();
  });
  $("#ratingFilter").addEventListener("change", (e) => {
    state.minRating = Number(e.target.value);
    renderGrid();
  });
  $("#sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderGrid();
  });
  $("#clearFilters").addEventListener("click", () => {
    state.categories.clear();
    state.maxPrice = 1000;
    state.minRating = 0;
    state.sort = "default";
    renderShop();
  });
}

/* ============================================================
   VIEW: CATEGORY landing page
   ============================================================ */
function renderCategory(cat) {
  const list = PRODUCTS.filter((p) => p.category === cat);
  const tile = CATEGORY_TILES.find((t) => t.name === cat);

  app().innerHTML = `
    <section class="cat-hero" style="background-image:url('${tile ? tile.img : ""}')">
      <div class="cat-hero-text">
        <h2>${cat || "Category"}</h2>
        <p>${list.length} product${list.length !== 1 ? "s" : ""} available</p>
      </div>
    </section>
    <section class="section">
      ${
        list.length
          ? `<div class="product-grid">${list.map(productCard).join("")}</div>`
          : `<p class="empty-state">No products in this category yet. 🛍️</p>`
      }
    </section>
  `;
}

/* ============================================================
   VIEW: PRODUCT detail page
   ============================================================ */
function renderProduct(idStr) {
  const id = Number(idStr);
  const p = PRODUCTS.find((x) => x.id === id);

  if (!p) {
    app().innerHTML = `<section class="section"><p class="empty-state">Product not found. <a href="#/shop">Back to shop</a></p></section>`;
    return;
  }

  const inWish = state.wishlist.includes(p.id);
  const related = PRODUCTS.filter(
    (x) => x.category === p.category && x.id !== p.id
  ).slice(0, 4);
  const saving = p.oldPrice
    ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
    : 0;

  app().innerHTML = `
    <div class="breadcrumb">
      <a href="#/home">Home</a> ›
      <a href="#/category/${p.category}">${p.category}</a> ›
      <span>${p.name}</span>
    </div>

    <section class="detail">
      <div class="detail-img">
        <img src="${p.img}" alt="${p.name}" ${imgError} />
      </div>

      <div class="detail-info">
        <span class="card-cat">${p.category}</span>
        <h1>${p.name}</h1>
        <div class="card-rating big">${renderStars(p.rating)}</div>

        <div class="detail-price">

          $${p.price.toFixed(2)}
          ${p.oldPrice ? `<span class="card-old">$${p.oldPrice.toFixed(2)}</span>
            <span class="save-badge">Save ${saving}%</span>` : ""}
        </div>

        <p class="stock ${p.stock > 0 ? "in" : "out"}">
          ${p.stock > 0 ? `✔ In stock (${p.stock} left)` : "✘ Out of stock"}
        </p>

        <p class="detail-desc">${p.desc}</p>

        <h3 class="feat-title">Key features</h3>
        <ul class="feat-list">
          ${p.features.map((f) => `<li>${f}</li>`).join("")}
        </ul>

        <div class="detail-actions">
          <button class="btn-primary" data-add="${p.id}">🛒 Add to Cart</button>
          <button class="btn-outline" data-wish="${p.id}">
            ${inWish ? "♥ In Wishlist" : "♡ Add to Wishlist"}
          </button>
        </div>
      </div>
    </section>

    ${
      related.length
        ? `<section class="section">
             <h2 class="section-title">You may also like</h2>
             <div class="product-grid">${related.map(productCard).join("")}</div>
           </section>`
        : ""
    }
  `;
}

/* ============================================================
   VIEW: DEALS landing page
   ============================================================ */
function renderDeals() {
  const deals = PRODUCTS.filter((p) => p.oldPrice)
    .map((p) => ({
      ...p,
      saving: Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
    }))
    .sort((a, b) => b.saving - a.saving);

  app().innerHTML = `
    <section class="deals-banner">
      <h2>🔥 Today's Deals</h2>
      <p>Hand-picked discounts — while stocks last.</p>
    </section>
    <section class="section">
      <div class="product-grid">
        ${deals
          .map(
            (p) => `
          <div class="card">
            <span class="deal-flag">-${p.saving}%</span>
            <button class="wish-heart ${state.wishlist.includes(p.id) ? "active" : ""}" data-wish="${p.id}">
              ${state.wishlist.includes(p.id) ? "♥" : "♡"}
            </button>
            <a class="card-img" href="#/product/${p.id}">
              <img src="${p.img}" alt="${p.name}" loading="lazy" ${imgError} />
            </a>
            <div class="card-body">
              <span class="card-cat">${p.category}</span>
              <a class="card-title" href="#/product/${p.id}">${p.name}</a>
              <div class="card-rating">${renderStars(p.rating)}</div>
              <div class="card-price">$${p.price.toFixed(2)}
                <span class="card-old">$${p.oldPrice.toFixed(2)}</span>
              </div>
              <button class="add-cart" data-add="${p.id}">Add to Cart</button>
            </div>
          </div>`
          )
          .join("")}
      </div>
    </section>
  `;
}

/* ============================================================
   VIEW: ABOUT page
   ============================================================ */
function renderAbout() {
  app().innerHTML = `
    <section class="about-hero">
      <h2>About miniAmazon</h2>
      <p>A demo storefront built with nothing but HTML, CSS & vanilla JavaScript.</p>
    </section>
    <section class="section about-body">
      <h3>Our story</h3>
      <p>miniAmazon is a learning project that recreates the core experience of a modern
      online marketplace — product browsing, search, filtering, a cart, a wishlist and
      persistent state — without using any frameworks or libraries. Everything you see
      is powered by arrays, objects, DOM manipulation and the browser's localStorage.</p>

      <h3>What it demonstrates</h3>
      <div class="about-grid">
        <div class="about-card"><h4>🧱 No frameworks</h4><p>Pure JS state management and a tiny hash router.</p></div>
        <div class="about-card"><h4>🛒 Real interactions</h4><p>Cart, wishlist, quantity controls and checkout flow.</p></div>
        <div class="about-card"><h4>🔎 Smart browsing</h4><p>Search, category filters, price/rating filters and sorting.</p></div>
        <div class="about-card"><h4>💾 Persistence</h4><p>Your cart and wishlist survive page reloads via localStorage.</p></div>
      </div>

      <h3>Disclaimer</h3>
      <p class="muted">This is a portfolio/demo project. No real orders are placed and no
      payment information is collected. Product images are illustrative.</p>
    </section>
  `;
}

/* ============================================================
   CART LOGIC
   ============================================================ */
function addToCart(id) {
  const item = state.cart.find((c) => c.id === id);
  if (item) item.qty += 1;
  else state.cart.push({ id, qty: 1 });
  persistCart();
  toast("Added to cart 🛒");
}
function changeQty(id, delta) {
  const item = state.cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter((c) => c.id !== id);
  persistCart();
}
function removeFromCart(id) {
  state.cart = state.cart.filter((c) => c.id !== id);
  persistCart();
}
function persistCart() {
  saveStorage("cart", state.cart);
  renderCart();
  updateBadges();
}
function renderCart() {
  const box = $("#cartItems");
  if (!box) return;
  if (state.cart.length === 0) {
    box.innerHTML = `<p class="drawer-empty">Your cart is empty.</p>`;
    $("#cartTotal").textContent = "$0.00";
    return;
  }
  let total = 0;
  box.innerHTML = state.cart
    .map((c) => {
      const p = PRODUCTS.find((x) => x.id === c.id);
      const sub = p.price * c.qty;
      total += sub;
      return `
        <div class="line-item">
          <div class="line-img"><img src="${p.img}" alt="${p.name}" ${imgError} /></div>
          <div class="line-info">
            <h4>${p.name}</h4>
            <div class="price">$${sub.toFixed(2)}</div>
            <div class="qty-row">
              <button data-qty="${p.id}" data-delta="-1">−</button>
              <span>${c.qty}</span>
              <button data-qty="${p.id}" data-delta="1">+</button>
            </div>
            <button class="remove-link" data-remove="${p.id}">Remove</button>
          </div>
        </div>`;
    })
    .join("");
  $("#cartTotal").textContent = `$${total.toFixed(2)}`;
}

/* ============================================================
   WISHLIST LOGIC
   ============================================================ */
function toggleWishlist(id) {
  if (state.wishlist.includes(id)) {
    state.wishlist = state.wishlist.filter((x) => x !== id);
    toast("Removed from wishlist");
  } else {
    state.wishlist.push(id);
    toast("Added to wishlist ♥");
  }
  saveStorage("wishlist", state.wishlist);
  renderWishlist();
  updateBadges();
  router(); // re-render current view so hearts update
}
function renderWishlist() {
  const box = $("#wishlistItems");
  if (!box) return;
  if (state.wishlist.length === 0) {
    box.innerHTML = `<p class="drawer-empty">No items saved yet.</p>`;
    return;
  }
  box.innerHTML = state.wishlist
    .map((id) => {
      const p = PRODUCTS.find((x) => x.id === id);
      return `
        <div class="line-item">
          <div class="line-img"><img src="${p.img}" alt="${p.name}" ${imgError} /></div>
          <div class="line-info">
            <h4>${p.name}</h4>
            <div class="price">$${p.price.toFixed(2)}</div>
            <button class="add-cart small" data-add="${p.id}">Add to Cart</button>
            <button class="remove-link" data-wishremove="${p.id}">Remove</button>
          </div>
        </div>`;
    })
    .join("");
}

/* ============================================================
   BADGES + TOAST + DRAWERS
   ============================================================ */
function updateBadges() {
  const cartQty = state.cart.reduce((s, c) => s + c.qty, 0);
  $("#cartCount").textContent = cartQty;
  $("#wishlistCount").textContent = state.wishlist.length;
}
let toastTimer;
function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
}
function openDrawer(sel) {
  $(sel).classList.add("open");
  overlay().classList.add("show");
}
function closeDrawers() {
  document.querySelectorAll(".drawer").forEach((d) => d.classList.remove("open"));
  overlay().classList.remove("show");
}

/* ============================================================
   GLOBAL EVENTS (delegation)
   ============================================================ */
function bindGlobalEvents() {
  // Search — works from any page; redirects to shop
  $("#searchInput").addEventListener("input", (e) => {
    state.search = e.target.value;
    if (location.hash !== "#/shop") {
      location.hash = "/shop";   // will trigger router -> renderShop
    } else {
      renderGrid();
    }
  });
  $("#searchBtn").addEventListener("click", () => {
    if (location.hash !== "#/shop") location.hash = "/shop";
  });

  // Delegated clicks for add/wish/qty/remove across every view & drawer
  document.body.addEventListener("click", (e) => {
    const t = e.target.closest("[data-add],[data-wish],[data-qty],[data-remove],[data-wishremove]");
    if (!t) return;
    if (t.dataset.add)        addToCart(Number(t.dataset.add));
    if (t.dataset.wish)       toggleWishlist(Number(t.dataset.wish));
    if (t.dataset.qty)        changeQty(Number(t.dataset.qty), Number(t.dataset.delta));
    if (t.dataset.remove)     removeFromCart(Number(t.dataset.remove));
    if (t.dataset.wishremove) toggleWishlist(Number(t.dataset.wishremove));
  });

  // Drawer toggles
  $("#cartToggle").addEventListener("click", () => { renderCart(); openDrawer("#cartDrawer"); });
  $("#wishlistToggle").addEventListener("click", () => { renderWishlist(); openDrawer("#wishlistDrawer"); });
  overlay().addEventListener("click", closeDrawers);
  document.querySelectorAll("[data-close]").forEach((b) =>
    b.addEventListener("click", closeDrawers)
  );

  // Checkout
  $("#checkoutBtn").addEventListener("click", () => {
    if (state.cart.length === 0) return toast("Your cart is empty!");
    const total = $("#cartTotal").textContent;
    toast(`Order placed! Total: ${total} ✅`);
    state.cart = [];
    persistCart();
    closeDrawers();
  });

  // ESC closes drawers
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawers();
  });

  // Router
  window.addEventListener("hashchange", router);
}

/* ============================================================
   INIT
   ============================================================ */
function init() {
  bindGlobalEvents();
  updateBadges();
  router(); // render the initial view based on the URL hash
}
document.addEventListener("DOMContentLoaded", init);