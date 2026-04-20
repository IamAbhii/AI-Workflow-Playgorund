import { Link, useLocation } from "react-router-dom";
import { formatCurrency } from "../utils/format";

interface ConfirmationState {
  orderId: string;
  fullName: string;
  total: number;
}

export function OrderConfirmationPage() {
  const location = useLocation();
  const confirmation = location.state as ConfirmationState | null;

  if (!confirmation) {
    return (
      <section className="rounded-3xl border border-dashed border-[var(--line)] bg-white p-10 text-center">
        <h2 className="text-2xl">No recent order found</h2>
        <p className="mt-2 text-slate-600">
          Place an order to see confirmation details here.
        </p>
        <Link
          className="mt-4 inline-block font-semibold text-orange-700"
          to="/"
        >
          Go shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="rounded-3xl border border-[var(--line)] bg-white p-10 text-center shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">
        Order confirmed
      </p>
      <h2 className="mt-2 text-3xl">Thanks, {confirmation.fullName}!</h2>
      <p className="mt-3 text-slate-600">
        Your order ID is {confirmation.orderId}.
      </p>
      <p className="mt-1 text-lg font-semibold text-slate-900">
        Total Paid: {formatCurrency(confirmation.total)}
      </p>
      <Link
        className="mt-5 inline-block rounded-xl bg-orange-600 px-5 py-2 font-semibold text-white"
        to="/"
      >
        Continue shopping
      </Link>
    </section>
  );
}
