# ArkShiftJS

A browser rewrite of the original ArkShift Android game, built with TypeScript and Phaser.

## Stack

- TypeScript
- Phaser 3
- Vite

## Development

Requirements:

- Node.js 18+
- npm

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will print a local URL, typically `http://localhost:5173`.

## Production Build

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Current State

The project currently includes:

- a Phaser-based menu scene
- a playable breakout-style game loop
- paddle movement with keyboard and pointer input
- seven brick color/value tiers
- score and lives tracking

## Repository Notes

- `node_modules/` and `dist/` are intentionally ignored
- `package-lock.json` is committed so installs stay reproducible
