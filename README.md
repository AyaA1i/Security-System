# Security System Bundle Builder

A multi-step bundle builder for configuring a home security system. Built with React, TypeScript, Vite, Tailwind CSS v4, and shadcn/ui.

## Features

- **4-step accordion builder** — Choose cameras, plan, sensors, and accessories
- **Per-variant quantity tracking** — Products with color options track quantities separately per color
- **Live review panel** — Updates in real-time as selections change, with per-variant line items
- **localStorage persistence** — "Save my system for later" preserves the full configuration across sessions
- **Responsive layout** — Desktop column layout collapses gracefully down to mobile
- **Data-driven** — Product catalog loaded from a static JSON file at `public/data/security-system.json`

## Run

```bash
npm install
npm run dev
```

Open the URL printed by Vite (default http://localhost:5173).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run Oxlint |
| `npm run preview` | Preview production build |

## Data

The product catalog, plans, and shipping options are defined in `public/data/security-system.json`. Add or modify products there to extend the builder.

## Design decisions / tradeoffs

- Quantities for color-variant products use composite keys (`itemId:colorName`) in a flat `Record<string, number>`. This keeps state simple and avoids nested structures.
- The review panel renders each color variant with quantity > 0 as its own line, with separate steppers, keeping them in sync with the card steppers via shared state.
- Font files (Gilroy) are served from `public/assets/fonts/` for straightforward `@font-face` loading.
- No backend API — a static JSON file is the data source, as allowed by the spec.
