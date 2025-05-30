import { createContext, useState, useEffect } from "react";

// Create the context
export const AdminContext = createContext();

// Create the provider component
const AdminContextProvider = ({ children }) => {
  const [aToken, setAToken] = useState(() => localStorage.getItem('aToken') || '');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  // Sync token state with localStorage
  useEffect(() => {
    if (aToken) {
      localStorage.setItem('aToken', aToken);
    } else {
      localStorage.removeItem('aToken');
    }
  }, [aToken]);

  // Fetch bookings when component mounts or token changes
  useEffect(() => {
    const fetchBookings = async () => {
      if (!aToken) return;

      try {
        const response = await fetch(`${backendUrl}/api/admin/getAllBookings`, {
          headers: {
            'Authorization': `Bearer ${aToken}`,
          },
        });
        const data = await response.json();

        if (response.ok) {
          setBookings(data);
        } else {
          setError(data.message || 'Failed to fetch bookings');
        }
      } catch (error) {
        setError('Error fetching bookings: ' + error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [aToken, backendUrl]);

  const value = {
    aToken,
    setAToken,
    bookings,
    loading,
    error,
    backendUrl, // ✅ Include this
  };
  

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};

export default AdminContextProvider;
