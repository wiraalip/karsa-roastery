/* =========================================================
   Karsa Roastery — Interaksi Katalog, Timer Seduh & Tas
   ========================================================= */

const FREE_SHIPPING_THRESHOLD = 250000;
const CART_STORAGE_KEY = 'karsa_roastery_cart_v1';
const SUB_STORAGE_KEY = 'karsa_roastery_sub_v1';

const PRODUCTS = [
  {
    id: 'gayo-highland',
    name: 'Gayo Highland',
    origin: 'Takengon, Aceh Tengah',
    category: 'filter',
    process: 'Fully Washed',
    elevation: '1.550 mdpl',
    roastLevel: 2,
    roastLabel: 'Light-Medium',
    notes: 'Jeruk manis, teh melati, madu hutan',
    price: 98000,
    badge: 'Filter / V60',
  },
  {
    id: 'toraja-sapan',
    name: 'Toraja Sapan',
    origin: 'Tana Toraja, Sulawesi Selatan',
    category: 'filter',
    process: 'Wet Hulled',
    elevation: '1.650 mdpl',
    roastLevel: 3,
    roastLabel: 'Medium',
    notes: 'Apel merah, kayu manis, cokelat hitam',
    price: 105000,
    badge: 'Filter / V60',
  },
  {
    id: 'kintamani-natural',
    name: 'Kintamani Natural',
    origin: 'Bangli, Bali',
    category: 'filter',
    process: 'Natural Anaerobic',
    elevation: '1.350 mdpl',
    roastLevel: 2,
    roastLabel: 'Light-Medium',
    notes: 'Stroberi segar, markisa, gula aren',
    price: 112000,
    badge: 'Filter / V60',
  },
  {
    id: 'bajawa-flores',
    name: 'Bajawa Flores',
    origin: 'Ngada, Nusa Tenggara Timur',
    category: 'espresso',
    process: 'Semi Washed',
    elevation: '1.400 mdpl',
    roastLevel: 4,
    roastLabel: 'Medium-Dark',
    notes: 'Karamel panggang, hazelnut, kakao',
    price: 95000,
    badge: 'Espresso',
  },
  {
    id: 'karsa-espresso',
    name: 'Karsa House Blend',
    origin: '60% Gayo · 40% Temanggung',
    category: 'signature',
    process: 'Washed & Natural',
    elevation: '1.200–1.500 mdpl',
    roastLevel: 4,
    roastLabel: 'Medium-Dark',
    notes: 'Cokelat susu, almond, manis panjang',
    price: 89000,
    badge: 'House Blend',
  },
  {
    id: 'malabar-honey',
    name: 'Malabar Honey',
    origin: 'Pangalengan, Jawa Barat',
    category: 'signature',
    process: 'Red Honey',
    elevation: '1.500 mdpl',
    roastLevel: 3,
    roastLabel: 'Medium',
    notes: 'Persik matang, teh oolong, gula tebu',
    price: 102000,
    badge: 'House Blend',
  },
];

const BREW_METHODS = {
  v60: {
    label: 'V60 Pour-Over',
    ratio: 16,
    temp: '93°C',
    grind: 'Sedang-Halus',
    totalSeconds: 165,
    steps: [
      { start: 0, end: 40, title: 'Blooming', desc: 'Tuang perlahan membasahi seluruh kopi.', fraction: 0.2 },
      { start: 40, end: 75, title: 'Tuang Pertama', desc: 'Gerakan melingkar stabil dari tengah.', fraction: 0.55 },
      { start: 75, end: 115, title: 'Tuang Kedua', desc: 'Lanjutkan aliran tipis hingga target air.', fraction: 1.0 },
      { start: 115, end: 165, title: 'Drawdown', desc: 'Biarkan seluruh air menetes sempurna.', fraction: 1.0 },
    ],
  },
  frenchpress: {
    label: 'French Press',
    ratio: 15,
    temp: '94°C',
    grind: 'Kasar',
    totalSeconds: 240,
    steps: [
      { start: 0, end: 30, title: 'Tuang Penuh', desc: 'Siram seluruh air panas secara merata.', fraction: 1.0 },
      { start: 30, end: 180, title: 'Seduh & Diamkan', desc: 'Tutup perlahan tanpa menekan plunger.', fraction: 1.0 },
      { start: 180, end: 215, title: 'Pecah Kerak', desc: 'Aduk lembut permukaan lalu angkat buih.', fraction: 1.0 },
      { start: 215, end: 240, title: 'Tekan Plunger', desc: 'Tekan perlahan lalu segera tuang ke cangkir.', fraction: 1.0 },
    ],
  },
  aeropress: {
    label: 'AeroPress',
    ratio: 14,
    temp: '91°C',
    grind: 'Sedang',
    totalSeconds: 120,
    steps: [
      { start: 0, end: 20, title: 'Tuang & Aduk', desc: 'Tuang semua air lalu aduk 3 kali.', fraction: 1.0 },
      { start: 20, end: 80, title: 'Steeping', desc: 'Pasang plunger sedikit di atas agar tidak menetes.', fraction: 1.0 },
      { start: 80, end: 90, title: 'Putar Ringan', desc: 'Goyangkan lembut agar ampas turun merata.', fraction: 1.0 },
      { start: 90, end: 120, title: 'Tekan Perlahan', desc: 'Tekan selama 30 detik hingga terdengar desisan.', fraction: 1.0 },
    ],
  },
  espresso: {
    label: 'Espresso',
    ratio: 2,
    temp: '93°C',
    grind: 'Sangat Halus',
    totalSeconds: 28,
    steps: [
      { start: 0, end: 7, title: 'Pre-Infusion', desc: 'Tetesan awal mulai membasahi puck kopi.', fraction: 0.15 },
      { start: 7, end: 20, title: 'Ekstraksi Utama', desc: 'Aliran keemasan stabil menyerupai madu hangat.', fraction: 0.72 },
      { start: 20, end: 28, title: 'Akhiri Tarikan', desc: 'Hentikan pompa tepat saat berat target tercapai.', fraction: 1.0 },
    ],
  },
};

