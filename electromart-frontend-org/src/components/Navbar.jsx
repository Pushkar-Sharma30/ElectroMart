import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, LogOut, UserCircle, Sun, Moon } from "lucide-react";

export default function Navbar({ role, onLogout, cartCount = 0 }) {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <nav className="bg-white dark:bg-gray-900 shadow px-6 py-3 flex items-center justify-between transition-colors">
      {/* Logo */}
      <h1
        className="text-2xl font-bold text-blue-600 cursor-pointer select-none"
        onClick={() => navigate(role === "admin" ? "/admin" : "/")}
      >
        ElectroMart
      </h1>

      <div className="flex items-center gap-6">
        {/* Light/Dark toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
          title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
        >
          {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        {/* Cart (only for user) */}
        {role === "user" && (
          <button
            onClick={() => navigate("/cart")}
            className="relative text-gray-700 dark:text-gray-200 hover:text-blue-600 transition"
            title="Cart"
          >
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        )}

        {/* Profile */}
        <button
          onClick={() => navigate("/profile")}
          className="flex items-center gap-1 text-gray-700 dark:text-gray-200 hover:text-blue-600 transition"
          title="Profile"
        >
          <UserCircle size={22} />
          <span className="hidden sm:inline">Profile</span>
        </button>

        {/* Logout */}
        <button
          onClick={onLogout}
          className="flex items-center gap-1 text-gray-700 dark:text-gray-200 hover:text-red-600 transition"
          title="Logout"
        >
          <LogOut size={22} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </nav>
  );
}
