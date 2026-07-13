export type Category =
  | "skincare"
  | "makeup"
  | "haircare"
  | "fragrance"
  | "tools"
  | "sale";

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviews: number;
  swatches?: string[];
  description: string;
  details: string[];
  image: string;
  gallery: string[];
  bestseller?: boolean;
  isNew?: boolean;
}

export interface CartLine {
  product: Product;
  quantity: number;
  swatch?: string;
}
