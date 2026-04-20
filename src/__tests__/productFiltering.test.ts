import { describe, expect, it } from "vitest";
import {
  productsReducer,
  selectFilteredProducts,
  setCategory,
  setSearchTerm,
  setSortBy,
} from "../features/products/productsSlice";

const baseState = {
  cart: { items: [] },
  coupons: { appliedCode: null, discountPercent: 0, error: null },
};

describe("product filtering selectors", () => {
  it("filters by category and search term", () => {
    let products = productsReducer(undefined, setCategory("audio"));
    products = productsReducer(products, setSearchTerm("earbuds"));

    const filtered = selectFilteredProducts({
      ...baseState,
      products,
    } as never);
    expect(filtered.length).toBe(1);
    expect(filtered[0]?.id).toBe("p-105");
  });

  it("sorts by price descending", () => {
    const products = productsReducer(undefined, setSortBy("price-desc"));
    const filtered = selectFilteredProducts({
      ...baseState,
      products,
    } as never);

    expect(filtered[0]?.price).toBeGreaterThanOrEqual(filtered[1]?.price ?? 0);
  });
});
