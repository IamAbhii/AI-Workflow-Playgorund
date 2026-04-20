import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { catalogById } from "../data/catalog";
import { formatCurrency } from "../utils/format";

export function ProductPage() {
  const { productId } = useParams<{ productId: string }>();

  const product = useMemo(() => {
    if (!productId) {
      return undefined;
    }

    return catalogById[productId];
  }, [productId]);

  if (!product) {
    return (
      <section className="rounded-3xl border border-dashed border-[var(--line)] bg-white p-10 text-center">
        <p className="mb-3 text-slate-600">Product not found.</p>
        <Link className="font-semibold text-orange-700" to="/">
          Back to shop
        </Link>
      </section>
    );
  }

  return (
    <section className="grid gap-6 rounded-3xl border border-[var(--line)] bg-white p-4 shadow-sm lg:grid-cols-[1.1fr_1fr] lg:p-6">
      <img
        src={product.image}
        alt={product.name}
        className="h-72 w-full rounded-2xl object-cover lg:h-full"
      />
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
          {product.category}
        </p>
        <h2 className="text-3xl">{product.name}</h2>
        <p className="text-slate-600">{product.description}</p>
        <p className="text-3xl font-bold text-slate-900">
          {formatCurrency(product.price)}
        </p>
        <p className="text-sm text-slate-600">Rating: {product.rating} / 5</p>
        <p className="text-sm text-slate-600">Stock: {product.stock} units</p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
          >
            Add to cart
          </button>
        </div>
        <p className="text-sm text-slate-500">
          Add-to-cart logic will be implemented live during the workshop.
        </p>
      </div>
    </section>
  );
}
