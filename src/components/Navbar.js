import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import Logo from "../assets/pizzaLogo.png";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import Cart from "./Cart";

function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const { cartCount } = useContext(CartContext);

  const toggleMenu = () => {
    setOpenMenu(!openMenu);
  };

  const toggleCart = () => {
    setShowCart(!showCart);
  };

  return (
    <nav className="bg-red-700 text-white sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <img src={Logo} alt="Pedro's Pizzeria" className="h-14 mr-2" />
          <span className="text-xl font-bold hidden sm:block">
            Pedro's Pizzeria
          </span>
        </Link>

        <div className="hidden md:flex space-x-8">
          <Link
            to="/"
            className="hover:text-yellow-300 transition"
          >
            Home
          </Link>
          <Link
            to="/menu"
            className="hover:text-yellow-300 transition"
          >
            Menu
          </Link>
          <Link
            to="/about"
            className="hover:text-yellow-300 transition"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="hover:text-yellow-300 transition"
          >
            Contact
          </Link>
        </div>

        <div className="flex items-center">
          <button
            onClick={toggleCart}
            className="relative p-2 mr-2 text-white hover:text-yellow-300 transition"
          >
            <FaShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-yellow-400 text-red-700 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button
            className="md:hidden text-white"
            onClick={toggleMenu}
          >
            {openMenu ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {openMenu && (
        <div className="md:hidden bg-red-800 px-4 py-2">
          <div className="flex flex-col space-y-3">
            <Link
              to="/"
              className="py-2 hover:text-yellow-300 transition"
              onClick={() => setOpenMenu(false)}
            >
              Home
            </Link>
            <Link
              to="/menu"
              className="py-2 hover:text-yellow-300 transition"
              onClick={() => setOpenMenu(false)}
            >
              Menu
            </Link>
            <Link
              to="/about"
              className="py-2 hover:text-yellow-300 transition"
              onClick={() => setOpenMenu(false)}
            >
              About
            </Link>
            <Link
              to="/contact"
              className="py-2 hover:text-yellow-300 transition"
              onClick={() => setOpenMenu(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      )}

      {/* Cart Sidebar */}
      {showCart && <Cart onClose={toggleCart} />}
    </nav>
  );
}

export default Navbar;
