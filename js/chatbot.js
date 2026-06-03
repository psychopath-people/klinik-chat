/* ── chatbot.js — WhatsApp chat simulator ── */

const scenarios = {
  harga: {
    label: "💰 Harga",
    messages: [
      { from: "customer", text: "Harga facial berapa ya?", delay: 0 },
      {
        from: "bot",
        text: `Hai Kak! 😊 Berikut daftar harga treatment facial kami:\n\n✨ Facial Glow — Rp 250.000\n✨ Facial Acne — Rp 300.000\n✨ Chemical Peeling — Rp 350.000\n✨ Microneedling — Rp 500.000\n\nSemua termasuk konsultasi gratis dengan dokter. Mau booking jadwal? 👇\n🔗 BOOKING SEKARANG`,
        delay: 1500
      }
    ]
  },
  booking: {
    label: "📅 Booking",
    messages: [
      { from: "customer", text: "Mau booking facial glow dong", delay: 0 },
      {
        from: "bot",
        text: `Siap Kak! Facial Glow (Rp 250.000), pilih jadwal:\n\n📅 Besok, Rabu 4 Juni:\n  • 10:00 ✅  • 13:00 ✅  • 15:00 ✅\n📅 Kamis, 5 Juni:\n  • 09:00 ✅  • 11:00 ✅  • 14:00 ✅\n\nPilih jam berapa Kak? 😊`,
        delay: 1500
      },
      { from: "customer", text: "Besok jam 10 ya", delay: 3500 },
      {
        from: "bot",
        text: `Booking confirmed! ✅\n\n👤 Kak Dina\n💆 Facial Glow\n📅 Rabu, 4 Juni 2025 — 10:00 WIB\n📍 Glow Aesthetic Clinic, Jl. Raya Darmo 123\n\nKami kirim reminder H-1 ya. Sampai jumpa! 🙏`,
        delay: 5000
      }
    ]
  },
  jam: {
    label: "🕐 Jam Buka",
    messages: [
      { from: "customer", text: "Buka jam berapa?", delay: 0 },
      {
        from: "bot",
        text: `Hai Kak! Glow Aesthetic Clinic buka:\n\n🕐 Senin–Jumat: 09:00–20:00\n🕐 Sabtu: 09:00–17:00\n🕐 Minggu: 10:00–15:00\n\nMau booking treatment? 👇\n🔗 BOOKING SEKARANG`,
        delay: 1500
      }
    ]
  },
  reminder: {
    label: "🔔 Reminder H-1",
    messages: [
      {
        from: "bot",
        text: `Hai Kak Dina! 👋\nReminder jadwal treatment besok:\n\n💆 Facial Glow\n📅 Rabu, 4 Juni 2025 — 10:00 WIB\n📍 Glow Aesthetic Clinic\n\nBalas 1️⃣ KONFIRMASI atau 2️⃣ RESCHEDULE`,
        delay: 0
      },
      { from: "customer", text: "1", delay: 2500 },
      {
        from: "bot",
        text: "Jadwal terkonfirmasi ✅ Sampai jumpa besok Kak! 🙏",
        delay: 4000
      }
    ]
  },
  followup: {
    label: "📨 Follow-Up",
    messages: [
      {
        from: "bot",
        text: `Hai Kak Dina! 😊\nSudah 30 hari sejak Facial Glow terakhir.\nDokter rekomendasikan treatment tiap 4 minggu.\n\n🎁 PROMO pelanggan setia:\nFacial Glow Rp 250rb → Rp 199rb\n(hemat 51rb! Berlaku sampai akhir minggu ini)\n\nMau booking lagi? 😊\n🔗 BOOKING SEKARANG`,
        delay: 0
      }
    ]
  },
  lokasi: {
    label: "📍 Lokasi",
    messages: [
      { from: "customer", text: "Lokasinya di mana?", delay: 0 },
      {
        from: "bot",
        text: `📍 Jl. Raya Darmo No. 123, Surabaya\n(Sebelah Bank BCA Darmo, lantai 2)\n\n🗺️ Google Maps: [Buka Maps]\n\nParkir mobil & motor tersedia 😊`,
        delay: 1500
      }
    ]
  },
  promo: {
    label: "🎉 Promo",
    messages: [
      { from: "customer", text: "Ada promo apa bulan ini?", delay: 0 },
      {
        from: "bot",
        text: `Promo Juni 🎉\n\n1. Facial Glow Rp 199rb (normal 250rb)\n2. Paket Glowing (Facial+Serum) Rp 399rb\n3. Beli 3 Treatment Gratis 1\n4. First Timer Discount 20%\n\nBerlaku s/d 30 Juni.\nMau booking? 😊\n🔗 BOOKING SEKARANG`,
        delay: 1500
      }
    ]
  },
  konsultasi: {
    label: "💊 Konsultasi",
    messages: [
      { from: "customer", text: "Muka saya berjerawat, cocoknya treatment apa?", delay: 0 },
      {
        from: "bot",
        text: `Untuk jerawat, rekomendasi kami:\n\n🥇 Facial Acne (Rp 300rb)\n    Deep cleansing + extraction\n🥈 Chemical Peeling (Rp 350rb)\n    Angkat sel kulit mati\n🥉 Paket Acne Solution (Rp 750rb)\n    3x Facial + Serum\n\nMau konsultasi GRATIS dengan dokter? 😊`,
        delay: 1500
      }
    ]
  },
  reschedule: {
    label: "🔄 Reschedule",
    messages: [
      { from: "customer", text: "Mau reschedule booking saya", delay: 0 },
      {
        from: "bot",
        text: `Booking saat ini:\n💆 Facial Glow — Rabu 4 Juni — 10:00\n\nJadwal tersedia:\n📅 Kamis 5 Juni: 09:00 | 11:00 | 14:00\n📅 Jumat 6 Juni: 10:00 | 13:00 | 16:00\n\nMau pindah ke mana Kak?`,
        delay: 1500
      },
      { from: "customer", text: "Kamis jam 11", delay: 3500 },
      {
        from: "bot",
        text: `Reschedule berhasil! ✅\n📅 Kamis, 5 Juni — 11:00 WIB\n\nReminder baru dikirim H-1. Terima kasih Kak! 🙏`,
        delay: 5200
      }
    ]
  },
  aftercare: {
    label: "✨ After-Care",
    messages: [
      {
        from: "bot",
        text: `Hai Kak Dina! 😊\nTerima kasih treatment Facial Glow hari ini.\n\nAfter-care:\n🚫 Jangan cuci muka 6 jam\n☀️ Wajib sunscreen SPF 50+ besok pagi\n💧 Perbanyak minum air putih\n🚫 Hindari makeup 12 jam\n✅ Pakai moisturizer sebelum tidur\n\n⭐ Kasih review di Google Maps ya:\n🔗 REVIEW SEKARANG`,
        delay: 0
      }
    ]
  }
};

