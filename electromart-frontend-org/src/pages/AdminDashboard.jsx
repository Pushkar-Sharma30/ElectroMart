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
    <div className="min-h-screen flex flex-col dark:bg-gray-900">
      <Navbar role={user?.role} onLogout={onLogout} />

      <main className="flex-grow max-w-6xl mx-auto px-6 py-4">
        <h2 className="text-2xl font-semibold mb-4">
          Welcome, <span className="text-blue-600">{user?.username}</span>
        </h2>

        <ProductForm onSave={handleSave} editing={editing} />

        <CategoryScroller
          categories={categories}
          active={filter}
          onSelect={(v) => setFilter(v)}
        />

        <div className="grid md:grid-cols-4 gap-6 mt-6">
          {products.map(p => (
            <div key={p.id} className="bg-white p-4 rounded shadow">
              <img
                src={p.imageBase64}
                className="h-32 w-full object-cover rounded"
              />
              <h4 className="mt-2 font-semibold">{p.title}</h4>
              <p>₹{p.price}</p>

              <div className="flex justify-between mt-2">
                <button onClick={() => setEditing(p)} className="bg-yellow-500 px-3 py-1 text-white rounded">Edit</button>
                <button onClick={() => handleDelete(p.id)} className="bg-red-500 px-3 py-1 text-white rounded">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
