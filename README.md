# CapstoneCodeMei — Monorepo (Client + Server)

This repo contains:
- `client/`: React app (Vite)
- `server/`: Node/Express API

## Prerequisites
- Node.js 18+ (recommended: latest LTS)
- npm 9+
## Ports
- Server: http://localhost:3001
- Client: http://localhost:5173

## Quick start (run both)
From repo root:

```bash
npm install
npm run dev
```

- Client runs on `5173`
- Server runs on `3001`
- Client proxies `/health` to the server (see `client/vite.config.js`)

## Run server only
```bash
cd server
npm install
npm run dev
```

Health check:

```bash
curl http://localhost:3001/health
```

## Run client only
```bash
cd client
npm install
npm run dev
```

Open:
- http://localhost:5173

## Lint / Format (optional)
```bash
npm run lint
npm run format
```
