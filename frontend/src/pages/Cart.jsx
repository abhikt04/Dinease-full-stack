import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAppContext } from "../context/AppContext";

const Cart = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedBookingId, setSelectedBookingId] = useState(null);
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart } = useAppContext();

  useEffect(() => {
    const fetchBookings = async () => {
      const token = localStorage.getItem('token');

      if (!token) {
        toast.error("Please log in first!");
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get('http://localhost:4000/api/bookings/mybookings', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const bookingsWithRupees = response.data.map((booking) =>
          booking.totalAmount
            ? { ...booking, totalAmount: booking.totalAmount / 100 }
            : booking
        );

        setBookings(bookingsWithRupees);
      } catch (err) {
        if (err.response?.status === 404) {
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

  const placeOrder = async () => {
    if (!selectedBookingId) {
      toast.error("Please select a booking before placing the order.");
      return;
    }

    if (cartItems.length === 0) {
      toast.error("Your cart is empty.");
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      toast.error("Please log in first!");
      return;
    }

    const totalAmount = cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );

    const totalAmountInPaise = Math.round(totalAmount * 100);
    if (totalAmountInPaise < 3000) {
      toast.error("Total amount must be at least ₹30.");
      return;
    }

    const orderData = {
      items: cartItems.map((item) => ({
        ...item,
        foodId: item._id,
      })),
      totalAmount: totalAmountInPaise,
      bookingId: selectedBookingId,
    };

    try {
      const response = await axios.post('http://localhost:4000/api/orders/order', orderData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success(response.data.message);
      if (response.data.sessionUrl) {
        window.location.href = response.data.sessionUrl;
      } else {
        toast.error("Stripe session URL not received.");
      }
    } catch {
      toast.error("Failed to place the order. Please try again.");
    }
  };

  if (loading) return <p className="text-center mt-10 text-gray-600 text-lg">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  const totalPriceCart = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="px-4 md:px-12 py-10 bg-gray-100 min-h-screen">
      {/* Bookings Section */}
      <section>
        <h2 className="text-3xl font-bold text-gray-800 mb-4 border-b pb-2">Your Bookings</h2>

        {bookings.length === 0 ? (
          <p className="text-lg text-gray-600">
            You haven't made any bookings yet. Please make a booking first.
          </p>
        ) : bookings.filter(b => b.hasOrderedFood).length === 0 ? (
          <p className="text-lg text-gray-600">No bookings with food orders found.</p>
        ) : (
          <div className="grid gap-6">
            {bookings
              .filter(b => b.hasOrderedFood)
              .map((booking) => (
                <div
                  key={booking._id}
                  className={`bg-white p-6 rounded-xl shadow-md border hover:shadow-lg transition-all duration-200 flex items-start justify-between gap-4 ${
                    selectedBookingId === booking._id ? 'border-blue-500' : ''
                  }`}
                >
                  <div>
                    <h3 className="text-xl font-semibold text-blue-700 mb-1">Table {booking.tableNumber}</h3>
                    <p className="text-gray-600">
                      Booking Date:{" "}
                      <span className="font-medium">
                        {new Date(booking.bookingDateTime).toLocaleString()}
                      </span>
                    </p>
                    <p className="text-gray-700">Members: <span className="font-semibold">{booking.members}</span></p>
                    <p className="text-gray-600">Occasion: {booking.occasion}</p>
                    <p className="text-green-600 font-bold mt-2">Ordered Food: Yes</p>
                    {booking.totalAmount && (
                      <p className="text-gray-800 font-semibold mt-1">
                        Total Amount: ₹{booking.totalAmount.toFixed(2)}
                      </p>
                    )}
                  </div>

                  <input
                    type="radio"
                    name="booking"
                    value={booking._id}
                    checked={selectedBookingId === booking._id}
                    onChange={() => setSelectedBookingId(booking._id)}
                    className="mt-2 accent-blue-600 w-5 h-5"
                  />
                </div>
              ))}
          </div>
        )}
      </section>

      {/* Divider */}
      <hr className="my-10 border-gray-300" />

      {/* Cart Section */}
      <section>
        <h2 className="text-3xl font-bold text-gray-800 mb-4 border-b pb-2">Your Cart</h2>

        {cartItems.length === 0 ? (
          <p className="text-lg text-gray-600">Your cart is empty.</p>
        ) : (
          <div className="grid gap-6">
            {cartItems.map((item) => (
              <div
                key={item._id}
                className="flex flex-col md:flex-row items-center justify-between bg-white p-6 rounded-xl shadow-md border hover:shadow-lg transition-all duration-200"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 rounded-lg object-cover mb-4 md:mb-0"
                />

                <div className="flex-1 md:ml-6 text-center md:text-left">
                  <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-orange-500 font-bold text-xl mt-1">₹{item.price.toFixed(2)}</p>
                  <div className="flex justify-center md:justify-start items-center gap-3 mt-3">
                    <button
                      onClick={() => decreaseQuantity(item._id)}
                      className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-md text-lg font-semibold"
                    >
                      −
                    </button>
                    <span className="text-lg font-medium">{item.quantity}</span>
                    <button
                      onClick={() => increaseQuantity(item._id)}
                      className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-md text-lg font-semibold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item._id)}
                  className="text-red-500 underline hover:text-red-700 mt-4 md:mt-0"
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="mt-8 text-right">
              <h3 className="text-2xl font-bold text-gray-800">
                Total for Cart: <span className="text-blue-700">₹{totalPriceCart.toFixed(2)}</span>
              </h3>
            </div>

            <div className="mt-6 text-right">
              <button
                onClick={placeOrder}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Place Order
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default Cart;
