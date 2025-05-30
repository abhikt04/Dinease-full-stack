import React, { useState, useEffect } from "react";
import { assets } from "../assets/asset";
import { useAppContext } from "../context/AppContext";
import axios from "axios";

const Menu = () => {
  const [menuData, setMenuData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All Items");
  const {
    cartItems,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useAppContext();

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/users/menu");
        setMenuData(res.data);
      } catch (error) {
        console.error("Failed to fetch menu", error);
      }
    };
    fetchMenu();
  }, []);

  const categories = ["All Items", ...new Set(menuData.map((item) => item.category))];

  const filteredMenu =
    selectedCategory === "All Items"
      ? menuData
      : menuData.filter((item) => item.category === selectedCategory);

  return (
    <div className="p-6 bg-white-100 min-h-screen">
      <div className="mb-6">
        <label className="text-lg font-semibold mr-2">Category:</label>
        <select
          className="p-3 border border-gray-300 rounded-lg text-lg"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div>
        {filteredMenu.map((item) => {
          const inCart = cartItems.find((ci) => ci._id === item._id);
          return (
            <div
              key={item._id}
              className="flex items-center justify-between bg-white p-5 mb-4 border-2 border-dashed border-gray-400 rounded-lg shadow-md"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-28 h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 rounded-lg object-cover"
              />

              <div className="flex-1 ml-6">
                <h3 className="text-xl font-bold">{item.name}</h3>
                <p className="text-gray-500 text-lg">{item.category}</p>

                <div className="flex items-center mt-1">
                  {[...Array(5)].map((_, index) => (
                    <img
                      key={index}
                      src={assets.rating}
                      alt="star"
                      className={`w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 ${
                        index >= item.rating ? "hidden" : ""
                      }`}
                    />
                  ))}
                </div>

                <p className="text-orange-500 text-lg font-bold mt-1">₹{item.price}</p>
              </div>

              {!inCart ? (
                <button
                  className="bg-orange-500 text-white px-5 py-3 text-lg rounded-lg hover:bg-orange-600"
                  onClick={() =>
                    addToCart({
                      _id: item._id,
                      name: item.name,
                      price: item.price,
                      image: item.image,
                    })
                  }
                >
                  Add
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => decreaseQuantity(item._id)}
                    className="bg-gray-300 px-3 py-1 text-lg rounded-lg"
                  >
                    -
                  </button>
                  <span className="text-xl font-semibold">{inCart.quantity}</span>
                  <button
                    onClick={() => increaseQuantity(item._id)}
                    className="bg-gray-300 px-3 py-1 text-lg rounded-lg"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="text-red-500 underline ml-3"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Menu;
