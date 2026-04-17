/* ===================================================
   Chandni Shringar – script.js
   Handles: nav, scroll animations, product catalog,
            cart, order form, WhatsApp order generation
   =================================================== */

// ── Product catalog ──────────────────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1,
    name: 'Red Bridal Bangle Set',
    price: 1499,
    originalPrice: 1999,
    image: 'assets/bridal-kit-box.jpg',
    category: 'bridal',
    badge: 'Best Seller',
    badgeClass: '',
    fewLeft: true,
  },
  {
    id: 2,
    name: 'Blue Designer Bangles',
    price: 699,
    originalPrice: 899,
    image: 'assets/bangles2.jpg',
    category: 'fancy',
    badge: 'Trending',
    badgeClass: 'gold-badge',
    fewLeft: false,
  },
  {
    id: 3,
    name: 'Custom Name Bangles',
    price: 899,
    originalPrice: 1199,
    image: 'assets/custom-name-locket.jpg',
    category: 'custom',
    badge: 'Personalised',
    badgeClass: '',
    fewLeft: true,
  },
  {
    id: 4,
    name: 'Golden Fancy Set',
    price: 1199,
    originalPrice: 1599,
    image: 'assets/bangles1.png',
    category: 'fancy',
    badge: 'Premium',
    badgeClass: 'gold-badge',
    fewLeft: false,
  },
  {
    id: 5,
    name: 'Daily Wear Glass Bangles',
    price: 299,
    originalPrice: 399,
    image: 'assets/hair-jewels.jpg',
    category: 'daily',
    badge: 'New Arrival',
    badgeClass: '',
    fewLeft: false,
  },
  {
    id: 6,
    name: 'Bridal Jewellery Kit',
    price: 2499,
    originalPrice: 3299,
    image: 'assets/bridal-kit-box.jpg',
    category: 'bridal',
    badge: 'Bridal Special',
    badgeClass: '',
    fewLeft: true,
  },
  {
    id: 7,
    name: 'Fancy Potli Bag Combo',
    price: 499,
    originalPrice: 699,
    image: 'assets/potli.jpg',
    category: 'fancy',
    badge: null,
    badgeClass: '',
    fewLeft: false,
  },
  {
    id: 8,
    name: 'Party Clutch + Bangles',
    price: 799,
    originalPrice: 999,
    image: 'assets/party-bag.jpg',
    category: 'fancy',
    badge: null,
    badgeClass: '',
    fewLeft: false,
  },
  {
    id: 9,
    name: 'Kids Sling Purse Set',
    price: 349,
    originalPrice: 449,
    image: 'assets/kids-sling-purse.jpg',
    category: 'daily',
    badge: 'Kids Special',
    badgeClass: 'gold-badge',
    fewLeft: false,
  },
  {
    id: 10,
    name: 'Premium Purse Combo',
    price: 649,
    originalPrice: 899,
    image: 'assets/purse.jpg',
    category: 'fancy',
    badge: null,
    badgeClass: '',
    fewLeft: true,
  },
];

// ── Cart state ────────────────────────────────────────────────────────────────
let cart = {}; // { productId: { product, qty } }

// ── Utility ───────────────────────────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2400);
}

// ── Hamburger / nav ───────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('main-nav');
  if (hamburger && nav) {
    hamburger.addEventListener('click', () => nav.classList.toggle('open'));
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !nav.contains(e.target)) {
        nav.classList.remove('open');
      }
    });
  }

  // Scroll animations
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
    { threshold: 0.15 }
  );
  document.querySelectorAll('.fade-up').forEach((el) => observer.observe(el));

  // ── Shop page init ──
  if (document.getElementById('product-grid')) {
    renderProducts(PRODUCTS);
    setupSearch();
  }
});

// ── Render products ───────────────────────────────────────────────────────────
function renderProducts(list) {
  const grid = document.getElementById('product-grid');
  const noResults = document.getElementById('no-results');
  if (!grid) return;

  if (list.length === 0) {
    grid.innerHTML = '';
    noResults.style.display = 'block';
    return;
  }
  noResults.style.display = 'none';

  grid.innerHTML = list.map((p) => {
    const inCart = cart[p.id];
    const qty = inCart ? inCart.qty : 1;
    return `
    <div class="product-card fade-up" data-id="${p.id}">
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        ${p.badge ? `<span class="product-badge ${p.badgeClass}">${p.badge}</span>` : ''}
        ${p.fewLeft ? '<span class="product-badge" style="top:auto;bottom:10px;background:var(--gold);">⚠ Only Few Left</span>' : ''}
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <div class="price">
          ₹${p.price.toLocaleString('en-IN')}
          <span class="original">₹${p.originalPrice.toLocaleString('en-IN')}</span>
        </div>
        <div class="qty-row">
          <button class="qty-btn" onclick="changeQty(${p.id}, -1)">−</button>
          <span class="qty-num" id="qty-${p.id}">${qty}</span>
          <button class="qty-btn" onclick="changeQty(${p.id}, 1)">+</button>
        </div>
        <button class="add-cart-btn" onclick="addToCart(${p.id})">
          🛒 Add to Cart
        </button>
      </div>
    </div>`;
  }).join('');

  // Re-observe for scroll animations
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
    { threshold: 0.1 }
  );
  grid.querySelectorAll('.fade-up').forEach((el) => observer.observe(el));
}

