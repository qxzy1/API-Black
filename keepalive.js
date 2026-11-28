// keepalive.js – odpal na kompie albo na UptimeRobot
const ENDPOINTS = [
  'https://ddos-1.onrender.com/health',
  'https://ddos-2.onrender.com/health',
  // ... dodaj wszystkie 10
];

async function ping(u) {
  try { await fetch(u); console.log(`💓 ${u}`); }
  catch { console.log(`💤 ${u} sleep`); }
}

setInterval(() => ENDPOINTS.forEach(ping), 10 * 60 * 1000);
ENDPOINTS.forEach(ping);