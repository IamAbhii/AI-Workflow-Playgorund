# Jest React Native Testing

A comprehensive skill for testing React Native components, hooks, selectors, and utilities using Jest with the React Native preset. Covers unit testing patterns, mocking, async testing, custom hooks, and React Query integration.

## When to Use This Skill

Use this skill when:

- Writing unit tests for React Native components, hooks, or utilities
- Setting up or configuring Jest for React Native projects
- Testing selectors and pure functions that transform data
- Mocking modules, context providers, or injected dependencies
- Testing React Query queries and mutations (pessimistic updates)
- Testing asynchronous operations (API calls, timers, promises)
- Testing custom React hooks with `renderHook`
- Debugging failing tests or improving test coverage
- Following testing best practices for React Native libraries

## Core Concepts

### Testing Philosophy

- **Test behavior, not implementation**: Write tests that verify what the component does, not how it does it
- **Pure functions first**: Selectors and utilities are easiest to test — prioritize these
- **Avoid testing implementation details**: Don't test internal state or private methods
- **Maintainable tests**: Tests should break when behavior changes, not when code is refactored
- **Confidence over coverage**: Focus on tests that give confidence in critical paths

### Key Testing Concepts

1. **Selectors**: Pure function tests with fixture data
2. **Hooks**: Testing with `renderHook` and `act`
3. **Mocking**: Replacing dependencies with controlled test doubles
4. **Async Testing**: Testing components with asynchronous operations
5. **Fixtures**: Factory functions that produce consistent test data

## Jest Configuration

### React Native Preset

Jest configuration (inline in `package.json`):

```json
{
  "jest": {
    "preset": "react-native",
    "modulePathIgnorePatterns": [
      "<rootDir>/example/node_modules",
      "<rootDir>/lib/"
    ]
  }
}
```

Key points:

- Uses `react-native` preset (handles JSX transform, native module mocks)
- Excludes `example/node_modules` and `lib/` build output
- Tests are co-located in `__tests__/` directories next to source files

### Test File Naming

```
src/
  state/api/selectors/
    selectItem.ts
    __tests__/
      selectItem.test.ts      # ✓ co-located test
  hooks/
    useToast.ts
    __tests__/
      useToast.test.ts        # ✓ co-located test
  utils/
    barcode.ts
    __tests__/
      barcode.test.ts         # ✓ co-located test
```

## Testing Selectors (Pure Functions)

Selectors are the most common and straightforward tests in this project. They are pure functions typed as `Selector<R> = (d?: ShoppingTrip) => R`.

### Basic Selector Test

```typescript
import { getMockItem, getMockStore } from "../../../../__mocks__";
import { MISSING } from "../../../types";
import { selectCategoriesByStatus } from "../selectCategoriesByStatus";

const store = getMockStore({
  categories: [
    { key: "category1", name: "test1" },
    { key: "category2", name: "test2" },
  ],
  items: [
    getMockItem({ categoryKey: "category1" }),
    getMockItem({ categoryKey: "category2", picked: 1 }),
  ],
});

describe("selectCategoriesByStatus", () => {
  it('Returns all categories with "todo" items', () => {
    const result = selectCategoriesByStatus("todo")(store);
    expect(result.length).toBe(1);
    expect(result[0]).toBe("category1");
  });

  it('Returns all categories with "picked" items', () => {
    const result = selectCategoriesByStatus("picked")(store);
    expect(result.length).toBe(1);
    expect(result[0]).toBe("category2");
  });
});
```

### Selector Test with Edge Cases

```typescript
import { getMockItem, getMockStore } from "../../../../__mocks__";
import { selectItem } from "../selectItem";

describe("selectItem", () => {
  it("returns the item when it exists", () => {
    const store = getMockStore({
      items: [getMockItem({ id: "item-1", name: "Apple" })],
    });

    const result = selectItem("item-1")(store);
    expect(result?.name).toBe("Apple");
  });

  it("returns undefined when item does not exist", () => {
    const store = getMockStore({ items: [] });

    const result = selectItem("non-existent")(store);
    expect(result).toBeUndefined();
  });

  it("handles undefined data gracefully", () => {
    const result = selectItem("item-1")(undefined);
    expect(result).toBeUndefined();
  });
});
```

## Using Fixture Factories

### Available Fixtures

