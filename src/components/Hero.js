// src/components/Hero.js
import React from 'react';
import { Link } from 'react-router-dom';
import PizzaBg from '../assets/pizza.jpeg';

function Hero() {
  return (
    <div 
      className="relative bg-cover bg-center h-[600px] flex items-center"
      style={{ backgroundImage: `url(${PizzaBg})` }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      <div className="container mx-auto px-4 relative z-10 text-white">
        <div className="max-w-2xl animate-fadeIn">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight animate-slideUp">
            Pizza to Fit <span className="text-yellow-300">Any Taste</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-xl opacity-90 animate-slideUp animation-delay-200">
            Fresh ingredients, authentic recipes, and a passion for the perfect slice - that's Pedro's Pizzeria.
          </p>
          <div className="animate-slideUp animation-delay-300">
            <Link 
              to="/menu" 
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-md text-lg font-medium transition-all duration-300 transform hover:scale-105 inline-flex items-center group"
            >
              Order Now
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Decorative element */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black to-transparent opacity-70"></div>
    </div>
  );
}

export default Hero;