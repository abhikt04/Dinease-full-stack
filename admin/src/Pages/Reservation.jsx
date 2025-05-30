import React, { useContext } from 'react';
import { AdminContext } from '../context/AdminContext';
import Loader from '../Components/Loader/Loader';

const Reservation = () => {
  const { bookings, loading, error,  } = useContext(AdminContext);

  if (loading) return <Loader />;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">All Bookings</h2>
      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-3">Table Number</th>
                <th className="p-3">Booking Date & Time</th>
                <th className="p-3">Members</th>
                <th className="p-3">Occasion</th>
                <th className="p-3">Status</th>
                <th className="p-3">User</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{booking.tableNumber}</td>
                  <td className="p-3">{new Date(booking.bookingDateTime).toLocaleString()}</td>
                  <td className="p-3">{booking.members}</td>
                  <td className="p-3">{booking.occasion}</td>
                  <td className="p-3">{booking.arrivalStatus}</td>
                  <td className="p-3">
                    {booking.userId ? (
                      <span>{booking.userId.name}</span>
                    ) : (
                      'No User'
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Reservation;
