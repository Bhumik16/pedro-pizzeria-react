import React from "react";
import Hero from "../components/Hero";
import FeaturedItems from "../components/FeaturedItems";
import "../styles/tailwind.css";

function Home() {
  return (
    <div>
      <Hero />
      <FeaturedItems />

      <div className="bg-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Why Choose Pedro's Pizzeria?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <div className="text-red-600 text-4xl mb-4">🍕</div>
              <h3 className="text-xl font-semibold mb-2">Authentic Recipes</h3>
              <p className="text-gray-600">
                Our recipes have been perfected over generations, bringing you the
                most authentic Italian flavors.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <div className="text-red-600 text-4xl mb-4">🌿</div>
              <h3 className="text-xl font-semibold mb-2">Fresh Ingredients</h3>
              <p className="text-gray-600">
                We use only the freshest, locally-sourced ingredients to ensure
                maximum flavor in every bite.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <div className="text-red-600 text-4xl mb-4">🚚</div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">
                Hot and fresh pizza delivered to your doorstep in 30 minutes or
                less, guaranteed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
