import React, { useContext, useState } from 'react';
import { assets } from '../assets/asset';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import { AdminContext } from '../context/AdminContext';

const AddMenuItem = () => {
  const [menuImg, setMenuImg] = useState(null); // store actual File
  const [previewImg, setPreviewImg] = useState(null); // preview URL
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [rating, setRating] = useState('');
  const [category, setCategory] = useState('Indian Curry');

  const { backendUrl, aToken } = useContext(AdminContext);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setMenuImg(file); // actual file
      setPreviewImg(URL.createObjectURL(file)); // preview
    }
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (!menuImg) {
        return toast.error('Image not Selected');
      }

      const formdata = new FormData();
      formdata.append('image', menuImg);
      formdata.append('name', name);
      formdata.append('price', Number(price));
      formdata.append('rating', rating);
      formdata.append('category', category);

      formdata.forEach((value, key) => {
        console.log(`${key} : ${value}`);
      });

      console.log("Token:", aToken);

      const { data } = await axios.post(
        `${backendUrl}/api/admin/addmenu`,
        formdata,
        {
          headers: {
            Authorization: `Bearer ${aToken}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      console.log("Server Response:", data); // Check the response

      // Check if the response contains success status and message
      if (data.success === true) {
        toast.success(data.message || 'Item added successfully');
      } else {
        toast.error(data.message || 'Failed to add item');
      }
      
    } catch (error) {
      console.error('Error submitting the form:', error);
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error('Something went wrong!');
      }
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="m-5 w-full">
      <p className="mb-4 text-2xl font-semibold text-gray-800">Add Menu Item</p>

      <div className="bg-white px-8 py-8 border border-gray-200 rounded-xl shadow-md w-full max-w-4xl max-h-[800vh] overflow-y-auto">
        {/* Image Upload */}
        <div className="mb-6">
          <label htmlFor="menu-img" className="cursor-pointer flex flex-col items-center">
            <img
              className="w-32 h-32 object-cover bg-gray-100 hover:bg-gray-200 rounded-full border shadow-sm transition-all duration-200"
              src={previewImg || assets.upload_area}
              alt="Upload Preview"
            />
          </label>
          <input
            type="file"
            id="menu-img"
            className="mt-2 hidden"
            accept="image/*"
            onChange={handleImageChange}
          />
          <p className="mt-2 text-sm text-gray-500 text-center">Upload menu image</p>
        </div>

        {/* Item Name */}
        <div className="mb-6">
          <p className="font-medium text-gray-700 mb-1">Item Name</p>
          <input
            type="text"
            placeholder="Enter item name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>

        {/* Item Price */}
        <div className="mb-6">
          <p className="font-medium text-gray-700 mb-1">Item Price</p>
          <input
            type="text"
            placeholder="Enter item price"
            required
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>

        {/* Item Rating */}
        <div className="mb-6">
          <p className="font-medium text-gray-700 mb-1">Item Rating (0.0 - 5.0)</p>
          <input
            type="text"
            placeholder="Enter item rating"
            value={rating}
            onChange={(e) => {
              const val = e.target.value;
              if (val === '' || /^\d*\.?\d*$/.test(val)) {
                setRating(val);
              }
            }}
            onBlur={() => {
              const num = parseFloat(rating);
              if (isNaN(num) || num < 0 || num > 5) {
                toast.error('Please enter a valid rating between 0.0 and 5.0');
                setRating('');
              } else {
                setRating(num.toFixed(1));
              }
            }}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>

        {/* Item Category */}
        <div className="mb-8">
          <p className="font-medium text-gray-700 mb-1">Item Category</p>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          >
            <option value="Indian Curry">Indian Curry</option>
            <option value="Fast Food">Fast Food</option>
            <option value="Snacks">Snacks</option>
            <option value="Drinks">Drinks</option>
            <option value="Dessert">Dessert</option>
            <option value="Chinese">Chinese</option>
            <option value="Italian">Italian</option>
            <option value="Main Course">Main Course</option>
            <option value="Salads">Salads</option>
            <option value="Soups">Soups</option>
            <option value="Appetizers">Appetizers</option>
            <option value="Beverages">Beverages</option>
            <option value="Vegetarian">Vegetarian</option>
            <option value="Street Food">Street Food</option>
          </select>
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition duration-200"
          >
            Add Item
          </button>
        </div>
      </div>
    </form>
  );
};

export default AddMenuItem;
