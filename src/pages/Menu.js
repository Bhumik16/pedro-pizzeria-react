import React, { useState } from "react";
import { menuItems } from "../helpers/MenuList";
import MenuItem from "../components/MenuItem";

function Menu() {
  const [filter, setFilter] = useState("all");

  const categories = [
    { id: "all", name: "All Pizzas" },
    { id: "vegetarian", name: "Vegetarian" },
    { id: "meat", name: "Meat Lovers" },
    { id: "gourmet", name: "Gourmet" },
  ];

  // Simple filtering logic (would need to be adapted based on your actual data)
  const filteredItems =
    filter === "all"
      ? menuItems
      : menuItems.filter((item) => {
          if (filter === "vegetarian") return item.id === 2 || item.id === 4 || item.id ===8;
          if (filter === "meat")
            return item.id === 1 || item.id === 3 || item.id === 5 || item.id === 7;
          if (filter === "gourmet") return item.id === 6 || item.id === 8;
          return true;
        });

  return (
    <div className="bg-gray-50 py-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Our Menu</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our wide range of handcrafted pizzas made with the freshest
            ingredients and baked to perfection
          </p>
        </div>

        <div className="flex justify-center mb-8 overflow-x-auto">
          <div className="flex space-x-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`px-4 py-2 rounded-full transition ${
                  filter === category.id
                    ? "bg-red-600 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <MenuItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Menu;
