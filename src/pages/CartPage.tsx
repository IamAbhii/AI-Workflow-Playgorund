import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { CartSummary } from "../components/CartSummary";
import {
  removeFromCart,
  selectCartLineItems,
  selectCartSubtotal,
  updateQuantity,
} from "../features/cart/cartSlice";
import { formatCurrency } from "../utils/format";

export function CartPage() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartLineItems);
  const subtotal = useAppSelector(selectCartSubtotal);

  if (cartItems.length === 0) {
    return (
      <section className="rounded-3xl border border-dashed border-[var(--line)] bg-white p-10 text-center">
        <h2 className="text-2xl">Your cart is empty</h2>
        <p className="mt-2 text-slate-600">
          Start with a few products from the catalog.
        </p>
        <Link
          to="/"
          className="mt-4 inline-block rounded-xl bg-orange-600 px-5 py-2 font-semibold text-white"
        >
          Explore products
        </Link>
      </section>
    );
  }

  return (
    <section className="grid gap-5 lg:grid-cols-[1.4fr_0.8fr]">
      <div className="space-y-3 rounded-3xl border border-[var(--line)] bg-white p-5 shadow-sm">
        <h2 className="text-2xl">Cart Items</h2>
        {cartItems.map((item) => (
          <article
            key={item.product.id}
            className="flex flex-col gap-3 rounded-2xl border border-[var(--line)] p-3 sm:flex-row sm:items-center"
          >
            <img
              src={item.product.image}
              alt={item.product.name}
              className="h-20 w-full rounded-xl object-cover sm:w-24"
            />
            <div className="flex-1">
              <p className="font-semibold text-slate-900">
                {item.product.name}
              </p>
              <p className="text-sm text-slate-600">
                {formatCurrency(item.product.price)} each
              </p>
            </div>
            <label className="text-sm text-slate-600">
              Qty
              <input
                type="number"
                min={1}
                value={item.quantity}
                onChange={(event) =>
                  dispatch(
                    updateQuantity({
                      productId: item.product.id,
                      quantity: Number(event.target.value),
                    }),
                  )
                }
                className="ml-2 w-16 rounded-lg border border-[var(--line)] px-2 py-1"
              />
            </label>
            <p className="w-24 text-right font-semibold text-slate-900">
              {formatCurrency(item.lineTotal)}
            </p>
            <button
              type="button"
              onClick={() => dispatch(removeFromCart(item.product.id))}
              className="rounded-lg border border-[var(--line)] px-3 py-1 text-sm font-semibold text-slate-600"
            >
              Remove
            </button>
          </article>
        ))}
      </div>
      <div className="space-y-3">
        <CartSummary subtotal={subtotal} />
        <Link
          to="/checkout"
          className="block rounded-xl bg-slate-900 px-4 py-3 text-center text-sm font-semibold text-white"
        >
          Proceed to checkout
        </Link>
      </div>
    </section>
  );
}