All fixture factories live in `src/__mocks__/`:

```typescript
import {
  getMockItem, // Creates a mock item with overrides
  getMockStore, // Creates a mock ShoppingTrip store with overrides
  itemFixture, // Returns a raw item fixture
  shoppingTripFixture, // Returns a raw shopping trip fixture
} from "../../__mocks__";
```

### Creating Test Data

```typescript
// Default item
const item = getMockItem();

// Item with specific overrides
const pickedItem = getMockItem({ picked: 1, categoryKey: "fruits" });
const refundedItem = getMockItem({ toBeRefunded: 1 });

// Store with specific data
const store = getMockStore({
  categories: [{ key: "fruits", name: "Fruits" }],
  items: [pickedItem, refundedItem],
});
```

## Mocking Patterns

### Mocking Modules

```typescript
// Mock an entire module
jest.mock("@jet-react-native/react-native-pie", () => ({
  showToast: jest.fn(),
  PIEText: "PIEText",
  Button: "Button",
}));
```

### Mocking Context (Dependency Injection)

Since all external dependencies are injected via `ProofOfCollectContext`:

```typescript
import { useProofOfCollectContext } from "../../state/ProofOfCollectContext";

jest.mock("../../state/ProofOfCollectContext");

const mockContext = {
  networking: { get: jest.fn(), post: jest.fn() },
  config: { locale: "en-ca" },
  photoService: { takePhoto: jest.fn() },
  eventTracking: { trackEvent: jest.fn() },
};

beforeEach(() => {
  (useProofOfCollectContext as jest.Mock).mockReturnValue(mockContext);
});
```

### Mocking Functions

```typescript
describe("Button interaction", () => {
  it("calls onPress handler when pressed", () => {
    const handlePress = jest.fn();

    // Render component with mock handler
    // Simulate press
    // Assert handler was called

    expect(handlePress).toHaveBeenCalledTimes(1);
  });

  it("calls handler with correct arguments", () => {
    const handleSubmit = jest.fn();

    // Render and interact...

    expect(handleSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ id: "item-1" }),
    );
  });
});
```

### Mocking Navigation

```typescript
const mockNavigate = jest.fn();
const mockGoBack = jest.fn();

jest.mock("@react-navigation/native", () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
    goBack: mockGoBack,
  }),
  useRoute: () => ({
    params: { itemId: "item-1" },
  }),
}));

afterEach(() => {
  jest.clearAllMocks();
});
```

## Async Testing Patterns

### Testing with Fake Timers

```typescript
describe("useTimeout", () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  it("executes callback after delay", () => {
    const callback = jest.fn();

    // Set up timeout with callback...

    expect(callback).not.toHaveBeenCalled();

    jest.advanceTimersByTime(1000);

    expect(callback).toHaveBeenCalledTimes(1);
  });

  it("cleans up on unmount", () => {
    const clearTimeoutSpy = jest.spyOn(global, "clearTimeout");

    // Render hook and unmount...

    expect(clearTimeoutSpy).toHaveBeenCalled();
  });
});
```

### Testing Promises

```typescript
describe("async operation", () => {
  it("resolves with data on success", async () => {
    const mockGet = jest.fn().mockResolvedValue({ data: [{ id: 1 }] });

    const result = await mockGet("/api/items");

    expect(result.data).toHaveLength(1);
  });

  it("rejects with error on failure", async () => {
    const mockGet = jest.fn().mockRejectedValue(new Error("Network Error"));

    await expect(mockGet("/api/items")).rejects.toThrow("Network Error");
  });
});
```

### Testing with waitFor

```typescript
import { waitFor } from "@testing-library/react-native";

it("updates after async operation", async () => {
  // Render component that fetches data...

  await waitFor(() => {
    expect(screen.getByText("Loaded")).toBeTruthy();
  });
});

it("waits with custom timeout", async () => {
  await waitFor(
    () => {
      expect(someCondition).toBe(true);
    },
    { timeout: 3000 },
  );
});
```

## Testing Custom Hooks

### Basic Hook Testing

```typescript
import { renderHook, act } from "@testing-library/react-native";

describe("useCounter", () => {
  it("initializes with default value", () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.count).toBe(0);
  });

  it("increments count", () => {
    const { result } = renderHook(() => useCounter());

    act(() => {
      result.current.increment();
    });

    expect(result.current.count).toBe(1);
  });
});
```

