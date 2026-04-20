# AI Demo Ecommerce (React + TypeScript)

Client-side ecommerce demo project for live workshop coding.

## Stack

- React 19 + TypeScript
- Vite
- React Router
- Redux Toolkit + React Redux
- Tailwind CSS v4
- Vitest + React Testing Library

## Baseline Features Implemented

- Product listing and product details page
- Cart and checkout page structure for demo flow
- Add to cart button is visible but intentionally non-functional
- Search, category filters, and sort controls are visible but intentionally non-functional
- Coupon input is visible in cart but intentionally non-functional
- Guest checkout flow and order confirmation page

## Workshop-Friendly Structure

- `src/pages`: Route-level pages
- `src/components`: Reusable UI
- `src/features`: Redux slices and selectors
- `src/data`: Static product catalog
- `src/types`: Shared domain types
- `src/__tests__`: Focused reducer/selector tests

## Scripts

- `yarn dev`: Start dev server
- `yarn build`: Typecheck + production build
- `yarn test`: Run tests once
- `yarn test:watch`: Run tests in watch mode
- `yarn typecheck`: Run TypeScript checks

## Live Coding Add-On Ideas

- Enable add-to-cart behavior and cart state updates
- Wire search, category, and sort controls to filtering logic
- Activate coupon apply/clear logic and discount totals
- Implement wishlist feature end-to-end
- Add localStorage persistence and expand test coverage
