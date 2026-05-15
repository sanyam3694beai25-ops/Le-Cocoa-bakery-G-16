// ─── CART STATE ───────────────────────────────────────────────────────────────
const cart = {};

// ─── DARK MODE ────────────────────────────────────────────────────────────────

function toggleDark() {
  const isDark = document.documentElement.hasAttribute('data-dark');
  if (isDark) {
    document.documentElement.removeAttribute('data-dark');
    document.getElementById('darkToggle').textContent = '🌙';
    localStorage.setItem('gf-dark', '0');
  } else {
    document.documentElement.setAttribute('data-dark', '');
    document.getElementById('darkToggle').textContent = '☀️';
    localStorage.setItem('gf-dark', '1');
  }
}

(function initDarkMode() {
  if (localStorage.getItem('gf-dark') === '1') {
    document.documentElement.setAttribute('data-dark', '');
    document.getElementById('darkToggle').textContent = '☀️';
  }
})();

// ─── SLIDER ───────────────────────────────────────────────────────────────────
let current = 0;

function go(n) {
  current = n;
  document.getElementById('slides').style.transform = `translateX(-${n * 100}%)`;
  document.querySelectorAll('#slider-dots button').forEach((dot, i) => {
    dot.className = i === n ? 'active' : '';
  });
}

setInterval(() => go((current + 1) % 3), 3500);

// ─── CART: ADD ITEM ───────────────────────────────────────────────────────────

function addCart(btn, name, price) {
  if (!cart[name]) {
    cart[name] = { price, qty: 1, source: 'gf' };
  } else {
    cart[name].qty++;
  }

  btn.classList.add('hidden-btn');
  const footer = btn.closest('.card-footer');
  let qtyRow = footer.querySelector('.qty-row');

  if (!qtyRow) {
    const safeId = name.replace(/[^a-z0-9]/gi, '_');
    qtyRow = document.createElement('div');
    qtyRow.className = 'qty-row visible';
    qtyRow.innerHTML = `
      <button class="qty-btn" onclick="changeQty(this, '${name}', -1)">−</button>
      <span class="qty-num" id="qty-${safeId}">${cart[name].qty}</span>
      <button class="qty-btn" onclick="changeQty(this, '${name}', 1)">+</button>
    `;
    footer.appendChild(qtyRow);
  } else {
    qtyRow.classList.add('visible');
    updateQtyDisplay(name);
  }

  updateStrip();
}

// ─── CART: CHANGE QUANTITY ────────────────────────────────────────────────────

function changeQty(btn, name, delta) {
  if (!cart[name]) return;
  cart[name].qty += delta;

  if (cart[name].qty <= 0) {
    delete cart[name];
    const footer = btn.closest('.card-footer');
    const addBtn = footer.querySelector('.btn-add');
    if (addBtn) addBtn.classList.remove('hidden-btn');
    const qtyRow = footer.querySelector('.qty-row');
    if (qtyRow) qtyRow.classList.remove('visible');
  } else {
    updateQtyDisplay(name);
  }

  updateStrip();
}

// ─── CART: HELPERS ────────────────────────────────────────────────────────────

function updateQtyDisplay(name) {
  const safeId = name.replace(/[^a-z0-9]/gi, '_');
  const el = document.getElementById('qty-' + safeId);
  if (el && cart[name]) el.textContent = cart[name].qty;
}

function updateStrip() {
  const strip = document.getElementById('cartStrip');
  const totalItems = Object.values(cart).reduce((acc, v) => acc + v.qty, 0);
  const totalPrice = Object.values(cart).reduce((acc, v) => acc + v.price * v.qty, 0);

  if (totalItems === 0) {
    strip.classList.remove('visible');
    return;
  }

  strip.classList.add('visible');
  document.getElementById('cartCount').textContent = totalItems + (totalItems === 1 ? ' item' : ' items');
  document.getElementById('cartTotal').textContent = 'Rs. ' + totalPrice.toLocaleString('en-IN');
  document.getElementById('cartPreview').textContent = Object.keys(cart).join(', ');
}

function goToOrder() {
  sessionStorage.setItem('lecocoa_cart', JSON.stringify(cart));
  window.location.href = 'order.html';
}