### Testing Hooks with Context Wrapper

```typescript
import { renderHook } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

describe('useShoppingTripInformation', () => {
  it('returns query result', () => {
    const { result } = renderHook(() => useShoppingTripInformation(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(true);
  });
});
```

## Testing Utilities

### Pure Utility Functions

```typescript
import { parseBarcode } from "../barcode";

describe("parseBarcode", () => {
  it("parses standard barcode correctly", () => {
    const result = parseBarcode("1234567890");
    expect(result).toEqual({
      type: "standard",
      value: "1234567890",
    });
  });

  it("handles weighted barcode format", () => {
    const result = parseBarcode("2012345006789");
    expect(result.isWeighted).toBe(true);
  });

  it("returns null for invalid barcode", () => {
    const result = parseBarcode("");
    expect(result).toBeNull();
  });
});
```

## Test Organization Best Practices

### Structure

```typescript
describe("ComponentOrFunction", () => {
  // Setup shared across all tests
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("when condition A", () => {
    it("does expected behavior", () => {
      // Arrange
      const input = getMockItem({ picked: 0 });

      // Act
      const result = someFunction(input);

      // Assert
      expect(result).toBe(expected);
    });
  });

  describe("when condition B", () => {
    it("does different expected behavior", () => {});
  });
});
```

### Key Patterns

1. **AAA Pattern**: Arrange, Act, Assert in every test
2. **Descriptive names**: `'Returns all categories with "todo" items'` not `'test categories'`
3. **One assertion per concept**: Each test should verify one behavior
4. **Use `describe` blocks**: Group related tests logically
5. **Reset between tests**: Use `beforeEach(() => jest.clearAllMocks())`

### What to Test

| Priority | What                | Example                                      |
| -------- | ------------------- | -------------------------------------------- |
| High     | Selectors           | `selectCategoriesByStatus`, `selectItem`     |
| High     | Utilities           | `parseBarcode`, `debounce`                   |
| High     | Mutations           | `useShoppingListItemMutation`                |
| Medium   | Custom hooks        | `useAddItemToCart`, `usePickerListStats`     |
| Medium   | Edge cases          | `undefined` data, empty arrays, missing keys |
| Low      | Component rendering | Only for complex conditional logic           |

### What NOT to Test

- Styled-components styling values
- Third-party library internals
- Implementation details (internal state, private methods)
- Trivial pass-through components

## Common Jest Matchers

```typescript
// Equality
expect(value).toBe(exact); // Strict equality
expect(value).toEqual(deep); // Deep equality
expect(value).toStrictEqual(deep); // Deep + type equality

// Truthiness
expect(value).toBeTruthy();
expect(value).toBeFalsy();
expect(value).toBeNull();
expect(value).toBeUndefined();
expect(value).toBeDefined();

// Numbers
expect(value).toBeGreaterThan(3);
expect(value).toBeLessThan(5);
expect(value).toBeCloseTo(0.3, 5);

// Strings
expect(string).toMatch(/regex/);
expect(string).toContain("substring");

// Arrays
expect(array).toContain(item);
expect(array).toHaveLength(3);
expect(array).toEqual(expect.arrayContaining([item1, item2]));

// Objects
expect(object).toHaveProperty("key", "value");
expect(object).toEqual(expect.objectContaining({ key: "value" }));

// Functions
expect(fn).toHaveBeenCalled();
expect(fn).toHaveBeenCalledTimes(2);
expect(fn).toHaveBeenCalledWith(arg1, arg2);

// Errors
expect(() => fn()).toThrow();
expect(() => fn()).toThrow("message");
expect(async () => await fn()).rejects.toThrow();
```

## Troubleshooting

### Common Issues

**"Cannot find module"**

- Check `moduleNameMapper` in Jest config
- Verify path aliases match `tsconfig.json` paths
- For modules that exist in `node_modules` but Jest can't resolve: add to `transformIgnorePatterns`
- For modules that don't exist (self-references, optional deps): use `jest.mock('module', factory, { virtual: true })`

**"Act warnings"**

- Wrap state updates in `act()`
- Use `waitFor` or `findBy` for async state changes
- Ensure all promises resolve before assertions

**"Jest timeout"**

