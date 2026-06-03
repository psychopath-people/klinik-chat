/* ── automation.js — Savings calculator + toggle ── */

document.addEventListener('DOMContentLoaded', () => {
  const slider = document.getElementById('savingsSlider');
  const sliderVal = document.getElementById('sliderVal');
  const savHours = document.getElementById('savHours');
  const savMoney = document.getElementById('savMoney');

  function updateSavings(jamPerHari) {
    const jamPerBulan = jamPerHari * 26;
    // Gaji admin Surabaya ~Rp 2.5jt/bulan = Rp 312.500/hari (8 jam kerja)
    const gajiPerJam = 2_500_000 / 26 / 8;
    const gajiHemat = Math.round(jamPerBulan * gajiPerJam / 1000) * 1000;

    sliderVal.textContent = `${jamPerHari} jam`;
    savHours.textContent = jamPerBulan;
    savMoney.textContent = formatShort(gajiHemat);

    // Update slider gradient
    const pct = ((jamPerHari - 1) / 7) * 100;
    slider.style.background = `linear-gradient(90deg, var(--rose-500) ${pct}%, var(--rose-100) ${pct}%)`;
  }

  slider.addEventListener('input', () => updateSavings(parseInt(slider.value)));
  updateSavings(parseInt(slider.value));

  // Toggle switches
  document.querySelectorAll('.toggle-switch').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const isOn = toggle.dataset.on === 'true';
      toggle.dataset.on = isOn ? 'false' : 'true';
      toggle.classList.toggle('off', isOn);

      const card = toggle.closest('.automation-card');
      const badge = card.querySelector('.badge-aktif');
      if (isOn) {
        badge.textContent = '○ NONAKTIF';
        badge.style.background = 'rgba(120,113,108,0.10)';
        badge.style.color = 'var(--neutral-500)';
      } else {
        badge.textContent = '● AKTIF';
        badge.style.background = '';
        badge.style.color = '';
      }
    });
  });
});
