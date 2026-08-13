/* ==========================================================================
   L'ÉTOILE ARTISAN BAKERY & CAFÉ - APPLICATION JAVASCRIPT
   ========================================================================== */

// 1. PRODUCTS DATASET
const PRODUCTS = [
  {
    id: 'prod_1',
    name: 'Heritage Country Sourdough',
    category: 'breads',
    price: 8.50,
    dietary: 'Vegan',
    image: 'https://images.unsplash.com/photo-1585478259715-876a6a81fc08?auto=format&fit=crop&w=600&q=80',
    description: 'Slow-fermented for 36 hours with wild yeast starter, dark crispy crust, and open airy crumb.'
  },
  {
    id: 'prod_2',
    name: 'French Butter Croissant',
    category: 'pastries',
    price: 4.75,
    dietary: 'Vegetarian',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80',
    description: 'Classic 81-layer flaky French pastry made with imported Normandy butter.'
  },
  {
    id: 'prod_3',
    name: 'Pain au Chocolat',
    category: 'pastries',
    price: 5.25,
    dietary: 'Vegetarian',
    image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=600&q=80',
    description: 'Laminated croissant dough wrapped around two batons of Valrhona dark chocolate.'
  },
  {
    id: 'prod_4',
    name: 'Parisian Macaron Collection (6pc)',
    category: 'pastries',
    price: 16.00,
    dietary: 'Gluten-Free',
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=600&q=80',
    description: 'Assorted almond flour macarons: Pistachio, Salted Caramel, Raspberry, Vanilla, and Dark Chocolate.'
  },
  {
    id: 'prod_5',
    name: 'Rosemary & Sea Salt Focaccia',
    category: 'breads',
    price: 9.00,
    dietary: 'Vegan',
    image: 'https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=600&q=80',
    description: 'Italian olive oil flatbread infused with fresh rosemary and Maldon sea salt flakes.'
  },
  {
    id: 'prod_6',
    name: 'Velvet Raspberry Mousse Cake',
    category: 'cakes',
    price: 42.00,
    dietary: 'Vegetarian',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=600&q=80',
    description: 'Layers of almond sponge, dark chocolate ganache, and fresh raspberry gelée.'
  },
  {
    id: 'prod_7',
    name: 'Artisan Oat Milk Flat White',
    category: 'drinks',
    price: 5.50,
    dietary: 'Vegan',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80',
    description: 'Double espresso shot with silky micro-foamed organic oat milk.'
  },
  {
    id: 'prod_8',
    name: 'Gluten-Free Almond Tart',
    category: 'dietary',
    price: 7.50,
    dietary: 'Gluten-Free',
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=600&q=80',
    description: 'Fragrant frangipane almond flour tart crust filled with poached pears and toasted almonds.'
  }
];

// 2. STATE MANAGEMENT
let cart = JSON.parse(localStorage.getItem('bakery_cart') || '[]');
let currentFilter = 'all';
let searchQuery = '';

// Custom Cake Builder State
const cakeState = {
  tiers: 1,
  flavor: 'vanilla',
  filling: 'berry',
  frosting: 'buttercream',
  message: '',
  price: 45.00
};

// 3. INITIALIZATION & EVENT LISTENERS
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderProducts();
  updateCartUI();
  initCakeBuilder();
  checkStoreStatus();
  initHeaderScroll();
});

// Theme Management
function initTheme() {
  const savedTheme = localStorage.getItem('bakery_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  const themeToggleBtn = document.getElementById('themeToggleBtn');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('bakery_theme', newTheme);
      updateThemeIcon(newTheme);
      showToast(`Switched to ${newTheme} mode 🌙✨`);
    });
  }
}

function updateThemeIcon(theme) {
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
  }
}