- Increase timeout: `it('test', async () => {}, 10000)`
- Ensure `jest.useRealTimers()` is called in `afterAll`
- Check for unresolved promises or infinite loops

**"Unexpected token" (JSX/TSX)**

- Verify `react-native` preset is configured
- Check Babel config includes the React Native preset
- If test file contains JSX, it **must** be `.tsx` not `.ts` — otherwise Babel parser throws `Unexpected token`

**Mock not working**

- `jest.mock()` must be at the top level (hoisted automatically)
- Use `jest.clearAllMocks()` in `beforeEach` to reset between tests
- Verify mock path matches the actual import path exactly

## Gotchas & Lessons Learned

### Always Wrap Hook Calls in renderHook (CRITICAL)

Never call a custom hook directly inside an `it()` / `test()` callback. Even if the module is fully mocked and the hook currently behaves like a plain function, this violates React's Rules of Hooks and will break silently if the hook ever gains real React hook calls internally.

```typescript
// ❌ BAD — hook called outside React component tree
it("returns logEvent", () => {
  const { logEvent } = useEventTracking();
  expect(logEvent).toBeDefined();
});

// ✅ GOOD — hook called inside renderHook wrapper
it("returns logEvent", () => {
  const { result } = renderHook(() => useEventTracking());
  expect(result.current.logEvent).toBeDefined();
});
```

**Key points:**

- Access returned values via `result.current.*`, not destructured return
- Use `act()` when calling functions that trigger state updates
- Import `renderHook` from `@testing-library/react-native`

### jest.mock() Variable Scoping (CRITICAL)

Jest's babel transform **hoists** `jest.mock()` calls to the top of the file. Variables declared outside the factory cannot be referenced inside unless their name starts with `mock` (case-insensitive).

```typescript
// ❌ BROKEN — "Invalid variable access: iconsProxy"
const MockIcon = () => null;
const iconsProxy = new Proxy({}, { get: () => MockIcon });
jest.mock("some-module", () => ({ Icons: iconsProxy }));

// ✅ WORKS — mock-prefixed variables are allowed
const mockIcon = () => null;
const mockIconsProxy = new Proxy({}, { get: () => mockIcon });
jest.mock("some-module", () => ({ Icons: mockIconsProxy }));
```

### PIE Component Mocking

PIE components like `PIEText` have sub-components (`PIEText.Bold`, `PIEText.ExtraBold`). String-based mocks (`'PIEText'`) cannot render children or have sub-components. Use React.createElement-based mocks:

```typescript
jest.mock("@jet-react-native/react-native-pie", () => {
  const React = require("react");
  const { Text, View } = require("react-native");
  const MockPIEText = (props: {
    children?: React.ReactNode;
    testID?: string;
  }) => React.createElement(Text, { testID: props.testID }, props.children);
  MockPIEText.Bold = (props: { children?: React.ReactNode; testID?: string }) =>
    React.createElement(Text, { testID: props.testID }, props.children);
  MockPIEText.ExtraBold = (props: {
    children?: React.ReactNode;
    testID?: string;
  }) => React.createElement(Text, { testID: props.testID }, props.children);
  return {
    PIEText: MockPIEText,
    Button: (props: { title?: string; testID?: string }) =>
      React.createElement(Text, { testID: props.testID }, props.title),
    // ... other PIE components
  };
});
```

**Key points:**

- `Button` from PIE takes `title` prop, NOT `children` — mock must handle `props.title`
- `PIEPressable` must be a real component (not string) since it's used as a styled-component base
- Forward `testID` prop in mocks to enable `getByTestId` queries in tests

### Barrel Import Chains

Barrel exports (`index.ts` files) can cause massive transitive import chains. For example:

- `scenes/index.ts` → all screen components → all components → PIE Icons → crash

**Workarounds:**

1. Import from the specific file, not the barrel: `import { Screen } from '../../scenes/scenes'` instead of `../../scenes`
2. Mock the barrel: `jest.mock('../../scenes', () => ({ Screen: jest.requireActual('../../scenes/scenes').Screen }))`
3. Add missing global mocks in `jest.setup.ts` for transitively imported modules

### Mock Path Resolution in `__tests__/` Directories

When a test file is in `src/components/Foo/__tests__/index.test.tsx`, relative mock paths are resolved from the **test file location**, not the component:

