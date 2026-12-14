import { api } from "./client";
import {
  CategoriesSchema, CreatedProductSchema, ProductSchema, ProductsResponseSchema,
  type CreatedProduct, type NewProduct, type PageParams, type Product, type ProductsResponse,
} from "../types/product";
import { parseResponse } from "../utils/parse";

type RequestOptions = { signal?: AbortSignal };

export async function fetchProducts({ limit = 12, skip = 0, signal }: Partial<PageParams> & RequestOptions = {}): Promise<ProductsResponse> {
  const { data } = await api.get<unknown>("/products", { params: { limit, skip }, signal });
  return parseResponse(ProductsResponseSchema, data);
}

export async function fetchProduct(id: Product["id"], { signal }: RequestOptions = {}): Promise<Product> {
  const { data } = await api.get<unknown>(`/products/${id}`, { signal });
  return parseResponse(ProductSchema, data);
}

export async function fetchCategories({ signal }: RequestOptions = {}): Promise<string[]> {
  const { data } = await api.get<unknown>("/products/category-list", { signal });
  return parseResponse(CategoriesSchema, data);
}

export async function createProduct(product: NewProduct): Promise<CreatedProduct> {
  const { data } = await api.post<unknown>("/products/add", product);
  return parseResponse(CreatedProductSchema, data);
}
