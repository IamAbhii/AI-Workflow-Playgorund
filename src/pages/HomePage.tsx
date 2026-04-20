import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { FilterBar } from "../components/FilterBar";
import { Pagination } from "../components/Pagination";
import { ProductCard } from "../components/ProductCard";
import {
  selectPagedProducts,
  setPage,
  type ProductSort,
} from "../features/products/productsSlice";

export function HomePage() {
  const dispatch = useAppDispatch();
  const pagedProducts = useAppSelector(selectPagedProducts);
  const [searchInput, setSearchInput] = useState("");
  const [categoryInput, setCategoryInput] = useState("all");
  const [sortInput, setSortInput] = useState<ProductSort>("featured");

  return (
    <section className="space-y-5">
      <FilterBar
        searchTerm={searchInput}
        category={categoryInput}
        sortBy={sortInput}
        onSearchChange={setSearchInput}
        onCategoryChange={setCategoryInput}
        onSortChange={setSortInput}
      />
      <p className="text-sm text-slate-500">
        Search, filter, and sort behavior will be implemented during the
        workshop.
      </p>

      {pagedProducts.totalItems === 0 ? (
        <div className="rounded-3xl border border-dashed border-[var(--line)] bg-white p-10 text-center text-slate-500">
          No products matched your filters.
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {pagedProducts.items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <Pagination
            page={pagedProducts.page}
            totalPages={pagedProducts.totalPages}
            onChange={(nextPage) => dispatch(setPage(nextPage))}
          />
        </>
      )}
    </section>
  );
}
