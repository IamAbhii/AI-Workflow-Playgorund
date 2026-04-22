# Ecommerce Pricing and Coupon Rules

A domain skill for implementing and validating ecommerce pricing logic in a cents-based catalog. Covers cart subtotal math, coupon rule validation, discount calculation, and total derivation.

## When to Use This Skill

Use this skill when:

- Implementing or refactoring cart totals
- Adding coupon apply and clear behavior
- Validating discount percentages and code matching
- Fixing mismatches between displayed totals and state totals
- Extending promotion logic in reducer or selector layers

## Repository Context

- Product prices are stored in cents
- Currency display must use `formatCurrency` from `src/utils/format.ts`
- Coupon logic is managed by `src/features/coupons/couponsSlice.ts`
- Coupon definitions live in `src/data/catalog.ts` and product data sources

## Pricing Rules

1. Store and compute all money in integer cents.
2. Subtotal is sum of `linePriceCents * quantity`.
3. Discount is derived from active coupon percent against subtotal.
4. Total is `max(subtotal - discount, 0)`.
5. Formatting for UI happens at the edge only (render layer).

## Coupon Rules

- Normalize coupon input before validation (trim, uppercase).
- Accept only known codes from configured rule list.
- Clear previous error on successful apply.
- On invalid code, preserve cart and set user-facing error.
- Clearing coupon resets applied code, discount percent, and error state.

## Implementation Pattern

1. Validate coupon code and map to rule.
2. Persist `appliedCode` and `discountPercent` in coupon state.
3. Compute discount in selector/cart summary path, not ad-hoc in multiple components.
4. Keep coupon derivation deterministic and side-effect free.

## Edge Cases

- Empty cart with coupon present
- Coupon entered with extra spaces or lowercase
- Coupon removed after cart changes
- Large quantity values (integer safety for cents math)
- Prevent negative totals after discount

## Testing Requirements

- Reducer tests:
  - valid coupon apply
  - invalid coupon apply
  - coupon clear
- Selector or summary tests:
  - subtotal correctness with multiple lines
  - discount correctness by percent
  - total floor at zero
- UI tests:
  - error message visibility for invalid codes
  - displayed totals update after apply and clear

## Common Mistakes To Avoid

- Mixing dollars and cents inside reducers/selectors
- Rounding early instead of at display boundaries
- Computing totals in multiple components independently
- Letting invalid coupon attempts overwrite valid applied state without explicit intent
