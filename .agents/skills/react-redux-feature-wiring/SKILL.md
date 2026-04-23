# React Redux Feature Wiring

A practical skill for wiring React UI interactions to Redux Toolkit state in this ecommerce workshop app. Focuses on typed hooks, action dispatching, selectors, and predictable UI behavior.

## When to Use This Skill

Use this skill when:

- Connecting buttons and form controls to Redux actions
- Replacing local UI state with global state from slices
- Wiring product listing controls (search, category, sort, pagination)
- Wiring add-to-cart flows from cards and product details pages
- Integrating coupon apply and clear interactions with cart summary UI
- Refactoring components to consume selectors instead of ad-hoc calculations

## Repository Context

- Use `useAppDispatch` and `useAppSelector` from `src/app/hooks.ts`
- Use actions and selectors from:
  - `src/features/products/productsSlice.ts`
  - `src/features/cart/cartSlice.ts`
  - `src/features/coupons/couponsSlice.ts`
- Keep route pages in `src/pages` thin; push reusable display logic into `src/components`

## Wiring Checklist

1. Identify the event source (button click, input change, select change).
2. Import typed hooks and target actions.
3. Dispatch action with a minimal, validated payload.
4. Read state via selectors, not raw state shape where possible.
5. Remove duplicate local state once Redux is the source of truth.
6. Handle disabled/loading/empty states explicitly.
7. Verify behavior with a focused component test or reducer/selector test.

## Recommended Patterns

### Pattern: Wire Add-To-Cart

- Trigger from `ProductCard` and `ProductPage`.
- Dispatch `addToCart({ productId, quantity })`.
- Keep quantity guarded to minimum of 1 before dispatch.

Example:

```tsx
import { addToCart } from "../features/cart/cartSlice";
import { useAppDispatch } from "../app/hooks";

const dispatch = useAppDispatch();

const handleAddToCart = () => {
  dispatch(addToCart({ productId: product.id, quantity: 1 }));
};
```

### Pattern: Wire Filter Bar To Products Slice

- Search input -> `setSearchTerm`
- Category select -> `setCategory`
- Sort select -> `setSortBy`
- Reset page to 1 when changing search/category/sort if not already handled in reducer.

### Pattern: Use Selector Outputs In Page Components

- Prefer `selectPagedProducts` output object for list rendering and pagination metadata.
- Avoid recomputing filtered lists in components.

## Common Mistakes To Avoid

- Using `useDispatch` or `useSelector` directly instead of typed hooks
- Duplicating derived calculations in components that already exist in selectors
- Passing display values (formatted prices) into actions instead of canonical values
- Updating local state and Redux state for the same data source
- Forgetting to clear coupon state when cart semantics require it
- Importing `redux-persist` storage from CommonJS path (`redux-persist/lib/storage`) in a Vite project — use the ESM path (`redux-persist/es/storage`) instead, or `storage.getItem is not a function` errors will occur at runtime

## Definition of Done

- User interactions trigger expected actions
- UI reflects Redux state consistently after each interaction
- Components do not retain stale local duplicates of Redux data
- At least one test covers each newly wired critical path
