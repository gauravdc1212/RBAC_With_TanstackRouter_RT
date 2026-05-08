import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import { PERMISSIONS } from "../../utils/roles";
import {
  deleteProduct,
  getProducts,
  type Product,
} from "../../api/axiosInstance";
import { useAuth } from "../../context/AuthContext";
import { router } from "../../router";

export const Route = createFileRoute("/protected/products")({
  component: () => (
    <ProtectedRoute permissions={[PERMISSIONS.VIEW_PRODUCTS]}>
      <RouteComponent />
    </ProtectedRoute>
  ),
  loader: async () => {
    return await getProducts();
  },
});

function RouteComponent() {
  const products = Route.useLoaderData();
  const { hasPermission } = useAuth();
  const navigate = useNavigate();

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (!hasPermission(PERMISSIONS.DELETE_PRODUCT)) {
      navigate({ to: "/auth/unauthorized" });
      return;
    }
    if (window.confirm("Are you sure you want to delete this product")) {
      await deleteProduct(id);
      router.invalidate();
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      <div className="grid gap-4">
        {products?.map((product: Product) => (
          <div
            key={product.id}
            className="bg-white shadow-md rounded-lg p-4 flex justify-between items-center"
          >
            <div>
              <h2 className="text-lg font-semibold">{product.name}</h2>
              <p className="text-gray-600">₹ {product.price}</p>
            </div>

            <div className="flex gap-2">
              {hasPermission(PERMISSIONS.EDIT_PRODUCT) && (
                <Link
                  to="/protected/products/$id/edit"
                  params={{ id: product.id }}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                >
                  Edit
                </Link>
              )}

              <button
                onClick={(e) => handleDelete(product.id, e)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
