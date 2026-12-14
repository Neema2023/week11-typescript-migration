import { z } from "zod";

export const ProductSchema = z.object({
  id: z.number(),
  title: z.string(),
  price: z.number(),
  thumbnail: z.string(),
});

export const ProductsResponseSchema = z.object({
  products: z.array(ProductSchema),
  total: z.number(),
  skip: z.number(),
  limit: z.number(),
});

export const CategoriesSchema = z.array(z.string());
export const CreatedProductSchema = ProductSchema.pick({ id: true, title: true });

export type Product = z.infer<typeof ProductSchema>;
export type ProductsResponse = z.infer<typeof ProductsResponseSchema>;
/** A product before the server gives it an id. */
export type NewProduct = Omit<Product, "id" | "thumbnail">;
export type CreatedProduct = z.infer<typeof CreatedProductSchema>;
export type PageParams = Pick<ProductsResponse, "limit" | "skip">;
