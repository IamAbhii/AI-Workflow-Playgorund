import { useState } from "react";
import { formatCurrency } from "../utils/format";

interface CartSummaryProps {
  subtotal: number;
}

export function CartSummary({ subtotal }: CartSummaryProps) {
  const [couponInput, setCouponInput] = useState("");

  return (
    <aside className="space-y-4 rounded-3xl border border-[var(--line)] bg-white p-5 shadow-sm">
      <h3 className="text-xl">Order Summary</h3>
      <div className="space-y-2 text-sm">
        <div className="flex items-center justify-between text-slate-600">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-slate-600">
          <span>Discount</span>
          <span>-{formatCurrency(0)}</span>
        </div>
        <div className="flex items-center justify-between border-t border-[var(--line)] pt-2 font-bold text-slate-900">
          <span>Total</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-600">
          Coupon Code
        </label>
        <div className="flex gap-2">
          <input
            value={couponInput}
            onChange={(event) => setCouponInput(event.target.value)}
            placeholder="SAVE10"
            className="flex-1 rounded-xl border border-[var(--line)] bg-slate-50 px-3 py-2 outline-none ring-orange-300 focus:ring"
          />
          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded-xl bg-slate-400 px-3 py-2 text-sm font-semibold text-white"
          >
            Apply
          </button>
          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded-xl border border-[var(--line)] px-3 py-2 text-sm font-semibold text-slate-400"
          >
            Clear
          </button>
        </div>
        <p className="text-xs text-slate-600">
          Coupon behavior is intentionally disabled for workshop coding.
        </p>
      </div>
    </aside>
  );
}
