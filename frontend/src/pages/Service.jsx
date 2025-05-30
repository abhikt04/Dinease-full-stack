import React, { useEffect, useState } from 'react';
import './CSS/Service.css'
import axios from 'axios';
import { assets } from '../assets/asset';

const Service = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState(null);
  const [editBookingData, setEditBookingData] = useState({
    tableNumber: '',
    bookingDateTime: '',
    members: '',
    occasion: '',
    arrivalStatus: '',
    paymentStatus: '',
    hasOrderedFood: false,
  });

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError('No token found. Please login.');
          setLoading(false);
          return;
        }

        const response = await axios.get('http://localhost:4000/api/bookings/mybookings', {
          headers: { Authorization: `Bearer ${token}` }
        });

        setBookings(response.data);
      } catch (err) {
        if (err.response && err.response.status === 404) {
          setBookings([]);
        } else {
          setError('Failed to fetch bookings: ' + err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const handleConfirmDelete = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:4000/api/bookings/${selectedBookingId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBookings(prev => prev.filter(booking => booking._id !== selectedBookingId));
      setShowDeleteModal(false);
    } catch (err) {
      alert('Failed to delete booking');
      console.error(err);
    }
  };

  // Open edit modal & prefill form with selected booking data
  const handleEditClick = (booking) => {
    setSelectedBookingId(booking._id);
    setEditBookingData({
      tableNumber: booking.tableNumber,
      bookingDateTime: new Date(booking.bookingDateTime).toISOString().slice(0,16), // format for input[type=datetime-local]
      members: booking.members,
      occasion: booking.occasion,
      arrivalStatus: booking.arrivalStatus,
      paymentStatus: booking.paymentStatus,
      hasOrderedFood: booking.hasOrderedFood || false,  // Added here for display only
    });
    setShowEditModal(true);
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditBookingData(prev => ({ ...prev, [name]: value }));
  };

  // Submit updated booking to backend
  const handleUpdateBooking = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');

      // Only send editable fields in update (exclude paymentStatus & hasOrderedFood)
      const updateData = {
        tableNumber: editBookingData.tableNumber,
        bookingDateTime: editBookingData.bookingDateTime,
        members: editBookingData.members,
        occasion: editBookingData.occasion,
        arrivalStatus: editBookingData.arrivalStatus,
      };

      const response = await axios.put(`http://localhost:4000/api/bookings/${selectedBookingId}`, updateData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Update bookings state with updated booking
      setBookings(prev =>
        prev.map(booking =>
          booking._id === selectedBookingId ? response.data : booking
        )
      );
      setShowEditModal(false);
    } catch (err) {
      alert('Failed to update booking');
      console.error(err);
    }
  };

  if (loading) return <p>Loading bookings...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="service-container">
      <h2>My Bookings</h2>
      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <div className="service-table-container">
          <table className="service-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Table No.</th>
                <th>Booking Date</th>
                <th>Members</th>
                <th>Occasion</th>
                <th>Arrival Status</th>
                <th>Payment Status</th>
                <th>Has Ordered Food</th> {/* New Column */}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking, index) => (
                <tr key={booking._id}>
                  <td>{index + 1}</td>
                  <td>{booking.tableNumber}</td>
                  <td>{new Date(booking.bookingDateTime).toLocaleString()}</td>
                  <td>{booking.members}</td>
                  <td>{booking.occasion}</td>
                  <td>{booking.arrivalStatus}</td>
                  <td>{booking.paymentStatus}</td>
                  <td>{booking.hasOrderedFood ? 'Yes' : 'No'}</td>
             <td className="flex items-center space-x-4 ">
  <img
    src={assets.edit}
    onClick={() => handleEditClick(booking)}
    alt="Edit"
    className="cursor-pointer w-8 h-8 ml-2  "
    
  />
  <img
    src={assets.Delete}
    onClick={() => {
      setSelectedBookingId(booking._id);
      setShowDeleteModal(true);
    }}
    alt="Delete"
    className="cursor-pointer w-8 h-8 ml-2"
  />
</td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Delete confirmation modal */}
      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Confirm Deletion</h3>
            <p>Are you sure you want to delete this booking?</p>
            <div className="modal-actions">
              <button onClick={() => setShowDeleteModal(false)} className="cancel-button">
                Cancel
              </button>
              <button onClick={handleConfirmDelete} className="confirm-delete-button">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit booking modal */}
   {showEditModal && (
  <div className="fixed inset-0 bg-transparent bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-[999]">
    <div
      className="bg-white rounded-lg shadow-lg w-full max-w-5xl p-4 mx-4 max-h-[90vh] overflow-y-auto"
      style={{ border: '1px solid #E6F7FF' }}
    >
      <h3 className="text-lg font-semibold mb-4 text-gray-900 text-center">Edit Booking</h3>
      <form onSubmit={handleUpdateBooking} className="flex flex-wrap gap-4">
        {/* Table Number */}
        <label className="flex flex-col w-1/4 min-w-[150px]">
          <span className="text-sm text-gray-700 mb-1">Table Number:</span>
          <input
            type="number"
            name="tableNumber"
            value={editBookingData.tableNumber}
            onChange={handleInputChange}
            required
            className="rounded border border-gray-300 px-2 py-1 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#E6F7FF]"
          />
        </label>

        {/* Booking Date & Time */}
        <label className="flex flex-col w-1/3 min-w-[220px]">
          <span className="text-sm text-gray-700 mb-1">Booking Date & Time:</span>
          <input
            type="datetime-local"
            name="bookingDateTime"
            value={editBookingData.bookingDateTime}
            onChange={handleInputChange}
            required
            className="rounded border border-gray-300 px-2 py-1 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#E6F7FF]"
          />
        </label>

        {/* Members */}
        <label className="flex flex-col w-1/6 min-w-[100px]">
          <span className="text-sm text-gray-700 mb-1">Members:</span>
          <input
            type="number"
            name="members"
            value={editBookingData.members}
            onChange={handleInputChange}
            required
            className="rounded border border-gray-300 px-2 py-1 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#E6F7FF]"
          />
        </label>

        {/* Occasion */}
        <label className="flex flex-col w-1/3 min-w-[180px]">
          <span className="text-sm text-gray-700 mb-1">Occasion:</span>
          <input
            type="text"
            name="occasion"
            value={editBookingData.occasion}
            onChange={handleInputChange}
            className="rounded border border-gray-300 px-2 py-1 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#E6F7FF]"
          />
        </label>

        {/* Arrival Status */}
        <label className="flex flex-col w-1/4 min-w-[160px]">
          <span className="text-sm text-gray-700 mb-1">Arrival Status:</span>
          <select
            name="arrivalStatus"
            value={editBookingData.arrivalStatus}
            onChange={handleInputChange}
            required
            className="rounded border border-gray-300 px-2 py-1 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#E6F7FF]"
          >
            <option value="pending">Not Arrived</option>
            <option value="arrived">Arriving</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </label>

        {/* Display-only fields */}
        <label className="flex flex-col w-1/4 min-w-[160px]">
          <span className="text-sm text-gray-700 mb-1">Payment Status:</span>
          <p className="text-sm text-gray-900 mt-1">{editBookingData.paymentStatus}</p>
        </label>

        <label className="flex flex-col w-1/4 min-w-[160px]">
          <span className="text-sm text-gray-700 mb-1">Has Ordered Food:</span>
          <p className="text-sm text-gray-900 mt-1">{editBookingData.hasOrderedFood ? 'Yes' : 'No'}</p>
        </label>

        {/* Buttons */}
        <div className="flex justify-end space-x-3 w-full mt-4">
          <button
            type="button"
            onClick={() => setShowEditModal(false)}
            className="px-4 py-1 rounded bg-gray-200 text-gray-700 hover:bg-gray-300 text-sm"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-1 rounded bg-[#E6F7FF] text-[#007ACC] font-medium hover:bg-[#ccefff] text-sm"
          >
            Update
          </button>
        </div>
      </form>
    </div>
  </div>
)}



    </div>
  );
};

export default Service;
