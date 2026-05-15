/* ─── CATEGORY ─── */
const labels = {
  cakes:'Cakes', brownies:'Brownies', breads:'Breads', tarts:'Tarts',
  croissants:'Croissants & Muffins', waffles:'Waffles',
  pancakes:'Pancakes & Pudding', biscuits:'Biscuits, Cookies & Crackers'
};
function showCategory(id, el) {
  document.querySelectorAll('.category-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.cat-item').forEach(c => c.classList.remove('active'));
  document.getElementById('panel-' + id).classList.add('active');
  el.classList.add('active');
  document.getElementById('breadcrumb-active').textContent = labels[id];
}


/* ─── CART ─── */
let cart = {};

function addCart(btn, name, price) {
  if (!cart[name]) {
    cart[name] = { price, qty: 1 };
  } else {
    cart[name].qty++;
  }

  /* Hide the ADD button */
  btn.classList.add('hidden-btn');

  /* Find / create the inline qty row inside card-info */
  const cardInfo = btn.closest('.card').querySelector('.card-info');
  let qtyRow = cardInfo.querySelector('.card-qty-row');

  if (!qtyRow) {
    const safeId = name.replace(/[^a-zA-Z0-9]/g, '_');
    qtyRow = document.createElement('div');
    qtyRow.className = 'card-qty-row visible';
    qtyRow.innerHTML = `
      <button class="card-qty-minus" onclick="cardChangeQty(this,'${name}',-1)">−</button>
      <span class="card-qty-num" id="cqty-${safeId}">${cart[name].qty}</span>
      <button class="card-qty-plus" onclick="cardChangeQty(this,'${name}',1)">+</button>
    `;
    cardInfo.appendChild(qtyRow);
  } else {
    qtyRow.classList.add('visible');
    updateQtyDisplay(name);
  }

  updateStrip();
}

function cardChangeQty(btn, name, delta) {
  if (!cart[name]) return;
  cart[name].qty += delta;

  if (cart[name].qty <= 0) {
    delete cart[name];
    const card = btn.closest('.card');
    const cardInfo = card.querySelector('.card-info');
    const qtyRow = cardInfo.querySelector('.card-qty-row');
    if (qtyRow) { qtyRow.classList.remove('visible'); qtyRow.remove(); }
    const addBtn = card.querySelector('.add-btn');
    if (addBtn) addBtn.classList.remove('hidden-btn');
  } else {
    updateQtyDisplay(name);
  }

  updateStrip();
}

function updateQtyDisplay(name) {
  const safeId = name.replace(/[^a-zA-Z0-9]/g, '_');
  const el = document.getElementById('cqty-' + safeId);
  if (el && cart[name]) el.textContent = cart[name].qty;
}

function cartTotal() {
  return Object.values(cart).reduce((s, v) => s + v.price * v.qty, 0);
}
function totalQty() {
  return Object.values(cart).reduce((s, v) => s + v.qty, 0);
}

function updateStrip() {
  const keys = Object.keys(cart);
  const strip = document.getElementById('cart-strip');
  if (!keys.length) { strip.classList.remove('visible'); return; }
  strip.classList.add('visible');
  document.getElementById('strip-count').textContent = totalQty();
  document.getElementById('strip-names').textContent =
    keys.slice(0,2).join(', ') + (keys.length > 2 ? ' +' + (keys.length-2) + ' more' : '');
  document.getElementById('strip-total').textContent = '₹' + cartTotal();
}

/* ─── ORDER PAGE ─── */
function openOrderPage() {
  if (!Object.keys(cart).length) {
    alert('Your cart is empty! Add some items first 🛒');
    return;
  }
  sessionStorage.setItem('lecocoa_cart', JSON.stringify(cart));
  window.location.href = 'order.html';
}