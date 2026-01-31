import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { FaShoppingCart } from "react-icons/fa";

function MenuItem({ item }) {
  const { addToCart } = useContext(CartContext);
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(item);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  return (
    <Link
      to={`/menu/${item.id}`}
      className="block bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300"></div>
        <div className="absolute bottom-0 left-0 p-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
          <p className="font-bold">View Details</p>
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-semibold text-gray-800 group-hover:text-red-600 transition-colors duration-300">
            {item.name}
          </h3>
          <span className="font-bold text-red-600 bg-red-50 px-2 py-1 rounded-full">
            ${item.price.toFixed(2)}
          </span>
        </div>
        <p className="mt-2 text-gray-600 text-sm line-clamp-2">
          {item.description.substring(0, 70)}...
        </p>
        <button
          onClick={handleAddToCart}
          className={`mt-3 w-full py-2 px-4 rounded-md flex items-center justify-center transition-all duration-300 ${
            added
              ? "bg-green-500 text-white"
              : "bg-red-600 text-white hover:bg-red-700"
          }`}
        >
          <FaShoppingCart className={`mr-2 ${added ? "animate-bounce" : ""}`} />
          {added ? "Added to Cart" : "Add to Cart"}
        </button>
      </div>
    </Link>
  );
}

export default MenuItem;
