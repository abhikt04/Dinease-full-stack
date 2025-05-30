import React, { useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { AdminContext } from '../context/AdminContext';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Settings = () => {
  const { aToken, backendUrl } = useContext(AdminContext);

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Show toast whenever message or error changes
  useEffect(() => {
    if (message) {
      toast.success(message, { autoClose: 3000 });
      setMessage(''); // Clear after showing
    }
    if (error) {
      toast.error(error, { autoClose: 3000 });
      setError(''); // Clear after showing
    }
  }, [message, error]);

  // =================== HANDLE DELETE ACTIONS =========================
  const handleDelete = async (endpoint, label) => {
    if (!aToken) {
      setError('Please log in first!');
      return;
    }

    try {
      const res = await axios.delete(`${backendUrl}/api/admin/${endpoint}`, {
        headers: {
          Authorization: `Bearer ${aToken}`,
        },
      });
      setMessage(`${label}: ${res.data.message}`);
      setError('');
    } catch (err) {
      setError(`${label} failed: ${err.response?.data?.message || err.message}`);
      setMessage('');
    }
  };

  return (
    <div className="settings-container p-6 w-full mx-auto bg-white min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-center">⚙️ Admin Settings</h2>

      <div className="flex flex-col gap-4">
        {[
          {
            label: 'Delete all cancelled bookings',
            path: 'bookings/cancelled',
            message: 'Deleted Cancelled Bookings',
            color: 'red',
          },
          {
            label: 'Delete all pending payment bookings',
            path: 'bookings/pending-payment',
            message: 'Deleted Pending Payment Bookings',
            color: 'yellow',
          },
          {
            label: 'Delete all cancelled orders',
            path: 'orders/cancelled',
            message: 'Deleted Cancelled Orders',
            color: 'red',
          },
          {
            label: 'Delete all pending payment orders',
            path: 'orders/pending-payment',
            message: 'Deleted Pending Payment Orders',
            color: 'yellow',
          },
        ].map(({ label, path, message, color }, i) => {
          const colorClasses = {
            red: 'bg-red-600 hover:bg-red-700',
            yellow: 'bg-yellow-500 hover:bg-yellow-600',
          };

          return (
            <React.Fragment key={i}>
              <div className="flex justify-between items-center bg-white p-2 rounded-lg w-full">
                <span className="text-gray-700">{label}</span>
                <button
                  onClick={() => handleDelete(path, message)}
                  className={`${colorClasses[color]} text-white px-4 py-2 rounded-xl transition duration-300`}
                >
                  Delete
                </button>
              </div>
              <hr className="border-t-2 border-gray-300 my-2" />
            </React.Fragment>
          );
        })}
      </div>

      {/* Log out button */}
      <div className="flex justify-end mt-4">
        <button
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition duration-300"
          // Add onClick logout handler here if needed
        >
          Log out
        </button>
      </div>

      {/* Toast container must be rendered once */}
      <ToastContainer position="top-right" />
    </div>
  );
};

export default Settings;
