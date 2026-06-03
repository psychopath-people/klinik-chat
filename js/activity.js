/* ── activity.js — Auto-scrolling live activity log ── */

const logEntries = [
  { icon: '🤖', text: 'Bot jawab tanya harga dari 0857-xxxx-4421', time: '10:23' },
  { icon: '📅', text: 'Booking baru: Kak Mega — Facial Glow', time: '10:25' },
  { icon: '📊', text: 'Data customer disimpan ke Google Sheets', time: '10:28' },
  { icon: '🔔', text: 'Reminder H-1 terkirim ke Kak Aisyah', time: '10:30' },
  { icon: '🤖', text: 'Bot jawab tanya lokasi dari 0812-xxxx-7788', time: '10:33' },
  { icon: '📨', text: 'Follow-up 30 hari terkirim ke Kak Sari', time: '10:35' },
  { icon: '📅', text: 'Booking baru: Kak Putri — Chemical Peeling', time: '10:38' },
  { icon: '⭐', text: 'Review baru Google Maps dari Kak Rina ⭐⭐⭐⭐⭐', time: '10:40' },
  { icon: '📋', text: 'After-care instructions terkirim ke Kak Dina', time: '10:43' },
  { icon: '🤖', text: 'Bot jawab tanya promo dari 0878-xxxx-9912', time: '10:45' },
];

const logFeed = document.getElementById('logFeed');
const totalCount = document.getElementById('totalCount');

let currentIndex = 0;
let totalActions = 47;

function addLogItem(entry) {
  const item = document.createElement('div');
  item.className = 'log-item';
  item.innerHTML = `
    <span class="log-icon">${entry.icon}</span>
    <div class="log-body">
      <div class="log-text">${entry.text}</div>
      <div class="log-time">${entry.time} WIB</div>
    </div>
  `;

  // Insert at top
  logFeed.insertBefore(item, logFeed.firstChild);

  // Keep max 10 items
  while (logFeed.children.length > 10) {
    logFeed.removeChild(logFeed.lastChild);
  }

  totalActions++;
  totalCount.textContent = totalActions;
}

// Seed initial entries (show 5 first)
document.addEventListener('DOMContentLoaded', () => {
  const initial = logEntries.slice(0, 5).reverse();
  initial.forEach(entry => addLogItem(entry));
  currentIndex = 5;

  // Auto-add new entry every 3 seconds
  setInterval(() => {
    const entry = logEntries[currentIndex % logEntries.length];

    // Update time to "now-ish"
    const now = new Date();
    const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false });

    addLogItem({ ...entry, time: timeStr });
    currentIndex++;
  }, 3000);
});
