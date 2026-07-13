export interface CategoryLink {
  slug: string;
  label: string;
}

export const categories: CategoryLink[] = [
  { slug: "all", label: "All Products" },
  { slug: "skincare", label: "Skincare" },
  { slug: "makeup", label: "Makeup" },
  { slug: "haircare", label: "Haircare" },
  { slug: "fragrance", label: "Fragrance" },
  { slug: "tools", label: "Tools & Brushes" },
  { slug: "sale", label: "Sale" },
];
