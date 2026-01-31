// src/components/FeaturedItems.js
import React from 'react';
import { Link } from 'react-router-dom';
import MenuItem from './MenuItem';
import { featuredPizzas } from '../helpers/MenuList';

function FeaturedItems() {
  // Using only the first 4 items from the menu list
  const featuredItems = featuredPizzas.slice(0, 4);

  return (
    <div className="bg-gray-100 py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-2 relative inline-block">
            Our Popular Pizzas
            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-red-600 rounded-full"></span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Try our most loved creations, made with premium ingredients and crafted to perfection
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredItems.map((item, index) => (
            <div key={item.id} className={`animate-slideUp animation-delay-${index * 100}`} style={{animationDelay: `${index * 100}ms`}}>
              <MenuItem item={item} />
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link 
            to="/menu" 
            className="inline-flex items-center border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white px-6 py-3 rounded-md font-medium transition-all duration-300 group"
          >
            View Full Menu
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default FeaturedItems;