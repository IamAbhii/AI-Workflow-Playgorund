import products from "./products.json";
import type { Product } from "../types/ecommerce";

export const catalogProducts = products as Product[];

export const catalogById = catalogProducts.reduce<Record<string, Product>>(
  (acc, product) => {
    acc[product.id] = product;
    return acc;
  },
  {},
);

export const couponRules = {
  SAVE10: 10,
  FLASH15: 15,
  DEMO20: 20,
} as const;

export const categoryOptions = [
  "all",
  "audio",
  "wearables",
  "gaming",
  "accessories",
  "productivity",
] as const;
