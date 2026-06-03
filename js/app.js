/* ── app.js — Shared utilities ── */

// Format angka ke Rupiah
function formatRupiah(angka) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(angka);
}

// Format angka singkat (1.2jt, 850rb)
function formatShort(angka) {
  if (angka >= 1_000_000) return (angka / 1_000_000).toFixed(1).replace('.0','') + 'jt';
  if (angka >= 1_000) return Math.round(angka / 1_000) + 'rb';
  return angka.toString();
}

// Count-up animation
function countUp(el, target, durationMs = 1000) {
  const start = performance.now();
  const startVal = 0;
  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / durationMs, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = Math.round(startVal + (target - startVal) * eased);
    el.textContent = current;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// Timestamp WA format (HH:MM)
function nowTime() {
  return new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false });
}

// Set active nav item based on current page
function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    const href = item.getAttribute('href') || '';
    if (href === page || (page === '' && href === 'index.html')) {
      item.classList.add('active');
    }
  });
}

document.addEventListener('DOMContentLoaded', setActiveNav);
