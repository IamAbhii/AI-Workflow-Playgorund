import { NavLink, Outlet } from "react-router-dom";
import { useAppSelector } from "../app/hooks";
import { selectCartCount } from "../features/cart/cartSlice";

const navClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? "rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700"
    : "rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white/70";

export function AppLayout() {
  const itemCount = useAppSelector(selectCartCount);

  return (
    <div className="mx-auto min-h-screen w-full max-w-6xl px-4 py-6 sm:px-6">
      <header className="mb-8 rounded-3xl border border-[var(--line)] bg-white/80 p-5 shadow-sm backdrop-blur">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="mt-1 text-2xl sm:text-3xl">Billionaire's store</h1>
          </div>
          <nav className="flex flex-wrap items-center gap-2">
            <NavLink to="/" className={navClass} end>
              Shop
            </NavLink>
            <NavLink to="/cart" className={navClass}>
              Cart ({itemCount})
            </NavLink>
            <NavLink to="/checkout" className={navClass}>
              Checkout
            </NavLink>
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
