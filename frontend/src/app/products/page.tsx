"use client";
import { useEffect, useState } from "react";

interface ProductType {
  id: number;
  name: string;
}

interface Colour {
  id: number;
  name: string;
}

interface Product {
  id: number;
  name: string;
  productType: ProductType;
  colours: Colour[];
}

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  useEffect(() => {
    async function fetchProducts() {
      const res = await fetch(`${BASE_URL}/products`);
      const data = await res.json();
      setProducts(data);
    }
    fetchProducts();
  }, []);
  return products;
}

export default function ProductsPage() {
  const products = useProducts();

  return (
    <main className="p-8 min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <h1 className="text-3xl font-extrabold mb-8 text-center">Products List</h1>

      <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-200 dark:border-gray-700 max-w-4xl mx-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                ID
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                Name
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                Type
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                Colours
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
            {products.map((p, idx) => (
              <tr
                key={p.id}
                className={`hover:bg-gray-50 dark:hover:bg-gray-800 ${
                  idx % 2 === 0 ? "bg-gray-50 dark:bg-gray-950" : ""
                }`}
              >
                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium">{p.id}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium">{p.name}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm">{p.productType?.name || "-"}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm">
                  {p.colours.map(c => c.name).join(", ")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
