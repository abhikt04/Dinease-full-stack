import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AdminContext } from '../context/AdminContext';
import Loader from '../Components/Loader/Loader'

// Reusable loading spinner
const LoadingSpinner = () => (
 <Loader />
);

const Menulist = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { backendUrl, aToken } = useContext(AdminContext);

  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        const { data } = await axios.get(`${backendUrl}/api/admin/foods`, {
          headers: {
            Authorization: `Bearer ${aToken}`,
          },
        });
        if (data && data.length > 0) {
          setMenuItems(data);
        } else {
          toast.error('No menu items available');
        }
      } catch (error) {
        toast.error('Error fetching menu items');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenuItems();
  }, [backendUrl, aToken]);

  const deleteItem = async (id) => {
    try {
      const { data } = await axios.delete(`${backendUrl}/api/admin/food/${id}`, {
        headers: {
          Authorization: `Bearer ${aToken}`,
        },
      });
      if (data.success) {
        setMenuItems((prevMenuItems) => prevMenuItems.filter(item => item._id !== id));
        toast.success('Menu item deleted');
      } else {
        toast.error(data.message || 'Failed to delete item');
      }
    } catch (error) {
      toast.error('Error deleting menu item');
      console.error(error);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="menu-list-container px-4 sm:px-8 lg:px-16 py-6 bg-white text-gray-800 min-h-screen">
    <h2 className="text-3xl font-bold mb-6">Menu Items</h2>
  
    <ul className="space-y-8">
      {menuItems.map((item) => (
        <li
          key={item._id}
          className="flex flex-col sm:flex-row gap-6 bg-gray-100 p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
        >
          {/* Image */}
          <div className="w-full sm:w-56 h-48 rounded-xl overflow-hidden">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-fit"
            />
          </div>
  
          {/* Details */}
          <div className="flex-1 text-left space-y-2">
            <h3 className="text-2xl font-semibold">{item.name}</h3>
            <p className="text-gray-700">Category: {item.category}</p>
            <p className="text-gray-700">Price: ₹{item.price}</p>
            <p className="text-yellow-500 font-medium">Rating: ⭐ {item.rating}</p>
          </div>
  
          {/* Delete Button */}
          <div className="flex justify-end sm:justify-center items-center">
            <button
              onClick={() => deleteItem(item._id)}
              className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  </div>
  );
};

export default Menulist;
