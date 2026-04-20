import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";
import { couponRules } from "../../data/catalog";

interface CouponsState {
  appliedCode: string | null;
  discountPercent: number;
  error: string | null;
}

const initialState: CouponsState = {
  appliedCode: null,
  discountPercent: 0,
  error: null,
};

const couponsSlice = createSlice({
  name: "coupons",
  initialState,
  reducers: {
    applyCoupon: (state, action: PayloadAction<string>) => {
      const normalized = action.payload.trim().toUpperCase();
      const percent = couponRules[normalized as keyof typeof couponRules];

      if (!percent) {
        state.error = "Invalid coupon code";
        state.appliedCode = null;
        state.discountPercent = 0;
        return;
      }

      state.error = null;
      state.appliedCode = normalized;
      state.discountPercent = percent;
    },
    clearCoupon: (state) => {
      state.appliedCode = null;
      state.discountPercent = 0;
      state.error = null;
    },
  },
});

export const { applyCoupon, clearCoupon } = couponsSlice.actions;

export const couponsReducer = couponsSlice.reducer;

export const selectCouponState = (state: RootState) => state.coupons;
