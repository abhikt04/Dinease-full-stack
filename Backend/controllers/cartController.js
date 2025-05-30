import Stripe from 'stripe';
import Order from '../models/Order.js';
import Booking from '../models/Booking.js';

const stripe = new Stripe(process.env.STRIPE_API_SECRET); // Use secret key from .env

// Place Order and Create Stripe Checkout Session
export const placeOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { items, totalAmount, tableNumber, bookingId } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No items provided in the order.' });
    }

    let activeBooking = null;

    // Case 1: If bookingId is provided, fetch the booking
    if (bookingId) {
      activeBooking = await Booking.findById(bookingId);
      if (!activeBooking || activeBooking.userId.toString() !== userId) {
        return res.status(400).json({ message: 'Invalid booking selected.' });
      }
      if (['Cancelled', 'Completed', 'No Show'].includes(activeBooking.arrivalStatus)) {
        return res.status(400).json({ message: 'Selected booking is not active.' });
      }
    }

    // Case 2: If no bookingId, check for user's active booking
    if (!activeBooking) {
      activeBooking = await Booking.findOne({
        userId,
        isBooked: true,
        arrivalStatus: { $nin: ['Cancelled', 'Completed', 'No Show'] }
      });
    }

    // Case 3: If still no booking found, create temporary booking with tableNumber
    if (!activeBooking && tableNumber) {
      // Check if table is already used for a booking with ordered food
      const existingBooking = await Booking.findOne({
        tableNumber,
        isBooked: true,
        foodIsAdded: true,
        arrivalStatus: { $nin: ['Cancelled', 'Completed', 'No Show'] }
      });

      if (existingBooking) {
        return res.status(400).json({
          message: `Food is already ordered on table ${tableNumber}.`,
        });
      }

      // Otherwise, create a temporary booking
      activeBooking = new Booking({
        userId,
        tableNumber,
        isBooked: true,
        arrivalStatus: 'Pending',
        bookingDateTime: new Date(),
        members: 1, // or receive from req.body
        occasion: 'Not Any Occasion',
      });

      await activeBooking.save();
    }

    // Final check: if food already ordered
    if (activeBooking.foodIsAdded) {
      return res.status(400).json({
        message: `Food is already ordered on table ${activeBooking.tableNumber}.`,
      });
    }

    // Create the order
    const newOrder = new Order({
      userId,
      items,
      totalAmount,
      paymentStatus: 'pending',
      bookingId: activeBooking._id,
      tableNumber: activeBooking.tableNumber,
      bookingDateTime: activeBooking.bookingDateTime,
    });

    await newOrder.save();

    // Mark food as added
    activeBooking.foodIsAdded = true;
    await activeBooking.save();

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: items.map(item => ({
        price_data: {
          currency: 'inr',
          product_data: { name: item.name },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
      })),
      mode: 'payment',
      success_url: `http://localhost:4000/success?orderId=${newOrder._id}`,
      cancel_url: `http://localhost:4000/cancel`,
    });

    res.status(200).json({
      message: 'Order created. Redirect to Stripe.',
      sessionUrl: session.url,
    });
  } catch (error) {
    console.error('Error placing order:', error);
    res.status(500).json({ message: 'An error occurred while placing your order. Please try again.' });
  }
};


// ✅ Optional: Mark payment as paid after success (called from frontend)
export const markOrderPaid = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    order.paymentStatus = 'paid';
    await order.save();

    res.status(200).json({ message: 'Order marked as paid.', order });
  } catch (error) {
    console.error('Error updating order payment status:', error);
    res.status(500).json({ message: 'Error updating payment status.' });
  }
};
