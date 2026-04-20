# AI Demo Ecommerce – Agent Guide

## Project Overview

React 19 + TypeScript client-side ecommerce demo built for **live workshop coding** (90 min, intermediate audience). The app has intentionally non-functional features that are wired up during the workshop.

## Tech Stack

| Layer          | Technology                                      |
| -------------- | ------------------------------------------------ |
| Framework      | React 19, TypeScript 6                           |
| State          | Redux Toolkit 2 (`@reduxjs/toolkit`, `react-redux`) |
| Routing        | React Router DOM 7 (outlet pattern)              |
| Styling        | Tailwind CSS 4 (Vite plugin, custom CSS vars)    |
| Bundler        | Vite 8                                           |
| Testing        | Vitest 4, Testing Library (React), jsdom         |
| Linting        | ESLint 9 (flat config), typescript-eslint        |
| Package Manager| Yarn                                             |

## Commands

```bash
yarn dev            # Start Vite dev server with HMR
yarn build          # TypeScript check + production build → dist/
yarn test           # Run Vitest once
yarn test:watch     # Vitest in watch mode
yarn typecheck      # tsc --noEmit against tsconfig.app.json
yarn lint           # ESLint flat config check
yarn preview        # Serve production build locally
```

## Project Structure

```
src/
├── app/              # Redux store & typed hooks (useAppDispatch, useAppSelector)
├── components/       # Reusable UI: AppLayout, CartSummary, FilterBar, Pagination, ProductCard
├── data/             # Static product catalog (12 products), coupon rules, category options
├── features/         # Redux slices: cart, coupons, products
├── pages/            # Route pages: Home, Product, Cart, Checkout, OrderConfirmation
├── types/            # Shared TypeScript interfaces (Product, CartItem, CouponRule, CheckoutForm)
├── utils/            # Helpers (formatCurrency)
├── test/             # Test setup (imports @testing-library/jest-dom)
└── __tests__/        # Unit tests (cartSlice, productFiltering)
```

## Routes

| Path                  | Page                   |
| --------------------- | ---------------------- |
| `/`                   | HomePage               |
| `/product/:productId` | ProductPage            |
| `/cart`               | CartPage               |
| `/checkout`           | CheckoutPage           |
| `/order-confirmation` | OrderConfirmationPage  |
| `*`                   | Redirect → `/`         |

## Redux Store Shape

```
{
  products: { searchTerm, category, sortBy, page, pageSize }
  cart:     { items: CartItem[] }
  coupons:  { appliedCode, discountPercent, error }
}
```

### Key Slices & Selectors

- **cartSlice** — `addToCart`, `removeFromCart`, `updateQuantity`, `clearCart`; selectors: `selectCartLineItems`, `selectCartCount`, `selectCartSubtotal`
- **productsSlice** — `setSearchTerm`, `setCategory`, `setSortBy`, `setPage`; selectors: `selectFilteredProducts`, `selectPagedProducts`
- **couponsSlice** — `applyCoupon`, `clearCoupon`; validates against `couponRules` (`SAVE10`, `FLASH15`, `DEMO20`)

## Data Conventions

- **Prices are in cents** (e.g., `349000` = $3,490). Use `formatCurrency()` from `src/utils/format.ts` for display.
- **Product IDs** follow pattern `p-1XX` (e.g., `p-101`).
- **Categories**: `audio`, `wearables`, `gaming`, `accessories`, `productivity`.
- Product catalog is static JSON — no API calls.

## Styling Conventions

- Tailwind CSS 4 with custom CSS variables defined in `src/index.css`.
- Brand color: `--brand: #ea580c` (orange). Surface: `--bg-surface: #fffdfa`.
- Fonts: **Manrope** (body), **Space Grotesk** (headings) via Google Fonts.
- Common patterns: `rounded-xl`/`rounded-3xl`, responsive grid (`sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`).

## Testing Patterns

- **Framework**: Vitest with jsdom environment, globals enabled.
- **Setup**: `src/test/setup.ts` imports `@testing-library/jest-dom`.
- **Reducer tests**: Import reducer + actions, dispatch sequentially, assert state.
- **Selector tests**: Build a mock `RootState`, call selector, assert output.
- **File location**: Place tests in `src/__tests__/`.
- **No mocking of store needed** for pure reducer/selector tests — use `cartReducer(state, action)` directly.

## Intentionally Incomplete Features (Workshop Exercises)

These features exist in the UI but are **not wired up** — they are meant to be implemented live:

1. **Add-to-cart buttons** — buttons exist on ProductCard and ProductPage but don't dispatch `addToCart`.
2. **FilterBar → Redux** — local `useState` in HomePage, not connected to Redux dispatch (`setSearchTerm`, `setCategory`, `setSortBy`).
3. **Coupon apply/clear** — buttons in CartSummary are disabled; logic exists in `couponsSlice` but is not connected.

## Code Style

- Use typed hooks (`useAppDispatch`, `useAppSelector`) instead of raw `useDispatch`/`useSelector`.
- Prefer `createSelector` for derived/computed state (memoized selectors).
- Functional components only; no class components.
- Named exports for components, slices, and selectors.
- ESLint enforces: React hooks rules, React Refresh compatibility, TypeScript recommended rules.

## Common Pitfalls

- Prices are cents — don't divide by 100 manually; use `formatCurrency()`.
- `updateQuantity` enforces `min: 1` — setting quantity to 0 won't remove items; use `removeFromCart` instead.
- CheckoutPage replaces history on submit (`navigate(..., { replace: true })`), so the back button won't return to checkout.
- `selectPagedProducts` returns `{ items, totalItems, totalPages, page, pageSize }`, not a flat array.
