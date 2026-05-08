import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  updateProduct,
  getProducts,
  type Product,
} from "../../api/axiosInstance";
import { useState } from "react";

export const Route = createFileRoute("/protected/products_/$id/edit")({
  loader: async ({ params }) => {
    const products = await getProducts();
    return products?.find((p) => p.id === params.id);
  },
  component: RouteComponent,
});

function RouteComponent() {
  const product = Route.useLoaderData() as Product;
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: product.name,
    price: product.price,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await updateProduct(product.id, formData);

    navigate({ to: "/protected/products" });
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Edit Product</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 rounded"
          placeholder="Product Name"
        />

        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          className="border p-2 rounded"
          placeholder="Price"
        />

        <button className="bg-green-500 text-white py-2 rounded">Save</button>
      </form>
    </div>
  );
}
