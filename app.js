// ─── IMAGE MAP ────────────────────────────────────────────────────────────────
const IMG = {
  'Chocolate Truffle Cake':     'https://i.pinimg.com/736x/5e/ae/21/5eae219d3ed53e09af597f703e04b134.jpg',
  'Cherry Cheese Cake':         'https://i.pinimg.com/736x/50/ed/af/50edaf43ae3d6e2ba775bd1b68fab7e5.jpg',
  'Fresh Fruit Cake':           'https://i.pinimg.com/1200x/d8/28/65/d82865fe89749b5382cfbbf38183e446.jpg',
  'Mango Cheese Cake':          'https://i.pinimg.com/1200x/06/75/9a/06759a925dea119b5beffce4faf5ff11.jpg',
  'Blueberry Cheesecake':       'https://i.pinimg.com/1200x/d6/02/c3/d602c33ad9463f2f98a83d94d7a6830f.jpg',
  'Strawberry Cake':            'https://i.pinimg.com/1200x/63/ce/84/63ce84cf5b948ecf95304a25ce8b5834.jpg',
  'Ice Cream Bliss Brownie':    'https://i.pinimg.com/1200x/b2/2c/25/b22c2539c30e31e607def95f969446af.jpg',
  'Walnut Brownie':             'https://i.pinimg.com/1200x/4c/af/b3/4cafb31fbf18444ffcda788e404ac59d.jpg',
  'Strawberry Brownie':         'https://i.pinimg.com/736x/07/62/18/076218e81b8a816074a3d3f7080a509b.jpg',
  'Belgian Brownie':            'https://i.pinimg.com/736x/a1/b3/85/a1b385e4ffd662993a2cbb5e91cdf297.jpg',
  'Caramel Swirl Brownie':      'https://i.pinimg.com/736x/b1/6b/55/b16b55bc20ce625e76c9f3bae4e8fc8a.jpg',
  'Brooklyn Chocochip Brownie': 'https://i.pinimg.com/1200x/82/a1/d6/82a1d6e156133ead5e5612c34c2379ac.jpg',
  'Sourdough Bread':            'https://i.pinimg.com/736x/10/5a/a2/105aa216193627fb6443d2babc457fe4.jpg',
  'Focaccia Bread':             'https://i.pinimg.com/736x/ec/94/20/ec942008490d84a75fb6c5707adb1c2f.jpg',
  'Garlic Herb Bread':          'https://i.pinimg.com/1200x/64/47/59/6447594991f172e4facb52a7a092b5cb.jpg',
  'Bagel Bread':                'https://i.pinimg.com/736x/82/14/3f/82143f8a14d6388a5cd090ccc471c9bd.jpg',
  'Baguette Bread':             'https://i.pinimg.com/736x/34/c5/af/34c5af4ffcfd1178260be618393d7cec.jpg',
  'Rye Bread':                  'https://i.pinimg.com/1200x/64/1e/f4/641ef4b21bd934eb490f4ee4f2447d9b.jpg',
  'Lemon Tart':                 'https://i.pinimg.com/736x/85/2f/89/852f898c37fb1f60e0b0b0323c3813e7.jpg',
  'Strawberry Tart':            'https://i.pinimg.com/736x/7d/d1/81/7dd181ef6199d4d26f9d38a2e737e45a.jpg',
  'Blueberry Tart':             'https://i.pinimg.com/736x/80/67/c9/8067c9625e03f99f0c51dafe22132d0a.jpg',
  'Pistachio Tart':             'https://i.pinimg.com/736x/25/1d/98/251d9833ff3766a55c94e2a1924d6f49.jpg',
  'Caramel Tart':               'https://i.pinimg.com/1200x/b9/45/af/b945af0de62c00a7a8e0c4718739bef7.jpg',
  'Belgian Tart':               'https://i.pinimg.com/736x/14/bc/be/14bcbe348b544cd7b30fbf67006d3a75.jpg',
  'Pistachio Croissant':        'https://i.pinimg.com/736x/90/ba/58/90ba5820295b1100e31c0a604f8e83c3.jpg',
  'Smoked Trout Croissant':     'https://i.pinimg.com/736x/bd/c9/35/bdc935ea456cc961ced5c3c6af9f795c.jpg',
  'Blueberry Crumble Muffin':   'https://i.pinimg.com/1200x/48/b3/b5/48b3b5b450bbd53f42772aa0eb5554e5.jpg',
  'Choco Chip Muffin':          'https://i.pinimg.com/1200x/4f/61/58/4f6158f5f1fa889389645e749feede74.jpg',
  'Raspberry Muffin':           'https://i.pinimg.com/1200x/c6/06/79/c606792e1214f4e87bdb24c464a39bb1.jpg',
  'Raspberry Waffle':           'https://i.pinimg.com/736x/98/9b/b2/989bb2eea61c0972e952befc03ac9495.jpg',
  'Maple Waffle':               'https://i.pinimg.com/736x/ba/f8/3e/baf83e425cd0dcf317515063c640595c.jpg',
  'Strawberry Waffle':          'https://i.pinimg.com/1200x/7f/b8/82/7fb882c82242569d91a8a6c2d85e45af.jpg',
  'Rocky Road Waffle':          'https://i.pinimg.com/736x/2c/d7/ea/2cd7ea6040d6b609add634d256696ab6.jpg',
  'Red Velvet Waffle':          'https://i.pinimg.com/736x/59/b8/7a/59b87a9cc258ede002a4f942607de3e2.jpg',
  'Nutella Waffle':             'https://i.pinimg.com/1200x/4c/e1/05/4ce105dabf2051e488079faefd59b32b.jpg',
  'Blueberry Pancake':          'https://i.pinimg.com/736x/3b/c7/14/3bc71453ba6773a647af9124bb82ee12.jpg',
  'Biscoff Pancake':            'https://i.pinimg.com/1200x/55/3f/56/553f5679912299daf26ff4144c072268.jpg',
  'Chocolate Chip Pancake':     'https://i.pinimg.com/736x/e7/df/92/e7df923298988f06f2c3bdc223e965da.jpg',
  'Zesty Lemon Pudding':        'https://i.pinimg.com/736x/6e/c2/59/6ec2591f6fd6c73da9a72b60f3d465c3.jpg',
  'Berry Cheese Pudding':       'https://i.pinimg.com/736x/94/24/f5/9424f520b819998f2b354bb1f629c3eb.jpg',
  'Cocoa Pudding':              'https://i.pinimg.com/1200x/f4/3c/90/f43c908cbc17e6094c35494b115c81cd.jpg',
  'Choco Almond Cookie':        'https://i.pinimg.com/736x/95/e5/24/95e524c473e6ce09a37d07efeb2f4c5a.jpg',
  'Ragi Crackers':              'https://i.pinimg.com/1200x/a3/d9/dc/a3d9dc83541551d639ea9d0780bb456a.jpg',
  'Chocolate Coated Biscuit':   'https://i.pinimg.com/736x/25/9d/b8/259db8ae5e0a3328a9aa1699603682bc.jpg',
  'Schoko-Cheesecake Cookie':   'https://i.pinimg.com/1200x/de/5a/dc/de5adcfd4b269b5745d97562cffd1836.jpg',
  'Butter Crackers':            'https://i.pinimg.com/1200x/9a/d1/f3/9ad1f39c4223fbbd0948fc558afe1485.jpg',
  'Kunafa Biscuit':             'https://i.pinimg.com/1200x/88/f7/11/88f71182e6efbed51411a464273ff8cc.jpg',
};

