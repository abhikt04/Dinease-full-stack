import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AdminContext } from '../../context/AdminContext';
import {
  FaUtensils,
  FaBookOpen,
  FaClipboardList,
  FaCalendarCheck,
  FaCog,
  FaPlus,
} from 'react-icons/fa';

const Sidebar = () => {
  const { aToken } = useContext(AdminContext);

  if (!aToken) return null;

  const navItems = [
    { path: '/admin-dashboard', label: 'Dashboard', icon: <FaUtensils /> },
    { path: '/reservation', label: 'Reservations', icon: <FaCalendarCheck /> },
    { path: '/orders', label: 'Orders', icon: <FaClipboardList /> },
    { path: '/menulist', label: 'Menu', icon: <FaBookOpen /> },
    { path: '/add-menu-item', label: 'Add Menu Item', icon: <FaPlus /> }, // New item
    { path: '/settings', label: 'Settings', icon: <FaCog /> },
  ];

  return (
   <div className="h-screen w-60 bg-white px-4 py-6 shadow-md">
  <ul className="space-y-3">
    {navItems.map((item, index) => (
      <NavLink
        to={item.path}
        key={index}
        className={({ isActive }) =>
          `flex items-center space-x-3 px-4 py-2 rounded-md transition-all ${
            isActive
              ? 'bg-orange-50 text-yellow-600 font-semibold'
              : 'text-gray-700 hover:bg-gray-100'
          }`
        }
      >
        <span className="text-lg">{item.icon}</span>
        <span>{item.label}</span>
      </NavLink>
    ))}
  </ul>
</div>

  );
};

export default Sidebar;