// Header Sticky Effect
function initHeaderScroll() {
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// 4. MENU RENDER & FILTERING
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  const filtered = PRODUCTS.filter(p => {
    const matchesCategory = currentFilter === 'all' || p.category === currentFilter;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
        <h3 style="font-size: 1.4rem; color: var(--text-muted);">No bakery items found</h3>
        <p style="margin-top: 8px;">Try searching for another pastry, sourdough, or coffee!</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(product => `
    <div class="product-card">
      <div class="product-image-container">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <span class="product-dietary-badge">${product.dietary}</span>
        <button class="quick-view-btn" onclick="openQuickView('${product.id}')" title="Quick View">
          🔍
        </button>
      </div>
      <div class="product-content">
        <h3 class="product-title">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-footer">
          <span class="product-price">$${product.price.toFixed(2)}</span>
          <button class="add-to-cart-btn" onclick="addToCart('${product.id}')">
            <span>+ Add to Order</span>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// Category Tabs & Search Event Listeners
function filterMenu(category, btnElement) {
  currentFilter = category;
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  btnElement.classList.add('active');
  renderProducts();
}

function handleSearch(event) {
  searchQuery = event.target.value;
  renderProducts();
}

// 5. CART SYSTEM
function addToCart(productId, qty = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += qty;
  } else {
    cart.push({ ...product, quantity: qty });
  }

  saveCart();
  updateCartUI();
  showToast(`Added "${product.name}" to cart! 🥐`);
}

function updateCartQuantity(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }

  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('bakery_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const cartBadge = document.getElementById('cartBadge');
  const cartItemsContainer = document.getElementById('cartBody');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const cartTotal = document.getElementById('cartTotal');

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  if (cartBadge) cartBadge.textContent = totalItems;
  if (cartSubtotal) cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  if (cartTotal) cartTotal.textContent = `$${total.toFixed(2)}`;

  if (cartItemsContainer) {
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div style="text-align: center; margin: auto 0; padding: 40px 20px;">
          <p style="font-size: 2rem;">🛍️</p>
          <h4 style="margin-top: 10px;">Your cart is empty</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 6px;">Add some freshly baked pastries or artisan loaves!</p>
        </div>
      `;
    } else {
      cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
          <div class="cart-item-details">
            <h4 class="cart-item-title">${item.name}</h4>
            <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
            <div class="cart-item-controls">
              <button class="qty-btn" onclick="updateCartQuantity('${item.id}', -1)">-</button>
              <span>${item.quantity}</span>
              <button class="qty-btn" onclick="updateCartQuantity('${item.id}', 1)">+</button>
            </div>
          </div>
        </div>
      `).join('');
    }
  }
}

function toggleCartDrawer() {
  const overlay = document.getElementById('cartOverlay');
  const drawer = document.getElementById('cartDrawer');
  overlay.classList.toggle('active');
  drawer.classList.toggle('active');
}

// 6. CUSTOM CAKE CONFIGURATOR
function initCakeBuilder() {
  calculateCakePrice();
}

function selectTier(tiers, element) {
  cakeState.tiers = tiers;
  document.querySelectorAll('[data-tier]').forEach(el => el.classList.remove('selected'));
  element.classList.add('selected');
  updateCakeVisual();
  calculateCakePrice();
}

function selectFlavor(flavor, element) {
  cakeState.flavor = flavor;
  document.querySelectorAll('[data-flavor]').forEach(el => el.classList.remove('selected'));
  element.classList.add('selected');
  calculateCakePrice();
}

function selectFilling(filling, element) {
  cakeState.filling = filling;
  document.querySelectorAll('[data-filling]').forEach(el => el.classList.remove('selected'));
  element.classList.add('selected');
  calculateCakePrice();
}

function updateCakeVisual() {
  const visualContainer = document.getElementById('cakeVisualDisplay');
  if (!visualContainer) return;

  let layersHtml = '';
  if (cakeState.tiers >= 1) layersHtml += `<div class="cake-layer-visual cake-layer-1">Base Tier</div>`;
  if (cakeState.tiers >= 2) layersHtml += `<div class="cake-layer-visual cake-layer-2">Middle Tier</div>`;
  if (cakeState.tiers >= 3) layersHtml += `<div class="cake-layer-visual cake-layer-3">Top Tier</div>`;

  visualContainer.innerHTML = `<span class="cake-topper">🌸</span>` + layersHtml;
}

function calculateCakePrice() {
  const basePrices = { 1: 45.00, 2: 85.00, 3: 140.00 };
  let total = basePrices[cakeState.tiers] || 45.00;
  cakeState.price = total;

  const priceEl = document.getElementById('cakeTotalPrice');
  if (priceEl) priceEl.textContent = `$${total.toFixed(2)}`;
}

function addCustomCakeToCart() {
  const msgInput = document.getElementById('cakeCustomMessage');
  const message = msgInput ? msgInput.value.trim() : '';

  const customCakeItem = {
    id: `custom_cake_${Date.now()}`,
    name: `Custom ${cakeState.tiers}-Tier Celebration Cake (${cakeState.flavor})`,
    price: cakeState.price,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=600&q=80',
    description: `Flavors: ${cakeState.flavor}, Filling: ${cakeState.filling}. ${message ? 'Message: "' + message + '"' : ''}`
  };

  cart.push(customCakeItem);
  saveCart();
  updateCartUI();
  toggleCartDrawer();
  showToast('Custom Cake added to cart! 🎂');
}

// 7. MODALS (Quick View, Checkout, Review)
function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('quickViewModal');
  const overlay = document.getElementById('modalOverlay');
  const modalBody = document.getElementById('quickViewModalBody');

  modalBody.innerHTML = `
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: center;">
      <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 260px; object-fit: cover; border-radius: 12px;" />
      <div>
        <span class="badge badge-primary">${product.dietary}</span>
        <h2 style="font-size: 1.8rem; margin: 10px 0;">${product.name}</h2>
        <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 20px;">${product.description}</p>
        <span style="font-size: 1.8rem; font-weight: 800; color: var(--primary); font-family: 'Playfair Display', serif;">$${product.price.toFixed(2)}</span>
        <div style="margin-top: 20px;">
          <button class="btn btn-primary" onclick="addToCart('${product.id}'); closeModal();">Add to Cart 🛒</button>
        </div>
      </div>
    </div>
  `;

  overlay.classList.add('active');
  modal.classList.add('active');
}

function openCheckoutModal() {
  if (cart.length === 0) {
    showToast('Your cart is empty! Please add items first.');
    return;
  }

  const modal = document.getElementById('checkoutModal');
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.add('active');
  modal.classList.add('active');
}

function submitCheckout(e) {
  e.preventDefault();
  cart = [];
  saveCart();
  updateCartUI();
  closeModal();
  toggleCartDrawer();
  showToast('🎉 Thank you! Your bakery order has been placed.');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.querySelectorAll('.modal-content').forEach(m => m.classList.remove('active'));
}

// 8. STORE STATUS (Live Open/Closed Badge)
function checkStoreStatus() {
  const statusBadge = document.getElementById('storeStatusBadge');
  if (!statusBadge) return;

  const now = new Date();
  const hour = now.getHours();
  const isOpen = hour >= 6 && hour < 19; // Open 6:00 AM - 7:00 PM

  if (isOpen) {
    statusBadge.innerHTML = `<span class="status-dot"></span> Open Now • Closes at 7:00 PM`;
    statusBadge.className = 'status-badge status-open';
  } else {
    statusBadge.innerHTML = `<span class="status-dot" style="background:#EF4444;"></span> Closed Now • Opens 6:00 AM`;
    statusBadge.className = 'status-badge';
    statusBadge.style.background = '#FEE2E2';
    statusBadge.style.color = '#991B1B';
  }
}

// 9. TOAST NOTIFICATION SYSTEM
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>✨</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
