# Trackbound

An open-source 3D cooperative endless runner built with Three.js and TypeScript.

## 0.1.0 — Foundation Release candidate

Local co-op for 1–4 players, city districts, trains, obstacles, coins, shields, magnets and persistent settings.

| Player | Controls (left/right/jump/slide) |
|---|---|
| 1 | A/D/W/S |
| 2 | Left/Right/Up/Down |
| 3 | J/L/I/K |
| 4 | F/H/T/G |

## Run locally

```sh
npm install
npm run dev
```

## Validate

```sh
npm run build
npx playwright install chromium
npm test
```

## Deployment

Enable GitHub Pages with GitHub Actions as the source, then run Deploy Pages. Online multiplayer is not implemented yet.
