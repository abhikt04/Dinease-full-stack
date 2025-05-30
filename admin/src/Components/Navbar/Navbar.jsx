import React, { useContext } from 'react';
import { FaUtensils } from 'react-icons/fa';
import { AdminContext } from '../../context/AdminContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { aToken, setAToken } = useContext(AdminContext);

const nevigate = useNavigate()

  const logout = () => {
    if (aToken) {
        nevigate('/')
      setAToken('');
      localStorage.removeItem('aToken');
    }
  };

  return (
    <div className="flex items-center justify-between px-6 py-3 shadow-md bg-white flex-wrap">
      {/* Left: Logo + Title */}
      <div className="flex items-center space-x-3">
        <FaUtensils className="text-2xl text-yellow-600" />
        <span className="text-lg font-semibold text-gray-800">Restaurant Admin</span>
      </div>

      {/* Center: Search Bar */}
      <div className="flex-1 px-6">
        <input
          type="text"
          placeholder="Search..."
          className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
        />
      </div>

      {/* Right: Admin Status + Logout Button */}
      <div className="flex items-center space-x-4">
        <p className="text-gray-800 font-medium hidden sm:block">
          {aToken ? 'Admin Logged In' : 'Not Logged In'}
        </p>
        {aToken && (
          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-md"
          >
            Log Out
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
