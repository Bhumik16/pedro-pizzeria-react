// src/components/CartItem.js
import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa';

function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useContext(CartContext);
  
  const handleIncrement = () => {
    updateQuantity(item.id, item.quantity + 1);
  };
  
  const handleDecrement = () => {
    updateQuantity(item.id, item.quantity - 1);
  };

  return (
    <div className="flex items-center p-2 border rounded-lg shadow-sm">
      <img 
        src={item.image} 
        alt={item.name} 
        className="w-20 h-20 object-cover rounded-md mr-3" 
      />
      <div className="flex-1">
        <h3 className="font-medium text-gray-800">{item.name}</h3>
        <p className="text-gray-500 text-sm">${item.price.toFixed(2)}</p>
        <div className="flex items-center mt-2">
          <button 
            onClick={handleDecrement}
            className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition"
          >
            <FaMinus size={12} />
          </button>
          <span className="mx-2 min-w-[30px] text-center text-gray-800">{item.quantity}</span>
          <button 
            onClick={handleIncrement}
            className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition"
          >
            <FaPlus size={12} />
          </button>
          <button 
            onClick={() => removeFromCart(item.id)}
            className="ml-4 text-red-500 hover:text-red-700 transition"
          >
            <FaTrash size={16} />
          </button>
        </div>
      </div>
      <div className="font-medium text-gray-800">
        ${(item.price * item.quantity).toFixed(2)}
      </div>
    </div>
  );
}

export default CartItem;