// ─── MENU DATA ────────────────────────────────────────────────────────────────
const MENU = [
  { name: 'Chocolate Truffle Cake',     price: 720 },
  { name: 'Cherry Cheese Cake',         price: 550 },
  { name: 'Fresh Fruit Cake',           price: 780 },
  { name: 'Mango Cheese Cake',          price: 650 },
  { name: 'Blueberry Cheesecake',       price: 820 },
  { name: 'Strawberry Cake',            price: 900 },
  { name: 'Ice Cream Bliss Brownie',    price: 160 },
  { name: 'Walnut Brownie',             price: 120 },
  { name: 'Strawberry Brownie',         price: 145 },
  { name: 'Belgian Brownie',            price: 130 },
  { name: 'Caramel Swirl Brownie',      price: 150 },
  { name: 'Brooklyn Chocochip Brownie', price: 155 },
  { name: 'Sourdough Bread',            price: 200 },
  { name: 'Focaccia Bread',             price: 160 },
  { name: 'Garlic Herb Bread',          price: 120 },
  { name: 'Bagel Bread',               price: 180 },
  { name: 'Baguette Bread',            price: 170 },
  { name: 'Rye Bread',                 price: 190 },
  { name: 'Lemon Tart',                price: 180 },
  { name: 'Strawberry Tart',           price: 90  },
  { name: 'Blueberry Tart',            price: 220 },
  { name: 'Pistachio Tart',            price: 200 },
  { name: 'Caramel Tart',              price: 190 },
  { name: 'Belgian Tart',              price: 100 },
  { name: 'Pistachio Croissant',        price: 100 },
  { name: 'Smoked Trout Croissant',    price: 110 },
  { name: 'Blueberry Crumble Muffin',  price: 95  },
  { name: 'Choco Chip Muffin',         price: 120 },
  { name: 'Raspberry Muffin',          price: 105 },
  { name: 'Raspberry Waffle',          price: 180 },
  { name: 'Maple Waffle',              price: 220 },
  { name: 'Strawberry Waffle',         price: 240 },
  { name: 'Rocky Road Waffle',         price: 250 },
  { name: 'Red Velvet Waffle',         price: 230 },
  { name: 'Nutella Waffle',            price: 260 },
  { name: 'Blueberry Pancake',         price: 110 },
  { name: 'Biscoff Pancake',           price: 140 },
  { name: 'Chocolate Chip Pancake',    price: 160 },
  { name: 'Zesty Lemon Pudding',       price: 100 },
  { name: 'Berry Cheese Pudding',      price: 130 },
  { name: 'Cocoa Pudding',             price: 120 },
  { name: 'Choco Almond Cookie',       price: 300 },
  { name: 'Ragi Crackers',             price: 310 },
  { name: 'Chocolate Coated Biscuit',  price: 320 },
  { name: 'Schoko-Cheesecake Cookie',  price: 280 },
  { name: 'Butter Crackers',           price: 290 },
  { name: 'Kunafa Biscuit',            price: 150 },
];

