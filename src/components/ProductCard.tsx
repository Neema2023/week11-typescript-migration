import type { Product } from "../types/product";

export type ProductCardProps = { product: Product };

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="rounded-lg bg-white p-4 shadow">
      <img src={product.thumbnail} alt={product.title} className="mb-3 h-40 w-full object-contain" />
      <h2 className="font-semibold text-gray-900">{product.title}</h2>
      <p className="mt-2 text-gray-700">${product.price}</p>
    </div>
  );
}
