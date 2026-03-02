import React, { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import CategoryScroller from "../components/CategoryScroller";
import ProductForm from "../components/ProductForm";
import { api } from "../services/api";
import {
  FaMobileAlt, FaLaptop, FaTv, FaHeadphones, FaClock, FaThLarge
} from "react-icons/fa";

export default function AdminDashboard({ user, onLogout }) {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("all");
  const [editing, setEditing] = useState(null);

  const categories = useMemo(() => [
    { name: "All", value: "all", icon: FaThLarge },
    { name: "Mobiles", value: "mobiles", icon: FaMobileAlt },
    { name: "Laptops", value: "laptops", icon: FaLaptop },
    { name: "Appliances", value: "appliances", icon: FaTv },
    { name: "Headphones", value: "headphones", icon: FaHeadphones },
    { name: "Watches", value: "watches", icon: FaClock },
  ], []);

  const loadProducts = async () => {
    const res = await api.getProducts({ category: filter, page: 0, size: 50 });
    setProducts(res.content || []);
  };

  useEffect(() => {
    loadProducts();
  }, [filter]);

  const handleSave = async (product) => {
    try {
      if (editing) {
        await api.updateProduct(editing.id, product);
      } else {
        await api.createProduct(product);
      }
      setEditing(null);
      await loadProducts();
    } catch (e) {
      console.error(e);
      alert("Product save failed");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete product?")) return;
    await api.deleteProduct(id);
    await loadProducts();
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">

      <Navbar role={user?.role} onLogout={onLogout} />

      <main className="flex-grow max-w-7xl mx-auto px-6 py-8 w-full">

        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 mb-8 flex flex-col md:flex-row md:justify-between md:items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
              Admin Dashboard
            </h2>
            <p className="text-blue-600 dark:text-blue-400 font-semibold mt-1">
              {user?.username}
            </p>
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-4 md:mt-0">
            Manage products efficiently and keep inventory updated.
          </div>
        </div>

        {/* Product Form Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 mb-8">
          <ProductForm onSave={handleSave} editing={editing} />
        </div>

        {/* Category Filter */}
        <div className="mb-6">
          <CategoryScroller
            categories={categories}
            active={filter}
            onSelect={(v) => setFilter(v)}
          />
        </div>

        {/* Products Grid */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map(p => (
              <div
                key={p.id}
                className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 shadow-sm hover:shadow-md transition duration-200"
              >
                <div className="overflow-hidden rounded-lg">
                  <img
                    src={p.imageBase64}
                    className="h-40 w-full object-cover hover:scale-105 transition-transform duration-300"
                    alt={p.title}
                  />
                </div>

                <h4 className="mt-3 font-semibold text-gray-800 dark:text-white">
                  {p.title}
                </h4>

                <p className="text-blue-600 dark:text-blue-400 font-medium mt-1">
                  ₹{p.price}
                </p>

                <div className="flex justify-between mt-4">
                  <button
                    onClick={() => setEditing(p)}
                    className="px-4 py-1.5 text-sm font-medium bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(p.id)}
                    className="px-4 py-1.5 text-sm font-medium bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}