// ── Qty selector ──────────────────────────────────────────────────────────────
function changeQty(id, delta) {
  const el = document.getElementById(`qty-${id}`);
  if (!el) return;
  let val = parseInt(el.textContent) + delta;
  if (val < 1) val = 1;
  if (val > 99) val = 99;
  el.textContent = val;
}

// ── Add to cart ───────────────────────────────────────────────────────────────
function addToCart(id) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;
  const qtyEl = document.getElementById(`qty-${id}`);
  const qty = qtyEl ? parseInt(qtyEl.textContent) : 1;

  if (cart[id]) {
    cart[id].qty += qty;
  } else {
    cart[id] = { product, qty };
  }
  renderCart();
  showToast(`✓ ${product.name} added to cart!`);
}

// ── Render cart ───────────────────────────────────────────────────────────────
function renderCart() {
  const cartItemsEl = document.getElementById('cart-items');
  const cartTotalEl = document.getElementById('cart-total');
  const cartCountEl = document.getElementById('cart-count');
  const orderFormEl = document.getElementById('order-form');
  const cartHintEl  = document.getElementById('cart-hint');
  const totalAmtEl  = document.getElementById('total-amount');

  const items = Object.values(cart);
  const totalItems = items.reduce((s, i) => s + i.qty, 0);
  const totalPrice = items.reduce((s, i) => s + i.product.price * i.qty, 0);

  if (cartCountEl) cartCountEl.textContent = totalItems;

  if (items.length === 0) {
    cartItemsEl.innerHTML = '<p class="cart-empty">Your cart is empty.<br>Add some bangles! 💕</p>';
    if (cartTotalEl) cartTotalEl.style.display = 'none';
    if (orderFormEl) orderFormEl.style.display = 'none';
    if (cartHintEl)  cartHintEl.style.display  = 'block';
    return;
  }

  cartItemsEl.innerHTML = items.map((item) => `
    <div class="cart-item">
      <div>
        <div class="cart-item-name">${item.product.name}</div>
        <div class="cart-item-detail">Qty: ${item.qty} × ₹${item.product.price.toLocaleString('en-IN')}</div>
      </div>
      <span class="cart-item-price">₹${(item.product.price * item.qty).toLocaleString('en-IN')}</span>
      <button class="cart-item-remove" onclick="removeFromCart(${item.product.id})" title="Remove">✕</button>
    </div>
  `).join('');

  if (cartTotalEl) cartTotalEl.style.display = 'flex';
  if (totalAmtEl) totalAmtEl.textContent = `₹${totalPrice.toLocaleString('en-IN')}`;
  if (orderFormEl) orderFormEl.style.display = 'block';
  if (cartHintEl)  cartHintEl.style.display  = 'none';
}

// ── Remove from cart ──────────────────────────────────────────────────────────
function removeFromCart(id) {
  delete cart[id];
  renderCart();
}

// ── Search ────────────────────────────────────────────────────────────────────
function setupSearch() {
  const input = document.getElementById('search-input');
  if (!input) return;

  // Pre-filter by URL category param
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');
  let filtered = cat ? PRODUCTS.filter((p) => p.category === cat) : PRODUCTS;
  renderProducts(filtered);
  if (cat) input.placeholder = `Searching in: ${cat} bangles…`;

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    const base = cat ? PRODUCTS.filter((p) => p.category === cat) : PRODUCTS;
    filtered = q ? base.filter((p) => p.name.toLowerCase().includes(q) || p.category.includes(q)) : base;
    renderProducts(filtered);
  });
}

// ── Place order (WhatsApp) ────────────────────────────────────────────────────
function placeOrder() {
  const name    = (document.getElementById('cust-name')?.value    || '').trim();
  const phone   = (document.getElementById('cust-phone')?.value   || '').trim();
  const address = (document.getElementById('cust-address')?.value || '').trim();
  const errEl   = document.getElementById('form-error');

  if (!name || !phone || !address) {
    if (errEl) { errEl.textContent = '⚠ Please fill in all fields before placing the order.'; errEl.style.display = 'block'; }
    return;
  }
  if (errEl) errEl.style.display = 'none';

  const items = Object.values(cart);
  if (items.length === 0) {
    showToast('Cart is empty!');
    return;
  }

  const total = items.reduce((s, i) => s + i.product.price * i.qty, 0);
  const productLines = items.map((i) => `• ${i.product.name} (Qty: ${i.qty}) — ₹${(i.product.price * i.qty).toLocaleString('en-IN')}`).join('\n');

  const message = `🛍️ New Order - Chandni Shringar

👤 Name: ${name}
📞 Phone: ${phone}
📍 Address: ${address}

🛒 Products:
${productLines}

💰 Total: ₹${total.toLocaleString('en-IN')}

_Order placed from website_`;

  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/918294444059?text=${encoded}`, '_blank');
}