const GRIND_OPTIONS = [
  'Biji Utuh',
  'Sedang (V60)',
  'Halus (Espresso)',
  'Kasar (French Press)',
];

// State
let activeFilter = 'semua';
let searchQuery = '';
let cart = loadCart();
let activeMethod = 'v60';
let doseGrams = 15;
let timerInterval = null;
let elapsedSeconds = 0;
let toastTimeout = null;

// Helpers
function formatRupiah(amount) {
  return 'Rp' + amount.toLocaleString('id-ID');
}

function formatClock(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Abaikan jika penyimpanan tidak tersedia
  }
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

// =========================================================
// Katalog Produk
// =========================================================
function renderRoastDots(level) {
  return Array.from({ length: 5 }, (_, idx) => {
    const filled = idx < level ? 'is-filled' : '';
    return `<span class="roast-dot ${filled}" aria-hidden="true"></span>`;
  }).join('');
}

function renderProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  const q = searchQuery.trim().toLowerCase();
  const filtered = PRODUCTS.filter((p) => {
    const matchesCategory = activeFilter === 'semua' || p.category === activeFilter;
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.origin.toLowerCase().includes(q) ||
      p.notes.toLowerCase().includes(q) ||
      p.process.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    const safeQuery = searchQuery
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
    grid.innerHTML = `<div class="empty-state">Tidak ditemukan biji kopi untuk kata kunci "<strong>${safeQuery}</strong>". Coba cari asal lain seperti <em>Gayo</em>, <em>Toraja</em>, atau <em>cokelat</em>.</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="product-card" data-id="${p.id}">
        <div class="product-meta-top">
          <span>${p.badge}</span>
          <span class="product-roast" title="Tingkat sangrai: ${p.roastLabel}">
            ${renderRoastDots(p.roastLevel)}
            <span>${p.roastLabel}</span>
          </span>
        </div>

        <h3>${p.name}</h3>
        <p class="product-origin">${p.origin}</p>

        <p class="product-notes">
          <strong>Catatan rasa:</strong> ${p.notes}
        </p>

        <div class="product-specs">
          <span>${p.process}</span>
          <span class="mono">${p.elevation}</span>
        </div>

        <div class="product-grind-row">
          <select aria-label="Pilih gilingan untuk ${p.name}" data-grind-for="${p.id}">
            ${GRIND_OPTIONS.map((opt) => `<option value="${opt}">${opt}</option>`).join('')}
          </select>
          <span class="product-price">${formatRupiah(p.price)}</span>
        </div>

        <button class="add-btn" type="button" data-add-id="${p.id}" id="add-${p.id}">
          Tambah ke Tas · 200 g
        </button>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('[data-add-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-add-id');
      const select = grid.querySelector(`[data-grind-for="${id}"]`);
      const grind = select ? select.value : GRIND_OPTIONS[0];
      addToCart(id, grind);
    });
  });
}

// =========================================================
// Tas Belanja (Cart Drawer)
// =========================================================
function addToCart(productId, grind) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId && item.grind === grind);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, name: product.name, price: product.price, grind, qty: 1 });
  }

  saveCart();
  renderCart();
  showToast(`${product.name} (${grind}) masuk ke tas.`);
}

function updateCartQty(index, delta) {
  if (!cart[index]) return;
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

function renderCart() {
  const countEl = document.getElementById('cartCount');
  const itemsEl = document.getElementById('cartItems');
  const subtotalEl = document.getElementById('cartSubtotal');
  const shippingText = document.getElementById('shippingText');
  const shippingFill = document.getElementById('shippingFill');
  const checkoutBtn = document.getElementById('checkoutBtn');

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (countEl) countEl.textContent = String(totalItems);
  if (subtotalEl) subtotalEl.textContent = formatRupiah(subtotal);

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  if (shippingFill) shippingFill.style.width = `${progress}%`;
  if (shippingText) {
    shippingText.innerHTML =
      remaining === 0
        ? 'Selamat! Pesanan Anda mendapatkan <strong>gratis ongkir</strong>.'
        : `Tambahkan <strong>${formatRupiah(remaining)}</strong> lagi untuk gratis ongkir.`;
  }

  if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;

  if (!itemsEl) return;
  if (cart.length === 0) {
    itemsEl.innerHTML = `<div class="cart-empty">Tas belanja masih kosong.<br />Pilih biji kopi dari katalog untuk mulai menyeduh.</div>`;
    return;
  }

  itemsEl.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-row">
        <div>
          <div class="cart-row-title">${item.name}</div>
          <div class="cart-row-meta">200 g · ${item.grind}</div>
          <div class="cart-row-controls">
            <button class="qty-btn" type="button" data-qty-minus="${idx}" aria-label="Kurangi jumlah">−</button>
            <span class="mono">${item.qty}</span>
            <button class="qty-btn" type="button" data-qty-plus="${idx}" aria-label="Tambah jumlah">+</button>
            <button class="remove-btn" type="button" data-remove="${idx}">Hapus</button>
          </div>
        </div>
        <div class="cart-row-price">${formatRupiah(item.price * item.qty)}</div>
      </div>
    `
    )
    .join('');

  itemsEl.querySelectorAll('[data-qty-minus]').forEach((btn) =>
    btn.addEventListener('click', () => updateCartQty(Number(btn.dataset.qtyMinus), -1))
  );
  itemsEl.querySelectorAll('[data-qty-plus]').forEach((btn) =>
    btn.addEventListener('click', () => updateCartQty(Number(btn.dataset.qtyPlus), 1))
  );
  itemsEl.querySelectorAll('[data-remove]').forEach((btn) =>
    btn.addEventListener('click', () => removeCartItem(Number(btn.dataset.remove)))
  );
}