// ─── STATE ────────────────────────────────────────────────────────────────────
let cart     = {};
let discount = 0;

const PACK_FEE = 11;
const COUPONS  = { WELCOME200: 200, COCOA10: null, FIRST50: 50 };

// ─── CART: LOAD / SAVE ────────────────────────────────────────────────────────
function loadCart() {
  try {
    const raw = sessionStorage.getItem('lecocoa_cart');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        cart = parsed;
      }
    }
  } catch (e) { /* ignore corrupt storage */ }

  render();
}

function save() {
  sessionStorage.setItem('lecocoa_cart', JSON.stringify(cart));
}

// ─── MASTER RENDER ────────────────────────────────────────────────────────────
function render() {
  renderItems();
  renderBill();
}

// ─── ITEMS RENDER ─────────────────────────────────────────────────────────────
function renderItems() {
  const el   = document.getElementById('cart-list');
  const keys = Object.keys(cart);

  if (!keys.length) {
    el.innerHTML = `
      <div class="empty">
        <div class="empty-icon">🧁</div>
        <p>Your cart is empty!<br>Browse our menu and add your favourites.</p>
        <a href="le-cocoa-menu.html" class="btn-browse">Browse Menu</a>
      </div>`;
    return;
  }

  el.innerHTML = keys.map(name => {
    const item  = cart[name];
    const qty   = item.qty   || 1;
    const price = item.price || 0;
    const sid   = name.replace(/[^a-z0-9]/gi, '_');

    return `
      <div class="item-row" id="row-${sid}">
        <div class="item-left">
          <div class="veg-dot"></div>
          <span class="item-name" title="${name}">${name}</span>
        </div>
        <div class="item-right">
          <div class="qty-ctl">
            <button class="qb" onclick="chg('${name}', -1)">−</button>
            <span class="qn" id="qn-${sid}">${qty}</span>
            <button class="qb" onclick="chg('${name}', 1)">+</button>
          </div>
          <div class="item-price" id="cp-${sid}">₹${(price * qty).toLocaleString('en-IN')}</div>
          <button class="item-del" onclick="rm('${name}')" title="Remove">🗑</button>
        </div>
      </div>`;
  }).join('');
}

// ─── CART ACTIONS ─────────────────────────────────────────────────────────────
function chg(name, delta) {
  if (!cart[name]) return;     // prevent crashing//
  cart[name].qty = (cart[name].qty || 1) + delta;
  if (cart[name].qty <= 0) { rm(name); return; }
  save();
  render();
}

function rm(name) {
  delete cart[name];
  save();
  render();
}

function itemTotal() {
  return Object.values(cart).reduce((acc, v) => acc + (v.price || 0) * (v.qty || 1), 0);
}