let currentAnimation = null;
let activeScenario = null;

const chatArea = document.getElementById('chatArea');
const chatEmpty = document.getElementById('chatEmpty');
const typingIndicator = document.getElementById('typingIndicator');

function clearChat() {
  // Remove all bubble-rows
  chatArea.querySelectorAll('.bubble-row').forEach(el => el.remove());
  typingIndicator.classList.remove('show');
  chatEmpty.style.display = 'flex';
}

function appendBubble(from, text) {
  chatEmpty.style.display = 'none';
  const row = document.createElement('div');
  row.className = `bubble-row ${from}`;

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;

  const time = document.createElement('span');
  time.className = 'bubble-time';
  time.textContent = nowTime();
  bubble.appendChild(time);

  row.appendChild(bubble);
  chatArea.insertBefore(row, typingIndicator);
  chatArea.scrollTop = chatArea.scrollHeight;
}

function showTyping() {
  chatEmpty.style.display = 'none';
  typingIndicator.classList.add('show');
  chatArea.scrollTop = chatArea.scrollHeight;
}

function hideTyping() {
  typingIndicator.classList.remove('show');
}

async function runScenario(scenarioKey) {
  if (currentAnimation) clearTimeout(currentAnimation);
  clearChat();
  activeScenario = scenarioKey;

  const msgs = scenarios[scenarioKey].messages;

  for (let i = 0; i < msgs.length; i++) {
    const msg = msgs[i];

    await new Promise(resolve => {
      currentAnimation = setTimeout(resolve, msg.delay);
    });

    if (activeScenario !== scenarioKey) return;

    if (msg.from === 'bot') {
      showTyping();
      await new Promise(resolve => {
        currentAnimation = setTimeout(resolve, 1200);
      });
      if (activeScenario !== scenarioKey) return;
      hideTyping();
    }

    appendBubble(msg.from, msg.text);
  }
}

// Scenario button clicks
document.querySelectorAll('.scenario-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.scenario-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    runScenario(btn.dataset.scenario);
  });
});

// Auto-run first scenario on load
window.addEventListener('DOMContentLoaded', () => {
  const firstBtn = document.querySelector('.scenario-btn');
  if (firstBtn) {
    firstBtn.classList.add('active');
    setTimeout(() => runScenario('harga'), 600);
  }
});
