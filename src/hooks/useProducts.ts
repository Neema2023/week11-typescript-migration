import { useEffect, useReducer } from "react";
import axios from "axios";
import { fetchProducts } from "../api/products";
import type { PageParams, ProductsResponse } from "../types/product";
import { assertNever } from "../utils/parse";

export type ProductsState =
  | { status: "loading" }
  | { status: "success"; data: ProductsResponse }
  | { status: "error"; error: Error };

export type ProductsAction =
  | { type: "succeeded"; data: ProductsResponse }
  | { type: "failed"; error: Error };

export function productsReducer(_state: ProductsState, action: ProductsAction): ProductsState {
  switch (action.type) {
    case "succeeded":
      return { status: "success", data: action.data };
    case "failed":
      return { status: "error", error: action.error };
    default:
      return assertNever(action);
  }
}

export function useProducts({ limit, skip }: PageParams): ProductsState {
  const [state, dispatch] = useReducer(productsReducer, { status: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    fetchProducts({ limit, skip, signal: controller.signal })
      .then((data) => dispatch({ type: "succeeded", data }))
      .catch((error: unknown) => {
        if (controller.signal.aborted || axios.isCancel(error)) return;
        dispatch({ type: "failed", error: error instanceof Error ? error : new Error("Unknown error") });
      });

    return () => controller.abort();
  }, [limit, skip]);

  return state;
}