function openCart() {
  const drawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('cartBackdrop');
  if (!drawer || !backdrop) return;
  backdrop.hidden = false;
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  const drawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('cartBackdrop');
  if (!drawer || !backdrop) return;
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  backdrop.hidden = true;
}

// =========================================================
// Kalkulator & Timer Seduh
// =========================================================
function updateBrewSpecsAndSteps() {
  const method = BREW_METHODS[activeMethod];
  const waterMl = Math.round(doseGrams * method.ratio);

  document.getElementById('doseDisplay').textContent = String(doseGrams);
  document.getElementById('specWater').textContent = `${waterMl} ml`;
  document.getElementById('specTemp').textContent = method.temp;
  document.getElementById('specGrind').textContent = method.grind;
  document.getElementById('specRatio').textContent = `1 : ${method.ratio}`;
  document.getElementById('timerTotal').textContent = formatClock(method.totalSeconds);

  const stepsEl = document.getElementById('pourSteps');
  stepsEl.innerHTML = method.steps
    .map((step, idx) => {
      const targetWater = Math.round(waterMl * step.fraction);
      const isDone = elapsedSeconds >= step.end && elapsedSeconds > 0;
      const isActive =
        elapsedSeconds >= step.start && elapsedSeconds < step.end && (timerInterval !== null || elapsedSeconds > 0);
      const unitLabel = activeMethod === 'espresso' ? `${targetWater} g yield` : `${targetWater} ml`;

      return `
        <li class="pour-step ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}" data-step-index="${idx}">
          <span class="step-time">${formatClock(step.start)}–${formatClock(step.end)}</span>
          <div class="step-text">
            <strong>${step.title}</strong>
            <span>${step.desc}</span>
          </div>
          <span class="step-water">${unitLabel}</span>
        </li>
      `;
    })
    .join('');

  updateTimerDisplay();
}

