// src/pages/ItemDetail.js
// Keep the imports and basic structure the same, but enhance the UI
import React, { useState, useContext, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { menuItems } from '../helpers/MenuList';
import { FaArrowLeft, FaShoppingCart, FaLeaf, FaFire } from 'react-icons/fa';
import MenuItem from '../components/MenuItem';

function ItemDetail() {
  // Keep existing state and hooks
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState('description');
  
  const item = menuItems.find(item => item.id === parseInt(id));
  
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    // Reset state when id changes
    setQuantity(1);
    setAdded(false);
    setActiveTab('description');
  }, [id]);
  
  if (!item) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Pizza not found</h2>
        <button 
          onClick={() => navigate('/menu')}
          className="bg-red-600 text-white px-6 py-2 rounded-md hover:bg-red-700 transition"
        >
          Back to Menu
        </button>
      </div>
    );
  }
  
  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(item);
    }
    setAdded(true);
    
    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  return (
    <div className="bg-gray-50 py-10">
      <div className="container mx-auto px-4">
        <button 
          onClick={() => navigate('/menu')}
          className="flex items-center text-gray-600 hover:text-red-600 mb-6 transition-colors group"
        >
          <FaArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Menu
        </button>
        
        <div className="bg-white rounded-lg shadow-lg overflow-hidden animate-fadeIn">
          <div className="md:flex">
            <div className="md:w-1/2 relative overflow-hidden group">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300"></div>
            </div>
            <div className="md:w-1/2 p-6 md:p-8">
              <div className="animate-slideRight">
                <span className="inline-block bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-medium mb-2">Best Seller</span>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">{item.name}</h1>
                <div className="flex items-center mb-4">
                  <span className="text-2xl font-bold text-red-600">${item.price.toFixed(2)}</span>
                  <div className="ml-4 flex items-center text-yellow-500">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg key={star} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="ml-2 text-gray-600 text-sm">(24 reviews)</span>
                  </div>
                </div>
              </div>
              
              {/* Tabs for different content */}
              <div className="mb-6 border-b">
                <div className="flex space-x-8">
                  <button 
                    onClick={() => setActiveTab('description')}
                    className={`pb-2 font-medium ${activeTab === 'description' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    Description
                  </button>
                  <button 
                    onClick={() => setActiveTab('ingredients')}
                    className={`pb-2 font-medium ${activeTab === 'ingredients' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    Ingredients
                  </button>
                  <button 
                    onClick={() => setActiveTab('nutrition')}
                    className={`pb-2 font-medium ${activeTab === 'nutrition' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    Nutrition
                  </button>
                </div>
              </div>
              
              {/* Tab content */}
              <div className="mb-8 min-h-[150px]">
                {activeTab === 'description' && (
                  <div className="animate-fadeIn">
                    <p className="text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="mt-4 flex space-x-4">
                      <div className="flex items-center text-gray-600">
                        <FaFire className="text-orange-500 mr-2" />
                        <span>Wood-fired</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <FaLeaf className="text-green-500 mr-2" />
                        <span>Fresh ingredients</span>
                      </div>
                    </div>
                  </div>
                )}
                
                {activeTab === 'ingredients' && (
                  <div className="animate-fadeIn">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Premium Ingredients:</h3>
                    <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
                      {item.ingredients.map((ingredient, index) => (
                        <li key={index} className="flex items-center">
                          <span className="w-2 h-2 bg-red-600 rounded-full mr-2"></span>
                          <span className="text-gray-700">{ingredient}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-sm text-gray-500 italic">All ingredients are locally sourced when possible.</p>
                  </div>
                )}
                
                {activeTab === 'nutrition' && item.nutrition && (
                  <div className="animate-fadeIn">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Nutrition Facts (Per Slice):</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 px-4 py-3 rounded-md border border-gray-100">
                        <span className="block text-sm text-gray-500">Calories</span>
                        <span className="font-semibold text-lg">{item.nutrition.calories}</span>
                      </div>
                      <div className="bg-gray-50 px-4 py-3 rounded-md border border-gray-100">
                        <span className="block text-sm text-gray-500">Protein</span>
                        <span className="font-semibold text-lg">{item.nutrition.protein}</span>
                      </div>
                      <div className="bg-gray-50 px-4 py-3 rounded-md border border-gray-100">
                        <span className="block text-sm text-gray-500">Carbs</span>
                        <span className="font-semibold text-lg">{item.nutrition.carbs}</span>
                      </div>
                      <div className="bg-gray-50 px-4 py-3 rounded-md border border-gray-100">
                        <span className="block text-sm text-gray-500">Fat</span>
                        <span className="font-semibold text-lg">{item.nutrition.fat}</span>
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-gray-500 italic">Values are approximate and may vary.</p>
                  </div>
                )}
              </div>
              
              <div className="flex items-center mb-6">
                <span className="mr-4 font-medium">Quantity:</span>
                <div className="flex items-center border rounded-md overflow-hidden">
                  <button 
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    className="px-4 py-2 bg-gray-50 hover:bg-gray-100 transition-colors border-r"
                  >
                    -
                  </button>
                  <span className="px-6 py-2 font-medium">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(prev => prev + 1)}
                    className="px-4 py-2 bg-gray-50 hover:bg-gray-100 transition-colors border-l"
                  >
                    +
                  </button>
                </div>
              </div>
              
              <button
                onClick={handleAddToCart}
                className={`w-full py-3 px-4 rounded-md flex items-center justify-center transition-all duration-300 ${
                  added 
                    ? 'bg-green-500 text-white' 
                    : 'bg-red-600 text-white hover:bg-red-700 hover:shadow-lg'
                }`}
              >
                <FaShoppingCart className={`mr-2 ${added ? 'animate-bounce' : ''}`} />
                {added ? 'Added to Cart!' : 'Add to Cart'}
              </button>
              
              <div className="mt-6 text-center text-sm text-gray-500">
                Free delivery on orders over $30
              </div>
            </div>
          </div>
        </div>
        
        {/* You might also like section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">You Might Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {menuItems
              .filter(menuItem => menuItem.id !== item.id)
              .slice(0, 4)
              .map(relatedItem => (
                <MenuItem key={relatedItem.id} item={relatedItem} />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemDetail;