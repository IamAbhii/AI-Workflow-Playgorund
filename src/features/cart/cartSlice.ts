import {
  createSelector,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";
import { catalogById } from "../../data/catalog";
import type { CartItem } from "../../types/ecommerce";

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<string>) => {
      const existing = state.items.find(
        (item) => item.productId === action.payload,
      );

      if (existing) {
        existing.quantity += 1;
        return;
      }

      state.items.push({ productId: action.payload, quantity: 1 });
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        (item) => item.productId !== action.payload,
      );
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ productId: string; quantity: number }>,
    ) => {
      const found = state.items.find(
        (item) => item.productId === action.payload.productId,
      );
      if (!found) {
        return;
      }

      found.quantity = Math.max(1, action.payload.quantity);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;

export const cartReducer = cartSlice.reducer;

const selectCartState = (state: RootState) => state.cart;

export const selectCartItems = createSelector(
  [selectCartState],
  (cartState) => cartState.items,
);

export const selectCartLineItems = createSelector([selectCartItems], (items) =>
  items
    .map((item) => {
      const product = catalogById[item.productId];
      if (!product) {
        return null;
      }

      return {
        ...item,
        product,
        lineTotal: item.quantity * product.price,
      };
    })
    .filter((item) => item !== null),
);

export const selectCartCount = createSelector([selectCartItems], (items) =>
  items.reduce((acc, item) => acc + item.quantity, 0),
);

export const selectCartSubtotal = createSelector(
  [selectCartLineItems],
  (items) => items.reduce((acc, item) => acc + item.lineTotal, 0),
);
