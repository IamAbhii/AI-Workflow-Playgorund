import { Link } from "react-router-dom";
import type { Product } from "../types/ecommerce";
import { formatCurrency } from "../utils/format";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--line)] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col justify-between space-y-3 p-4">
        <div className="space-y-3">
          <h3 className="line-clamp-2 text-lg font-semibold text-slate-900">
            {product.name}
          </h3>
          <p className="text-sm text-slate-600">{product.description}</p>
          <div className="flex items-center justify-between">
            <p className="text-lg font-bold text-slate-900">
              {formatCurrency(product.price)}
            </p>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-teal-700">
              {product.category}
            </p>
          </div>
        </div>
        <button
          type="button"
          className="w-full rounded-xl bg-orange-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-700"
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}