function updateTimerDisplay() {
  const method = BREW_METHODS[activeMethod];
  const clockEl = document.getElementById('timerClock');
  const phaseEl = document.getElementById('timerPhaseLabel');
  const fillEl = document.getElementById('timerProgressFill');
  const barEl = document.getElementById('timerProgressBar');
  const startBtn = document.getElementById('timerStartBtn');

  clockEl.textContent = formatClock(elapsedSeconds);
  const pct = Math.min(100, (elapsedSeconds / method.totalSeconds) * 100);
  fillEl.style.width = `${pct}%`;
  barEl.setAttribute('aria-valuenow', String(Math.round(pct)));

  if (elapsedSeconds >= method.totalSeconds) {
    phaseEl.textContent = 'Selesai — selamat menikmati kopi Anda';
    startBtn.textContent = 'Mulai Ulang';
  } else if (elapsedSeconds === 0 && !timerInterval) {
    phaseEl.textContent = `Siap menyeduh · ${method.label}`;
    startBtn.textContent = 'Mulai Timer';
  } else {
    const activeStep = method.steps.find((s) => elapsedSeconds >= s.start && elapsedSeconds < s.end);
    phaseEl.textContent = activeStep ? `Tahap: ${activeStep.title}` : method.label;
    startBtn.textContent = timerInterval ? 'Jeda' : 'Lanjutkan';
  }
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function toggleTimer() {
  const method = BREW_METHODS[activeMethod];
  if (timerInterval) {
    stopTimer();
    updateTimerDisplay();
    return;
  }
  if (elapsedSeconds >= method.totalSeconds) {
    elapsedSeconds = 0;
  }
  timerInterval = setInterval(() => {
    elapsedSeconds += 1;
    if (elapsedSeconds >= method.totalSeconds) {
      elapsedSeconds = method.totalSeconds;
      stopTimer();
      showToast(`Seduhan ${method.label} selesai.`);
    }
    updateBrewSpecsAndSteps();
  }, 1000);
  updateBrewSpecsAndSteps();
}

function resetTimer() {
  stopTimer();
  elapsedSeconds = 0;
  updateBrewSpecsAndSteps();
}

// =========================================================
// Inisialisasi Event Listeners
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderCart();
  updateBrewSpecsAndSteps();

  // Filter tabs
  document.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      activeFilter = tab.dataset.filter;
      renderProducts();
    });
  });

  // Search
  const searchInput = document.getElementById('catalogSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });
  }

  // Brew methods
  document.querySelectorAll('.method-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.method-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeMethod = btn.dataset.method;
      resetTimer();
    });
  });

  // Dose slider
  const doseInput = document.getElementById('doseInput');
  if (doseInput) {
    doseInput.addEventListener('input', (e) => {
      doseGrams = Number(e.target.value);
      updateBrewSpecsAndSteps();
    });
  }

  // Timer controls
  document.getElementById('timerStartBtn').addEventListener('click', toggleTimer);
  document.getElementById('timerResetBtn').addEventListener('click', resetTimer);

  // Cart drawer
  document.getElementById('cartToggleBtn').addEventListener('click', openCart);
  document.getElementById('cartCloseBtn').addEventListener('click', closeCart);
  document.getElementById('cartBackdrop').addEventListener('click', closeCart);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCart();
  });

  // Checkout demo
  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) return;
    const orderCode = 'KRS-' + Math.floor(1000 + Math.random() * 9000);
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const feedback = document.getElementById('checkoutFeedback');
    feedback.textContent = `Pesanan demo ${orderCode} (${formatRupiah(total)}) berhasil dicatat.`;
    cart = [];
    saveCart();
    renderCart();
    showToast(`Pesanan demo ${orderCode} dibuat.`);
  });

  // Subscription demo form
  const subForm = document.getElementById('subscriptionForm');
  const subFeedback = document.getElementById('subFeedback');
  subForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('subName').value.trim();
    const email = document.getElementById('subEmail').value.trim();
    const pkg = document.getElementById('subPackage').value;
    const grind = document.getElementById('subGrind').value;

    if (!name || !email || !email.includes('@')) {
      subFeedback.className = 'form-feedback is-error';
      subFeedback.textContent = 'Mohon lengkapi nama dan alamat email yang valid.';
      return;
    }

    const record = { name, email, pkg, grind, createdAt: new Date().toISOString() };
    try {
      localStorage.setItem(SUB_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Abaikan error storage
    }

    subFeedback.className = 'form-feedback is-success';
    subFeedback.textContent = `Terima kasih, ${name}! Permintaan demo ${pkg} (${grind}) tersimpan.`;
    subForm.reset();
    showToast('Permintaan langganan demo tersimpan.');
  });

  // Mobile nav toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  mobileBtn.addEventListener('click', () => {
    const isExpanded = mobileBtn.getAttribute('aria-expanded') === 'true';
    mobileBtn.setAttribute('aria-expanded', String(!isExpanded));
    mobileNav.hidden = isExpanded;
  });
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileBtn.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    });
  });
});
