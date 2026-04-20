import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import {
  clearCart,
  selectCartLineItems,
  selectCartSubtotal,
} from "../features/cart/cartSlice";
import { selectCouponState } from "../features/coupons/couponsSlice";
import type { CheckoutForm } from "../types/ecommerce";
import { formatCurrency } from "../utils/format";

const initialForm: CheckoutForm = {
  fullName: "",
  email: "",
  address: "",
  city: "",
  postalCode: "",
};

export function CheckoutPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartLineItems);
  const subtotal = useAppSelector(selectCartSubtotal);
  const coupon = useAppSelector(selectCouponState);
  const [form, setForm] = useState<CheckoutForm>(initialForm);
  const [formError, setFormError] = useState("");

  const discountAmount = Math.round((subtotal * coupon.discountPercent) / 100);
  const finalTotal = subtotal - discountAmount;

  if (cartItems.length === 0) {
    return (
      <section className="rounded-3xl border border-dashed border-[var(--line)] bg-white p-10 text-center">
        <h2 className="text-2xl">No items to checkout</h2>
        <p className="mt-2 text-slate-600">
          Add products before completing your order.
        </p>
        <Link
          className="mt-4 inline-block font-semibold text-orange-700"
          to="/"
        >
          Return to shop
        </Link>
      </section>
    );
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const hasEmptyField = Object.values(form).some(
      (value) => value.trim().length === 0,
    );

    if (hasEmptyField) {
      setFormError("Please fill in all checkout fields.");
      return;
    }

    setFormError("");

    const orderId = `ORD-${Date.now().toString().slice(-6)}`;

    dispatch(clearCart());

    navigate("/order-confirmation", {
      state: {
        orderId,
        fullName: form.fullName,
        total: finalTotal,
      },
      replace: true,
    });
  };

  return (
    <section className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-3xl border border-[var(--line)] bg-white p-5 shadow-sm"
      >
        <h2 className="text-2xl">Guest Checkout</h2>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-1 text-sm font-medium text-slate-700 sm:col-span-2">
            Full Name
            <input
              value={form.fullName}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, fullName: event.target.value }))
              }
              className="w-full rounded-xl border border-[var(--line)] px-3 py-2"
            />
          </label>
          <label className="space-y-1 text-sm font-medium text-slate-700 sm:col-span-2">
            Email
            <input
              type="email"
              value={form.email}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, email: event.target.value }))
              }
              className="w-full rounded-xl border border-[var(--line)] px-3 py-2"
            />
          </label>
          <label className="space-y-1 text-sm font-medium text-slate-700 sm:col-span-2">
            Address
            <input
              value={form.address}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, address: event.target.value }))
              }
              className="w-full rounded-xl border border-[var(--line)] px-3 py-2"
            />
          </label>
          <label className="space-y-1 text-sm font-medium text-slate-700">
            City
            <input
              value={form.city}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, city: event.target.value }))
              }
              className="w-full rounded-xl border border-[var(--line)] px-3 py-2"
            />
          </label>
          <label className="space-y-1 text-sm font-medium text-slate-700">
            Postal Code
            <input
              value={form.postalCode}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, postalCode: event.target.value }))
              }
              className="w-full rounded-xl border border-[var(--line)] px-3 py-2"
            />
          </label>
        </div>

        {formError && (
          <p className="text-sm font-medium text-red-600">{formError}</p>
        )}

        <button
          type="submit"
          className="rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
        >
          Place Order
        </button>
      </form>

      <aside className="rounded-3xl border border-[var(--line)] bg-white p-5 shadow-sm">
        <h3 className="text-xl">Order Preview</h3>
        <div className="mt-3 space-y-2 text-sm">
          {cartItems.map((item) => (
            <div
              key={item.product.id}
              className="flex items-center justify-between text-slate-600"
            >
              <span>
                {item.product.name} x {item.quantity}
              </span>
              <span>{formatCurrency(item.lineTotal)}</span>
            </div>
          ))}
          <div className="mt-3 border-t border-[var(--line)] pt-2 text-slate-700">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="mt-1 flex items-center justify-between">
              <span>Discount</span>
              <span>-{formatCurrency(discountAmount)}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-base font-bold text-slate-900">
              <span>Total</span>
              <span>{formatCurrency(finalTotal)}</span>
            </div>
          </div>
        </div>
      </aside>
    </section>
  );
}
