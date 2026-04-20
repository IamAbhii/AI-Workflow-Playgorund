import type { ProductSort } from "../features/products/productsSlice";

interface FilterBarProps {
  searchTerm: string;
  category: string;
  sortBy: ProductSort;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: ProductSort) => void;
}

export function FilterBar({
  searchTerm,
  category,
  sortBy,
  onSearchChange,
  onCategoryChange,
  onSortChange,
}: FilterBarProps) {
  return (
    <section className="rounded-3xl border border-[var(--line)] bg-[var(--bg-surface)] p-4 shadow-sm sm:p-5">
      <div className="grid gap-3 md:grid-cols-3">
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-600">
            Search
          </span>
          <input
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search products"
            className="w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2 outline-none ring-orange-300 transition focus:ring"
          />
        </label>

        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-600">
            Category
          </span>
          <select
            value={category}
            onChange={(event) => onCategoryChange(event.target.value)}
            className="w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2 outline-none ring-orange-300 transition focus:ring"
          >
            <option value="all">All categories</option>
            <option value="audio">Audio</option>
            <option value="wearables">Wearables</option>
            <option value="gaming">Gaming</option>
            <option value="accessories">Accessories</option>
            <option value="productivity">Productivity</option>
          </select>
        </label>

        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-600">
            Sort By
          </span>
          <select
            value={sortBy}
            onChange={(event) =>
              onSortChange(event.target.value as ProductSort)
            }
            className="w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2 outline-none ring-orange-300 transition focus:ring"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </label>
      </div>
    </section>
  );
}