```typescript
// Test file: src/components/Foo/__tests__/index.test.tsx
jest.mock("../../scenes"); // ❌ Resolves to src/components/scenes
jest.mock("../../../scenes"); // ✅ Resolves to src/scenes
```

### testID Format in This Project

`getTestId()` from `src/utils/testID.ts` produces **camelCase** segments joined by **underscores**:

- `getTestId('completed', 'title')` → `completed_title`
- `getTestId('Cabernet Sauvignon', 'quantity')` → `cabernetSauvignon_quantity`
- `ButtonId.goBackHeader` → `goBackHeaderButton`

Always check the actual testID constants before writing assertions. **Never assume** the separator is `-`.

### Keyboard.isVisible() is a Method, Not a Getter

In React Native, `Keyboard.isVisible()` is called as a **function**, not accessed as a property:

```typescript
// ❌ BROKEN — "Property 'isVisible' does not have access type get"
jest.spyOn(Keyboard, "isVisible", "get").mockReturnValue(false);

// ✅ WORKS — spy on method
jest.spyOn(Keyboard, "isVisible").mockReturnValue(false);
```

### Async Atoms (useSyncExternalStore)

Custom atom implementations using `useSyncExternalStore` with async `computeValue()` require:

1. `flushMicrotasks = () => new Promise(process.nextTick)` to resolve async subscribers
2. `async act()` wrapping both the state update AND the flush

```typescript
await act(async () => {
  (result.current[1] as (v: number) => void)(5);
  await flushMicrotasks();
});
```

### useAtom Return Type

`useAtom` returns an array `[value, setter]` but TypeScript infers it as a union array, not a tuple. Cast the setter: `(result.current[1] as (v: T) => void)(newValue)`.

### JSON.stringify(new Error()) Returns '{}'

When testing error handling with `mockRejectedValue`, use plain objects instead of `Error` instances:

```typescript
// ❌ PROBLEM — JSON.stringify(new Error('fail')) === '{}'
mockFn.mockRejectedValue(new Error("Network failure"));

// ✅ WORKS — plain object serializes correctly
mockFn.mockRejectedValue({ message: "Network failure" });
```

### jest.mock() Conflicting with renderHookWithProviders

When mocking a module (e.g., `ProofOfCollectContext`) that is also used by `renderHookWithProviders` wrapper, the mock replaces the entire module including the Context object. Solution: create a local QueryClient wrapper instead of using `renderHookWithProviders`:

```typescript
const createWrapper = () => {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
};
```

### Theme Mock Must Match All Used Properties

Styled-components accessing `theme.themeAlias.*` or `theme.spacing.*` will get `undefined` if the property is missing from the mock theme. Check component styles for ALL theme references and add them to the mock:

```typescript
const mockTheme = {
  mode: "light",
  themeAlias: {
    contentLight: "#FFFFFF",
    containerDefault: "#FFFFFF",
    dividerDefault: "#E0E0E0",
    contentSubdued: "#666666",
    backgroundDark: "#000000",
    contentDefault: "#333333",
    // Add any new theme alias referenced in styled-components
  },
  spacing: { s01: "4px", s02: "8px", s03: "12px", s04: "16px" },
  radius: { r01: "4px", roundedA: "8px" },
};
```

### Virtual Mocks for Unresolvable Modules

For modules that exist in `node_modules` but can't be resolved by Jest (e.g., native modules, self-references), use `{ virtual: true }`:

```typescript
jest.mock(
  "@bwip-js/react-native",
  () => ({
    /* mock */
  }),
  { virtual: true },
);
jest.mock(
  "@jet-react-native/proof-of-collect",
  () => ({
    /* mock */
  }),
  { virtual: true },
);
```

## Running Tests

```bash
yarn test                           # Run all tests
yarn test path/to/file.test.ts      # Run single file
yarn test --watch                   # Watch mode
yarn test --coverage                # With coverage report
yarn test --testPathPattern=selectors # Run tests matching pattern
```

## Resources

- [Jest Documentation](https://jestjs.io/)
- [React Native Testing Library](https://callstack.github.io/react-native-testing-library/)
- [Testing Library Queries](https://testing-library.com/docs/queries/about)
- [Jest Mock Functions](https://jestjs.io/docs/mock-functions)
- [TanStack React Query Testing](https://tanstack.com/query/latest/docs/framework/react/guides/testing)
