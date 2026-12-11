# Phlowers — Shubhaarambh

Scheduled daily morning flower and pooja bloom delivery storefront for the Indian market (`₹` INR), featuring a 6-month multi-month delivery scheduler, Hindu Panchangam & Indian festival highlights, contextual Karthika Masam flower recommendations, and a decoupled repository service layer ready for database integration.

## Prerequisites

- **Node.js** `v18+` (recommended `v20+`) and **npm** `v9+` (or **Bun**)

## Running Locally

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

   The app runs on **`http://localhost:3000`** (bound to `0.0.0.0:3000`).

3. **Type-check the codebase**

   ```bash
   npm run lint
   ```

## Building & Previewing Production Bundle

1. **Create the production build**

   ```bash
   npm run build
   ```

   This bundles the app into `dist/` and copies `src/assets/` into `dist/src/assets/` so all product and cultural photography resolves cleanly.

2. **Preview the production build locally**

   ```bash
   npm run preview
   ```

## Deploying to a Host Environment

Phlowers builds to a static Single-Page Application (`dist/`) and can be deployed to any static or cloud host:

- **Vercel / Netlify / Cloudflare Pages**
  - **Build command:** `npm run build`
  - **Output directory:** `dist`
  - **SPA routing:** Ensure unknown routes rewrite to `/index.html` (handled automatically by most static platforms or via a `_redirects` / `vercel.json` rule if custom path routing is added later).
- **Nginx / Caddy / Static Web Server**
  - Upload or mount the generated `dist/` folder as the web root and configure `try_files $uri /index.html;`.
- **Docker / Cloud Run (Static Container)**
  - Run `npm ci && npm run build` in a Node build stage and serve `dist/` on port `3000` (or `8080`) using a lightweight static server such as `npx serve -s dist -l 3000`.

## Environment Notes

- Copy `.env.example` to `.env` if deploying in an environment that injects `APP_URL` or future API endpoints. No external API keys are required to run the storefront locally—products, Panchangam observances, demo customer profiles, cart state, and order history run locally via `src/data/`, `src/user/`, and browser `localStorage`.
- Set `DISABLE_HMR=true` only in headless or automated environments where file-watching HMR should be turned off.

## Project Structure & Future Database Integration

- `src/data/product.json` — Product catalog (`productId`, regional/English aliases, pricing, festival/masam/tithi tags)
- `src/data/panchangam.json` — Ekadashi, Purnima, Amavasya, Karthika Masam, and Indian festival dates
- `src/user/userData.json` — Seeded customer session, delivery preferences, favorites, and order snapshots (`userId`, `orderId`, `deliveryDates[]`)
- `src/services/` — Repository adapters (`productService.js`, `userService.js`, `orderService.js`) that abstract data fetching and persistence; swap these methods to REST/GraphQL or database queries (PostgreSQL, MongoDB, Firebase) without modifying UI components
- `src/components/ScheduleModal.tsx` & `src/components/ContextualSuggestionCard.tsx` — 6-month arrow calendar, multi-month date selector, and live `+ / -` Panchangam flower recommendations
