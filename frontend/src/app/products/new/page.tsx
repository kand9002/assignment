"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface Colour {
  id: number;
  name: string;
}

interface ProductType {
  id: number;
  name: string;
}

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

function useColours() {
  const [colours, setColours] = useState<Colour[]>([]);
  useEffect(() => {
    async function fetchColours() {
      try {
        const res = await fetch(`${BASE_URL}/colours`);
        const data: Colour[] = await res.json();
        setColours(data);
      } catch (err) {
        console.error("Failed to fetch colours:", err);
      }
    }
    fetchColours();
  }, []);
  return colours;
}

function useProductTypes() {
  const [types, setTypes] = useState<ProductType[]>([]);
  useEffect(() => {
    async function fetchTypes() {
      try {
        const res = await fetch(`${BASE_URL}/products/types`);
        const data: ProductType[] = await res.json();
        setTypes(data);
      } catch (err) {
        console.error("Failed to fetch product types:", err);
      }
    }
    fetchTypes();
  }, []);
  return types;
}

export default function NewProductPage() {
  const router = useRouter();

  const [name, setName] = useState<string>("");
  const [selectedType, setSelectedType] = useState<string>("");
  const [selectedColours, setSelectedColours] = useState<string[]>([]);

  const colours = useColours();
  const types = useProductTypes();

  function toggleColour(colour: string) {
    setSelectedColours(prev =>
      prev.includes(colour)
        ? prev.filter(c => c !== colour)
        : [...prev, colour]
    );
  };

  async function handleSubmit (e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Find the selected product type id
    const selectedTypeObj = types.find(t => t.name === selectedType);
    if (!selectedTypeObj) {
      console.error("Selected type not found:", selectedType);
      return;
    }
    const productTypeId = selectedTypeObj.id;

    // Map selected colour names to IDs
    const colourIds: number[] = [];
    for (const name of selectedColours) {
      const colourObj = colours.find(c => c.name === name);
      if (!colourObj) {
        console.error("Colour not found:", name);
        continue;
      }
      colourIds.push(colourObj.id);
    }

    const payload = {
      name,
      productTypeId,
      colourIds,
    };

    try {
      const res = await fetch(`${BASE_URL}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to save product");

      router.push("/products");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <main className="p-8 min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <h1 className="text-3xl font-extrabold mb-8 text-center">
        Create New Product
      </h1>

      <div className="max-w-lg mx-auto bg-white dark:bg-gray-800 shadow-lg rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Product Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter product name"
              required
              className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:border-gray-700 dark:text-gray-100"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Product Type
            </label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              required
              className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:border-gray-700 dark:text-gray-100"
            >
              <option value="" disabled>
                -- Select a type --
              </option>
              {types.map((t) => (
                <option key={t.id} value={t.name}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Select Colours
            </label>
            <div className="flex flex-wrap gap-2">
              {colours.map((c) => (
                <button
                  type="button"
                  key={c.id}
                  onClick={() => toggleColour(c.name)}
                  className={`px-3 py-1 rounded-md border transition-colors ${
                    selectedColours.includes(c.name)
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
            {selectedColours.length > 0 && (
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                Selected: {selectedColours.join(", ")}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 focus:bg-blue-700 text-white font-semibold px-4 py-3 rounded-md transition-colors"
          >
            Save Product
          </button>
        </form>
      </div>
    </main>
  );
}
