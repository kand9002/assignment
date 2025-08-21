"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center p-8 gap-12">
      <main className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-12 w-full max-w-2xl flex flex-col items-center gap-10">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-gray-100 text-center">
          Product Dashboard
        </h1>
        <p className="text-gray-700 dark:text-gray-300 text-center text-lg">
          Quickly create new products or browse your product list.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 w-full justify-center">
          <button
            onClick={() => router.push("/products/new")}
            className="flex-1 bg-blue-600 text-white rounded-xl py-4 text-lg font-semibold shadow hover:bg-blue-700 transition"
          >
            Create New Product
          </button>

          <button
            onClick={() => router.push("/products")}
            className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-xl py-4 text-lg font-semibold shadow hover:bg-gray-300 dark:hover:bg-gray-600 transition"
          >
            View Products
          </button>
        </div>
      </main>
    </div>
  );
}
