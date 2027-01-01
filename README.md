# FoodieHub

A clean, responsive, client-side gourmet food e-commerce web application built with React, TypeScript, Vite, Tailwind CSS, and `lucide-react`.

## Features

- **Editorial Storefront**: Sticky navbar with live search, category selector, favorites counter, and slide-over cart button displaying item count and subtotal.
- **12-Dish Seasonal Menu**: Multi-facet filtering by course category and dietary tags (`Vegetarian`, `Vegan`, `Gluten-Free`, `Spicy`), plus sorting by Featured, Price, Prep Time, and Rating.
- **Quick-View Customization**: Portion size selector, optional add-ons, special instructions, and live total calculation.
- **Slide-Over Cart Drawer**: Quantity steppers, item removal, free delivery progress bar ($45 threshold), promo code support (`WELCOME10` for 10% off), and itemized totals.
- **Two-Column Checkout & Live Order Tracker**: Delivery/pickup toggle, time slot selection, simulated card checkout, generated order ID, step-by-step live status tracker, and order history.
- **Local Persistence**: Cart, promo code, favorites, and order history persist automatically in `localStorage`.

## Local Setup

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

To type-check and build locally:

```bash
npm run lint
npm run build
```

## GitHub Pages Deployment

FoodieHub uses `HashRouter` from `react-router-dom` so client-side routes never 404 on GitHub Pages. `vite.config.ts` automatically sets `base: '/foodiehub/'` when building with `DEPLOY_ENV=gh-pages` or inside GitHub Actions (`GITHUB_ACTIONS=true`), while serving at `/` during local development and previews.

### Option 1: Automatic via GitHub Actions (Recommended)

1. Push this repository to GitHub with the default branch set to `main`.
2. In your repository settings, open **Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml` to build and publish `dist/`.

### Option 2: Manual via `gh-pages`

1. Update `"homepage"` in `package.json` with your GitHub username:
   ```json
   "homepage": "https://<your-username>.github.io/foodiehub"
   ```
2. Run:
   ```bash
   npm run deploy
   ```
   This runs `predeploy` (`DEPLOY_ENV=gh-pages npm run build`) and publishes `dist/` to the `gh-pages` branch.
