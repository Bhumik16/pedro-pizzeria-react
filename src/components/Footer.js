import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaHeart,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope
} from "react-icons/fa";
import Logo from "../assets/pizzaLogo.png";

function Footer() {
  const navigate = useNavigate();

  // Function to handle navigation and scroll to top
  const handleNavigation = (path) => {
    navigate(path);
    window.scrollTo(0, 0);
  };

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <Link to="/" className="flex items-center mb-4" onClick={() => window.scrollTo(0, 0)}>
              <img src={Logo} alt="Pedro's Pizzeria" className="h-12 mr-2" />
              <span className="text-xl font-bold">Pedro's Pizzeria</span>
            </Link>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Serving the best pizza in town since 1985. Made with love and the
              freshest ingredients for an unforgettable taste experience.
            </p>
            <div className="flex space-x-4">
              <button
                type="button"
                className="text-gray-400 hover:text-white p-2 bg-gray-800 rounded-full hover:bg-red-600 transition-all duration-300"
                aria-label="Facebook"
                onClick={() => window.open("https://facebook.com", "_blank")}
              >
                <FaFacebook size={18} />
              </button>
              <button
                type="button"
                className="text-gray-400 hover:text-white p-2 bg-gray-800 rounded-full hover:bg-red-600 transition-all duration-300"
                aria-label="Twitter"
                onClick={() => window.open("https://twitter.com", "_blank")}
              >
                <FaTwitter size={18} />
              </button>
              <button
                type="button"
                className="text-gray-400 hover:text-white p-2 bg-gray-800 rounded-full hover:bg-red-600 transition-all duration-300"
                aria-label="Instagram"
                onClick={() => window.open("https://instagram.com", "_blank")}
              >
                <FaInstagram size={18} />
              </button>
              <button
                type="button"
                className="text-gray-400 hover:text-white p-2 bg-gray-800 rounded-full hover:bg-red-600 transition-all duration-300"
                aria-label="YouTube"
                onClick={() => window.open("https://youtube.com", "_blank")}
              >
                <FaYoutube size={18} />
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-800 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => handleNavigation("/")}
                  className="text-gray-400 hover:text-white transition-colors flex items-center group"
                >
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("/menu")}
                  className="text-gray-400 hover:text-white transition-colors flex items-center group"
                >
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Menu
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("/about")}
                  className="text-gray-400 hover:text-white transition-colors flex items-center group"
                >
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("/contact")}
                  className="text-gray-400 hover:text-white transition-colors flex items-center group"
                >
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-800 pb-2">
              Hours
            </h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex justify-between">
                <span>Monday - Thursday:</span>
                <span>11am - 10pm</span>
              </li>
              <li className="flex justify-between">
                <span>Friday - Saturday:</span>
                <span>11am - 11pm</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday:</span>
                <span>12pm - 9pm</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-800 pb-2">
              Contact Us
            </h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start">
                <FaMapMarkerAlt className="text-red-600 mt-1 mr-2 flex-shrink-0" />
                <span>123 Pizza Street, New York, NY 10001</span>
              </li>
              <li className="flex items-center">
                <FaPhone className="text-red-600 mr-2 flex-shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="text-red-600 mr-2 flex-shrink-0" />
                <span>info@pedrospizzeria.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-6 text-center text-gray-400 text-sm">
          <p className="flex items-center justify-center">
            © {new Date().getFullYear()} Pedro's Pizzeria. All rights reserved.
            Made with
            <FaHeart className="mx-1 text-red-600" /> in NYC.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