// ─── BILL RENDER ──────────────────────────────────────────────────────────────
function renderBill() {
  const sub   = itemTotal();
  const tax   = Math.round(sub * 0.05);
  const grand = Math.max(0, sub + PACK_FEE + tax - discount);

  document.getElementById('b-sub').textContent   = '₹' + sub.toLocaleString('en-IN');
  document.getElementById('b-tax').textContent   = '₹' + tax;
  document.getElementById('b-grand').textContent = '₹' + grand.toLocaleString('en-IN');
  document.getElementById('btn-amt').textContent  = '₹' + grand.toLocaleString('en-IN');

  const discRow = document.getElementById('b-disc-row');
  if (discount > 0) {
    discRow.style.display = 'flex';
    document.getElementById('b-disc').textContent = '–₹' + discount.toLocaleString('en-IN');
  } else {
    discRow.style.display = 'none';
  }
}


// ─── COUPON ───────────────────────────────────────────────────────────────────

// Fills input box only — does NOT apply coupon yet
function fillCoupon(code) {
  document.getElementById('coupon-input').value = code;
  const el = document.getElementById('coupon-msg');
  el.className  = 'coupon-msg';
  el.textContent = '';
}

// Applies the coupon only when APPLY button is clicked
function applyCoupon() {
  const code = document.getElementById('coupon-input').value.trim().toUpperCase();
  const el   = document.getElementById('coupon-msg');

  if (!code) {
    el.textContent = '⚠️ Please enter a coupon code first.';
    el.className   = 'coupon-msg show err';
    return;
  }

  if (!Object.prototype.hasOwnProperty.call(COUPONS, code)) {
    el.textContent = '❌ Invalid code. Try: WELCOME200, COCOA10, FIRST50';
    el.className   = 'coupon-msg show err';
    discount = 0;
  } else {
    const d  = code === 'COCOA10' ? Math.round(itemTotal() * 0.10) : COUPONS[code];
    discount = d;
    el.textContent = `✅ "${code}" applied! You saved ₹${d.toLocaleString('en-IN')}`;
    el.className   = 'coupon-msg show ok';
  }

  renderBill();
}

// ─── PLACE ORDER ──────────────────────────────────────────────────────────────
function placeOrder() {
  if (!Object.keys(cart).length) {
    alert('Your cart is empty!');
    return;
  }
  document.getElementById('order-id').textContent = 'Order #LC-' + Date.now().toString().slice(-8);
  document.getElementById('successOverlay').classList.add('show');
  cart     = {};
  discount = 0;
  sessionStorage.removeItem('lecocoa_cart');
  render();
}

// ─── ADD MORE ITEMS MODAL ─────────────────────────────────────────────────────
function openAddItems() {
  document.getElementById('addItemsModal').classList.add('show');
  document.getElementById('menu-search').value = '';
  renderMenuList('');
  document.body.style.overflow = 'hidden';
}

function closeAddItems() {
  document.getElementById('addItemsModal').classList.remove('show');
  document.body.style.overflow = '';
  render();
}

function filterMenu(query) {
  renderMenuList(query.toLowerCase());
}

function renderMenuList(query) {
  const list     = document.getElementById('menu-item-list');
  const filtered = MENU.filter(m => m.name.toLowerCase().includes(query));

  if (!filtered.length) {
    list.innerHTML = `<div style="text-align:center;padding:28px;color:var(--muted);font-size:13px;">No items found.</div>`;
    return;
  }

  list.innerHTML = filtered.map(m => {
    const inCart = !!cart[m.name];
    const img    = IMG[m.name] || 'https://i.pinimg.com/736x/c9/91/49/c99149989c852bdb7066fb252ec06598.jpg';
    return `
      <div class="menu-item-row" id="mrow-${m.name.replace(/[^a-z0-9]/gi, '_')}">
        <img class="menu-item-img" src="${img}" alt="${m.name}" onerror="this.style.background='#e5e7eb'"/>
        <div class="menu-item-info">
          <div class="menu-item-name">${m.name}</div>
          <div class="menu-item-price">₹${m.price.toLocaleString('en-IN')}</div>
        </div>
        <button class="btn-add-item${inCart ? ' added' : ''}"
                onclick="addMenuItem('${m.name}', ${m.price}, this)">
          ${inCart ? '✓ Added' : '+ Add'}
        </button>
      </div>`;
  }).join('');
}

function addMenuItem(name, price, btn) {
  if (cart[name]) {
    cart[name].qty = (cart[name].qty || 1) + 1;
  } else {
    cart[name] = { price, qty: 1 };
  }
  btn.textContent = '✓ Added';
  btn.classList.add('added');
  save();
}

// Close modal when clicking outside it
document.getElementById('addItemsModal').addEventListener('click', function (e) {
  if (e.target === this) closeAddItems();
});

// ─── INIT ─────────────────────────────────────────────────────────────────────
loadCart();