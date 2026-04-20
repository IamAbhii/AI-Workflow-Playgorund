export type ProductCategory =
  | "audio"
  | "wearables"
  | "gaming"
  | "accessories"
  | "productivity";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  rating: number;
  stock: number;
  description: string;
  image: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CouponRule {
  code: string;
  discountPercent: number;
}

export interface CheckoutForm {
  fullName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
}
