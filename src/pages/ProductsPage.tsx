import { ProductCard } from "../components/ProductCard";
import { StatusMessage } from "../components/StatusMessage";
import { useProducts } from "../hooks/useProducts";
import { assertNever } from "../utils/parse";

function ProductsPage() {
  const state = useProducts({ limit: 12, skip: 0 });

  switch (state.status) {
    case "loading":
      return <StatusMessage>Loading products...</StatusMessage>;
    case "error":
      return <StatusMessage>Error: {state.error.message}</StatusMessage>;
    case "success":
      return (
        <div className="p-6">
          <h1 className="mb-6 text-3xl font-bold">Mini Shop Products</h1>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {state.data.products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      );
    default:
      return assertNever(state);
  }
}

export default ProductsPage;
