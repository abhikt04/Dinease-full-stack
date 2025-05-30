import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AdminContext } from '../context/AdminContext';
import Loader from '../Components/Loader/Loader';
import { assets } from '../assets/asset';

const orderStatusOptions = ['pending', 'preparing', 'ready', 'served', 'cancelled'];
const paymentStatusOptions = ['pending', 'paid', 'failed'];
const occasionOptions = ['Birthday', 'Engagement', 'Anniversary', 'Wedding', 'Not Any Occasion'];
const arrivalStatusOptions = ['Not Arrived', 'Arriving', 'Arrived', 'Seated', 'Completed', 'Cancelled'];

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingOrder, setEditingOrder] = useState(null);
  const { backendUrl, aToken } = useContext(AdminContext);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!aToken) {
        setError('Please log in first!');
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(`${backendUrl}/api/admin/orders`, {
          headers: { Authorization: `Bearer ${aToken}` },
        });
        setOrders(response.data);
      } catch (err) {
        setError(`Failed to fetch orders: ${err.message || 'Unknown error'}`);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [aToken, backendUrl]);

  const handleDelete = async (orderId) => {
    if (!window.confirm('Are you sure you want to delete this order and its booking?')) return;

    try {
      await axios.delete(`${backendUrl}/api/admin/bookings/${orderId}`, {
        headers: { Authorization: `Bearer ${aToken}` },
      });
      setOrders((prev) => prev.filter((o) => o._id !== orderId));
    } catch (err) {
      alert('Failed to delete order: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await axios.patch(
        `${backendUrl}/api/admin/order/${orderId}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${aToken}` } }
      );
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o))
      );
    } catch (err) {
      alert('Failed to update status: ' + (err.response?.data?.message || err.message));
    }
  };

  const openEditModal = (order) => {
    setEditingOrder({ ...order });
  };

  const closeEditModal = () => {
    setEditingOrder(null);
  };

  const handleEditChange = (field, value) => {
    setEditingOrder((prev) => ({ ...prev, [field]: value }));
  };

  const handleBookingChange = (field, value) => {
    setEditingOrder((prev) => ({
      ...prev,
      booking: {
        ...prev.booking,
        [field]: value,
      },
    }));
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!editingOrder) return;

    try {
      await axios.patch(
        `${backendUrl}/api/admin/order/${editingOrder._id}`,
        {
          status: editingOrder.status,
          paymentStatus: editingOrder.paymentStatus,
          tableNumber: editingOrder.tableNumber,
          bookingDateTime: editingOrder.bookingDateTime,
          items: editingOrder.items,
        },
        { headers: { Authorization: `Bearer ${aToken}` } }
      );

      if (editingOrder.bookingId && editingOrder.booking) {
        await axios.patch(
          `${backendUrl}/api/admin/bookings/${editingOrder.bookingId}`,
          {
            members: editingOrder.booking.members,
            occasion: editingOrder.booking.occasion,
            arrivalStatus: editingOrder.booking.arrivalStatus,
          },
          { headers: { Authorization: `Bearer ${aToken}` } }
        );
      }

      setOrders((prev) =>
        prev.map((order) => (order._id === editingOrder._id ? editingOrder : order))
      );
      closeEditModal();
    } catch (err) {
      alert('Failed to update order: ' + (err.response?.data?.message || err.message));
    }
  };

  if (loading) return <Loader />;
  if (error) return <p className="text-red-500 text-center mt-4">{error}</p>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4 text-center">All Orders</h2>
      {orders.length === 0 ? (
        <p className="text-center">No orders found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-3">Table</th>
                <th className="p-3">User</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Payment</th>
                <th className="p-3">Date</th>
                <th className="p-3">Items</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{order.tableNumber || 'N/A'}</td>
                  <td className="p-3">{order.userId?.name || 'N/A'}</td>
                  <td className="p-3">₹{order.totalAmount.toFixed(2)}</td>
                  <td className="p-3 capitalize">{order.paymentStatus}</td>
                  <td className="p-3">{new Date(order.bookingDateTime).toLocaleString()}</td>
                  <td className="p-3">
                    {order.items.length > 0 ? (
                      <ul className="list-disc list-inside space-y-1">
                        {order.items.map((item, i) => (
                          <li key={i}>
                            {item.foodId?.name || 'Unknown'} x{item.quantity}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      'No items'
                    )}
                  </td>
                  <td className="p-3">
                    <select
                      className="border px-2 py-1 rounded"
                      value={order.status}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    >
                      {orderStatusOptions.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="p-3 space-x-3 flex items-center">
                    <img
                      src={assets.Edit}
                      alt="Edit"
                      className="w-8 h-8 cursor-pointer hover:scale-110 transition-transform duration-200"
                      title="Edit Order"
                      onClick={() => openEditModal(order)}
                    />
                    <img
                      src={assets.Delete}
                      alt="Delete"
                      className="w-8 h-8 cursor-pointer hover:scale-110 transition-transform duration-200"
                      title="Delete Order"
                      onClick={() => handleDelete(order._id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Edit Modal */}
      {editingOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <form
            onSubmit={handleEditSubmit}
            className="bg-white rounded p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-xl font-semibold mb-4">Edit Order Details</h3>

            <div className="mb-3">
              <label className="block font-medium">Table Number</label>
              <input
                type="number"
                min={1}
                max={15}
                value={editingOrder.tableNumber || ''}
                onChange={(e) => handleEditChange('tableNumber', parseInt(e.target.value))}
                className="border px-2 py-1 rounded w-full"
                required
              />
            </div>

            <div className="mb-3">
              <label className="block font-medium">Booking Date & Time</label>
              <input
                type="datetime-local"
                value={
                  editingOrder.bookingDateTime
                    ? new Date(editingOrder.bookingDateTime).toISOString().slice(0, 16)
                    : ''
                }
                onChange={(e) =>
                  handleEditChange('bookingDateTime', new Date(e.target.value).toISOString())
                }
                className="border px-2 py-1 rounded w-full"
                required
              />
            </div>

            <div className="mb-3">
              <label className="block font-medium">Payment Status</label>
              <select
                value={editingOrder.paymentStatus}
                onChange={(e) => handleEditChange('paymentStatus', e.target.value)}
                className="border px-2 py-1 rounded w-full"
              >
                {paymentStatusOptions.map((ps) => (
                  <option key={ps} value={ps}>
                    {ps}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="block font-medium">Order Status</label>
              <select
                value={editingOrder.status}
                onChange={(e) => handleEditChange('status', e.target.value)}
                className="border px-2 py-1 rounded w-full"
              >
                {orderStatusOptions.map((os) => (
                  <option key={os} value={os}>
                    {os}
                  </option>
                ))}
              </select>
            </div>

            {/* Show items with editable quantities */}
            <div className="mb-3">
              <label className="block font-medium mb-1">Order Items</label>
              {editingOrder.items && editingOrder.items.length > 0 ? (
                editingOrder.items.map((item, idx) => (
                  <div key={idx} className="flex items-center mb-2 space-x-3">
                    <span className="flex-1">{item.foodId?.name || 'Unknown'}</span>
                    <input
                      type="number"
                      min={1}
                      value={item.quantity}
                      onChange={(e) => {
                        const newQty = parseInt(e.target.value) || 1;
                        setEditingOrder((prev) => {
                          const newItems = [...prev.items];
                          newItems[idx] = { ...newItems[idx], quantity: newQty };
                          return { ...prev, items: newItems };
                        });
                      }}
                      className="border px-2 py-1 rounded w-20"
                      required
                    />
                  </div>
                ))
              ) : (
                <p>No items to display.</p>
              )}
            </div>

            {/* Booking related fields if booking exists */}
            {editingOrder.booking && (
              <>
                <h4 className="font-semibold mt-6 mb-2">Booking Details</h4>

                <div className="mb-3">
                  <label className="block font-medium">Number of Members</label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={editingOrder.booking.members || ''}
                    onChange={(e) => handleBookingChange('members', parseInt(e.target.value))}
                    className="border px-2 py-1 rounded w-full"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="block font-medium">Occasion</label>
                  <select
                    value={editingOrder.booking.occasion || ''}
                    onChange={(e) => handleBookingChange('occasion', e.target.value)}
                    className="border px-2 py-1 rounded w-full"
                  >
                    {occasionOptions.map((oc) => (
                      <option key={oc} value={oc}>
                        {oc}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="block font-medium">Arrival Status</label>
                  <select
                    value={editingOrder.booking.arrivalStatus || ''}
                    onChange={(e) => handleBookingChange('arrivalStatus', e.target.value)}
                    className="border px-2 py-1 rounded w-full"
                  >
                    {arrivalStatusOptions.map((as) => (
                      <option key={as} value={as}>
                        {as}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            <div className="flex justify-end space-x-3 mt-6">
              <button
                type="button"
                onClick={closeEditModal}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Orders;
