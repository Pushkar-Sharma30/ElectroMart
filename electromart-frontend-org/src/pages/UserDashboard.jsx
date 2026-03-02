// src/pages/UserDashboard.jsx
import React, { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import CategoryScroller from "../components/CategoryScroller";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import { api } from "../services/api";
import { FaMobileAlt, FaLaptop, FaTv, FaHeadphones, FaClock, FaThLarge } from "react-icons/fa";
import { MdArrowBackIos, MdArrowForwardIos } from "react-icons/md";

export default function UserDashboard({ user, onLogout }) {
  const [productsPage, setProductsPage] = useState({ content: [], totalPages: 1, number: 0 });
  const [cartCount, setCartCount] = useState(0);
  const [filter, setFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(0);
  const productsPerPage = 8;

  const categories = useMemo(() => [
    { name: "All", value: "all", icon: FaThLarge },
    { name: "Mobiles", value: "mobiles", icon: FaMobileAlt },
    { name: "Laptops", value: "laptops", icon: FaLaptop },
    { name: "Appliances", value: "appliances", icon: FaTv },
    { name: "Headphones", value: "headphones", icon: FaHeadphones },
    { name: "Watches", value: "watches", icon: FaClock },
  ], []);

  useEffect(() => {
    const init = async () => {
      try {
        await loadProducts();
        if (user) {
          const c = await api.getCart();
          setCartCount(Array.isArray(c) ? c.reduce((s, i) => s + (i.qty || 0), 0) : 0);
        }
      } catch (err) {
        console.error("Dashboard init failed", err);
        setCartCount(0);
      }
    };
    init();
  }, [filter, currentPage, user]);

  const loadProducts = async () => {
    try {
      const pageData = await api.getProducts({
        category: filter,
        page: currentPage,
        size: productsPerPage
      });
      setProductsPage(pageData);
    } catch (err) {
      console.error("Failed to load products", err);
    }
  };

  const handleAdd = async (p) => {
    try {
      await api.upsertCartItem({ productId: p.id, qty: 1 });
      const c = await api.getCart();
      setCartCount(Array.isArray(c) ? c.reduce((s, i) => s + (i.qty || 0), 0) : 0);
    } catch (err) {
      console.error(err);
      alert("Add to cart failed. Login required?");
    }
  };

  const products = productsPage.content || [];
  const totalPages = productsPage.totalPages || 1;
  const pageNumber = productsPage.number || currentPage;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">

      <Navbar role={user?.role} onLogout={onLogout} cartCount={cartCount} />

      <main className="flex-grow max-w-7xl mx-auto px-6 py-8 w-full">

        {/* Header Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 mb-8 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
              Welcome back,
            </h1>
            <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold mt-1">
              {user?.username}
            </p>
          </div>
          <div className="mt-4 md:mt-0 text-sm text-gray-500 dark:text-gray-400">
            Explore latest tech products curated for you.
          </div>
        </div>

        {/* Category Section */}
        <div className="mb-6">
          <CategoryScroller
            categories={categories}
            active={filter}
            onSelect={(value) => {
              setFilter(value);
              setCurrentPage(0);
            }}
          />
        </div>

        {/* Products Grid */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.length > 0 ? (
              products.map(p => (
                <ProductCard
                  key={p.id}
                  product={{
                    id: p.id,
                    title: p.title || p.name || "",
                    price: p.price,
                    description: p.description,
                    image: p.imageBase64 || p.image || ""
                  }}
                  onAdd={handleAdd}
                />
              ))
            ) : (
              <div className="col-span-full text-center text-gray-500 dark:text-gray-400 py-10">
                No products found.
              </div>
            )}
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-6 mt-10">
            <button
              onClick={() => setCurrentPage(Math.max(0, pageNumber - 1))}
              disabled={pageNumber === 0}
              className={`flex items-center justify-center w-10 h-10 rounded-full shadow-sm transition 
                ${pageNumber === 0
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-white text-blue-600 hover:bg-blue-50 dark:bg-gray-700 dark:hover:bg-gray-600"
                }`}
            >
              <MdArrowBackIos size={16} />
            </button>

            <div className="text-gray-700 dark:text-gray-200 font-medium">
              Page <span className="text-blue-600 dark:text-blue-400">{pageNumber + 1}</span> of {totalPages}
            </div>

            <button
              onClick={() => setCurrentPage(Math.min(totalPages - 1, pageNumber + 1))}
              disabled={pageNumber === totalPages - 1}
              className={`flex items-center justify-center w-10 h-10 rounded-full shadow-sm transition 
                ${pageNumber === totalPages - 1
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-white text-blue-600 hover:bg-blue-50 dark:bg-gray-700 dark:hover:bg-gray-600"
                }`}
            >
              <MdArrowForwardIos size={16} />
            </button>
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}