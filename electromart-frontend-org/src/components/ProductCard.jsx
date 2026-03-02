import React from "react";
import { motion } from "framer-motion";

export default function ProductCard({ product, onAdd }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="bg-white/90 backdrop-blur-sm rounded-xl shadow-md overflow-hidden transition"
    >
      <div className="h-48 flex items-center justify-center bg-gray-50">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-44 object-contain"
        />
      </div>
      <div className="p-4 flex flex-col">
        <h3 className="font-semibold text-gray-800 text-lg">
          {product.title}
        </h3>
        <p className="text-gray-500 text-sm flex-1 mt-1">
          {product.description || "No description"}
        </p>
        <div className="flex items-center justify-between mt-3">
          <div className="font-bold text-blue-600 text-lg">₹{product.price}</div>
          <button
            onClick={() => onAdd(product)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
}
