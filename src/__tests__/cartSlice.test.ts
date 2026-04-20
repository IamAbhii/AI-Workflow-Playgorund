import { describe, expect, it } from "vitest";
import {
  cartReducer,
  addToCart,
  updateQuantity,
  selectCartSubtotal,
} from "../features/cart/cartSlice";

describe("cartSlice", () => {
  it("increments quantity when the same product is added twice", () => {
    let state = cartReducer(undefined, addToCart("p-101"));
    state = cartReducer(state, addToCart("p-101"));

    expect(state.items).toEqual([{ productId: "p-101", quantity: 2 }]);
  });

  it("prevents quantity from dropping below one", () => {
    let state = cartReducer(undefined, addToCart("p-102"));
    state = cartReducer(
      state,
      updateQuantity({ productId: "p-102", quantity: 0 }),
    );

    expect(state.items[0]?.quantity).toBe(1);
  });

  it("calculates subtotal from line items", () => {
    const state = {
      products: {
        searchTerm: "",
        category: "all",
        sortBy: "featured",
        page: 1,
        pageSize: 8,
      },
      cart: {
        items: [{ productId: "p-101", quantity: 2 }],
      },
      coupons: {
        appliedCode: null,
        discountPercent: 0,
        error: null,
      },
    };

    expect(selectCartSubtotal(state as never)).toBe(498);
  });
});
