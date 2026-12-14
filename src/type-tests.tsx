// Not rendered. typecheck fails if a line below stops being an error.
import { ProductCard } from "./components/ProductCard";
import { StatusMessage } from "./components/StatusMessage";
import { productsReducer, type ProductsAction } from "./hooks/useProducts";
import type { NewProduct } from "./types/product";

// @ts-expect-error: product is required
export const t1 = <ProductCard />;

// @ts-expect-error: product is missing fields
export const t2 = <ProductCard product={{ id: 1 }} />;

// @ts-expect-error: children is required
export const t3 = <StatusMessage />;

// @ts-expect-error: unknown action type
export const t4: ProductsAction = { type: "reset" };

// @ts-expect-error: "failed" needs an Error, not a string
export const t5 = productsReducer({ status: "loading" }, { type: "failed", error: "boom" });

// @ts-expect-error: a new product has no id
export const t6: NewProduct = { id: 1, title: "Pen", price: 2 };
