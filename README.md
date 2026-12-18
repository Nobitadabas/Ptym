# SettleSense AI

**Every sale. Accounted for. Every exception. Investigated.**

SettleSense AI is a frontend-only financial intelligence prototype for the Paytm Build for India AI Hackathon. It demonstrates merchant settlement dashboards, exception review, reporting, and workspace preferences using fictional UrbanKart Retail data.

> **Prototype disclosure:** All data is fictional. AI interactions are simulated. No live payment providers, bank accounts, authentication, backend services, or financial processing are connected.

## Run locally

Requirements: Node.js and npm.

```sh
npm install
npm run dev
```

## Validate and build

```sh
npm run build
```

The static production bundle is generated in `dist/`. Deploy that directory with any static hosting provider that supports single-page application rewrites to `index.html`.

## Demo routes

- `/` — Overview
- `/transactions` — Transaction list and detail preview
- `/reconciliation` — Daily reconciliation
- `/investigation` — Simulated exception investigation
- `/settlement-intelligence` — Settlement analytics
- `/cases` — Sample case list
- `/assistant` — Scripted assistant demo
- `/reports` — Report previews and fictional CSV downloads
- `/settings` — Business profile, provider previews, notifications, and preferences

## Technology

React, TypeScript, Vite, Tailwind CSS, React Router, Recharts, and Lucide.
