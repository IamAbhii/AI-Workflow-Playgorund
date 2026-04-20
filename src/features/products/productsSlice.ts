import {
  createSelector,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { catalogProducts } from "../../data/catalog";
import type { RootState } from "../../app/store";

export type ProductSort = "featured" | "price-asc" | "price-desc" | "rating";

interface ProductsState {
  searchTerm: string;
  category: string;
  sortBy: ProductSort;
  page: number;
  pageSize: number;
}

const initialState: ProductsState = {
  searchTerm: "",
  category: "all",
  sortBy: "featured",
  page: 1,
  pageSize: 8,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
      state.page = 1;
    },
    setCategory: (state, action: PayloadAction<string>) => {
      state.category = action.payload;
      state.page = 1;
    },
    setSortBy: (state, action: PayloadAction<ProductSort>) => {
      state.sortBy = action.payload;
      state.page = 1;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.page = Math.max(1, action.payload);
    },
  },
});

export const { setSearchTerm, setCategory, setSortBy, setPage } =
  productsSlice.actions;

export const productsReducer = productsSlice.reducer;

const selectProductsState = (state: RootState) => state.products;

export const selectFilteredProducts = createSelector(
  [selectProductsState],
  (productsState) => {
    const search = productsState.searchTerm.trim().toLowerCase();

    let filtered = catalogProducts.filter((product) => {
      const matchCategory =
        productsState.category === "all" ||
        product.category === productsState.category;
      const matchSearch =
        search.length === 0 ||
        product.name.toLowerCase().includes(search) ||
        product.description.toLowerCase().includes(search);

      return matchCategory && matchSearch;
    });

    switch (productsState.sortBy) {
      case "price-asc":
        filtered = [...filtered].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filtered = [...filtered].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered = [...filtered].sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return filtered;
  },
);

export const selectPagedProducts = createSelector(
  [selectFilteredProducts, selectProductsState],
  (filtered, productsState) => {
    const start = (productsState.page - 1) * productsState.pageSize;
    const end = start + productsState.pageSize;

    return {
      items: filtered.slice(start, end),
      totalItems: filtered.length,
      totalPages: Math.max(
        1,
        Math.ceil(filtered.length / productsState.pageSize),
      ),
      page: productsState.page,
      pageSize: productsState.pageSize,
    };
  },
);
