/* ── Dark Mode ── */
function toggleDark() {
  const isDark = document.documentElement.hasAttribute('data-dark');
  if (isDark) {
    document.documentElement.removeAttribute('data-dark');
    document.getElementById('darkToggle').textContent = '🌙';
    localStorage.setItem('lecocoa-dark', '0');
  } else {
    document.documentElement.setAttribute('data-dark', '');
    document.getElementById('darkToggle').textContent = '☀️';
    localStorage.setItem('lecocoa-dark', '1');
  }
}

/* Restore saved dark mode preference */
if (localStorage.getItem('lecocoa-dark') === '1') {
  document.documentElement.setAttribute('data-dark', '');
  document.getElementById('darkToggle').textContent = '☀️';
}

/* ── Hero Slider ── */
let current = 0;
function go(n) {
  current = n;
  document.getElementById('slides').style.transform = 'translateX(-' + (n * 100) + '%)';
  document.querySelectorAll('#slider-dots button').forEach((d, i) => {
    d.className = i === n ? 'active' : '';
  });
}
setInterval(() => go((current + 1) % 3), 3500);

/* ── View More Products ── */
function showMore() {
  document.querySelectorAll('.card.hidden').forEach(c => c.classList.remove('hidden'));
  document.getElementById('viewMoreBtn').style.display = 'none';
}

/* ── Find Us Search ── */
function filterCards() {
  const q = document.getElementById('searchInput').value.toLowerCase().trim();
  document.querySelectorAll('.loc-card').forEach(card => {
    const city = card.dataset.city || '';
    const text = card.textContent.toLowerCase();
    card.style.display = (!q || city.includes(q) || text.includes(q)) ? 'block' : 'none';
  });
}