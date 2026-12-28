# Solvix NetPulse

> **Real-Time Network Diagnostics, Security Auditing & IPv4 Subnet Suite**  
> Engineered for **SOLVIX FORGE SOLUTIONS** (Kollam, Kerala, India)

![Next.js](https://img.shields.io/badge/Next.js-15.5-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?logo=tailwindcss&logoColor=white)
![Zero Database](https://img.shields.io/badge/Database-Zero_Setup-10B981)

**Solvix NetPulse** is a full-stack, zero-database networking toolkit built with Next.js App Router and native Node.js networking primitives (`node:dns`, `node:tls`, `node:net`, and `fetch`). It runs live server-side network diagnostics from a dark, responsive dashboard and deploys to Vercel in one click.

---

## Key Capabilities

| Module | Endpoint | Underlying Engine | What It Checks |
| :--- | :--- | :--- | :--- |
| **DNS Record Resolver** | `GET /api/network/dns` | `node:dns/promises` | `A`, `AAAA`, `MX`, `TXT`, `NS`, `CNAME` records + query latency (`ms`) |
| **TLS / SSL Inspector** | `GET /api/network/ssl` | `node:tls` | Peer certificate issuer, subject, TLS protocol version, and days until expiry |
| **HTTP Latency & Security** | `GET /api/network/headers` | Native `fetch` + timing | Status code, TTFB latency (`ms`), `HSTS`, `CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` + `/100` score |
| **TCP Port Prober** | `GET /api/network/port-check` | `node:net` | Parallel TCP socket reachability & latency on ports `22, 80, 443, 3306, 5432, 8080` |
| **IPv4 CIDR Calculator** | `GET /api/network/subnet` | Pure bitwise math | Network, broadcast, netmask, wildcard mask, total & usable host ranges |

---

## Built-In Security (SSRF Protection)

All host/URL inputs pass through `src/lib/validators.ts` before any outbound DNS, TLS, TCP, or HTTP probe runs:
- Blocks `localhost` and loopback (`127.0.0.0/8`)
- Blocks private RFC 1918 ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`)
- Blocks link-local / cloud metadata IPs (`169.254.0.0/16`, `0.0.0.0/8`)

---

## Project Architecture

```text
src/
├── app/
│   ├── api/network/
│   │   ├── dns/route.ts          # DNS record resolver API
│   │   ├── headers/route.ts      # HTTP TTFB & security headers API
│   │   ├── port-check/route.ts   # TCP port reachability API
│   │   ├── ssl/route.ts          # TLS certificate inspector API
│   │   └── subnet/route.ts       # IPv4 CIDR math API
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                  # Main NetPulse dashboard
├── components/network/
│   ├── DnsLookupCard.tsx
│   ├── HttpLatencyCard.tsx
│   ├── NetworkOverview.tsx
│   ├── PortProbeCard.tsx
│   ├── SslInspectorCard.tsx
│   └── SubnetCalcCard.tsx
├── lib/
│   ├── cidr.ts                   # Bitwise IPv4 subnet calculations
│   ├── dnsClient.ts              # node:dns/promises wrapper
│   ├── httpProbe.ts              # HTTP timing & security header scorer
│   ├── portProbe.ts              # node:net parallel port prober
│   ├── tlsInspector.ts           # node:tls certificate parser
│   └── validators.ts             # Hostname/URL sanitizer & SSRF guard
└── types/
    └── network.ts                # Shared TypeScript interfaces
```

---

## API Usage Examples (`cURL`)

```bash
# 1. Resolve MX records
curl "http://localhost:3000/api/network/dns?domain=github.com&type=MX"

# 2. Inspect TLS certificate
curl "http://localhost:3000/api/network/ssl?host=github.com"

# 3. Audit HTTP security headers & latency
curl "http://localhost:3000/api/network/headers?url=https://vercel.com"

# 4. Probe common TCP ports
curl "http://localhost:3000/api/network/port-check?host=cloudflare.com"

# 5. Calculate IPv4 CIDR subnet
curl "http://localhost:3000/api/network/subnet?cidr=192.168.10.0/24"
```

---

## Quick Start (Local & Vercel)

### Local Development
```bash
git clone https://github.com/aam240186-ctrl/Solvix-net-pulse-.git
cd Solvix-net-pulse-
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

### Production Build & Typecheck
```bash
npm run typecheck
npm run build
npm start
```

### Deploy on Vercel
Import the repository in Vercel — **no environment variables or database setup required**.
