# Vitest + Testing Library for Redux Apps

A focused testing skill for React + Redux Toolkit web apps using Vitest and Testing Library. Emphasizes behavior-driven tests for reducers, selectors, and UI interactions in this ecommerce project.

## When to Use This Skill

Use this skill when:

- Adding or changing Redux reducer behavior
- Updating memoized selectors or filtering/pagination logic
- Wiring UI controls to dispatch Redux actions
- Testing cart, coupon, and product filtering outcomes
- Preventing regressions during workshop live-coding steps

## Repository Context

- Test runner: Vitest (`yarn test`)
- React test utilities: Testing Library
- Global setup: `src/test/setup.ts`
- Existing test location: `src/__tests__/`

## Test Strategy

1. Test pure logic first:

- Reducers (`cartSlice`, `couponsSlice`, `productsSlice`)
- Selectors (`selectFilteredProducts`, `selectPagedProducts`, cart totals)

2. Test critical UI interactions:

- Add to cart from product card/page
- Filter bar updates shown products
- Coupon apply and clear effects on summary totals

3. Prefer minimal mocks:

- Avoid mocking Redux internals.
- Use real reducers and plain actions in reducer tests.
- Build small `RootState` fixtures for selector tests.

## Patterns

### Reducer Test Pattern

```ts
import cartReducer, {
  addToCart,
  updateQuantity,
} from "../features/cart/cartSlice";

it("adds a new line item", () => {
  const state = cartReducer(
    undefined,
    addToCart({ productId: "p-101", quantity: 1 }),
  );
  expect(state.items).toHaveLength(1);
  expect(state.items[0]).toMatchObject({ productId: "p-101", quantity: 1 });
});

it("updates quantity with a floor of 1", () => {
  let state = cartReducer(
    undefined,
    addToCart({ productId: "p-101", quantity: 1 }),
  );
  state = cartReducer(
    state,
    updateQuantity({ productId: "p-101", quantity: 0 }),
  );
  expect(state.items[0].quantity).toBe(1);
});
```

### Selector Test Pattern

```ts
import { selectPagedProducts } from "../features/products/productsSlice";

it("returns paged products and metadata", () => {
  const mockState = {
    products: {
      searchTerm: "",
      category: "all",
      sortBy: "featured",
      page: 1,
      pageSize: 8,
    },
    cart: { items: [] },
    coupons: { appliedCode: null, discountPercent: 0, error: null },
  } as const;

  const result = selectPagedProducts(mockState as never);
  expect(Array.isArray(result.items)).toBe(true);
  expect(result.page).toBe(1);
  expect(result.totalPages).toBeGreaterThanOrEqual(1);
});
```

### UI Interaction Pattern

- Render with providers (Redux + Router when needed).
- Use role-based queries first (`getByRole`, `findByRole`).
- Interact with `userEvent` style behavior.
- Assert user-visible outcomes instead of internal calls where possible.

## Quality Gates

- New behavior includes at least one direct test
- Modified reducers/selectors have updated expectations
- Edge cases covered: empty states, invalid coupon, quantity minimum
- Tests remain deterministic (no hidden timing dependencies)

## Common Mistakes To Avoid

- Over-mocking component dependencies and losing confidence
- Asserting implementation details (specific hook call counts, internal state)
- Ignoring pagination metadata assertions
- Mixing cents and dollars in expectations

## More Details

For deeper guidance on advanced testing patterns such as module mocking, context injection, fake timers, and async flows, refer to:

- [Jest React Native Testing](../jest-react-testing/SKILL.md)

Note: this project uses Vitest for execution, but the testing philosophy and many behavioral testing patterns in that guide are still useful references.
