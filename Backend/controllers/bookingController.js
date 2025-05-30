import Booking from '../models/Booking.js';
import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_API_SECRET); // replace with your test secret key

// ======================== CREATE BOOKING =========================

export const createBooking = async (req, res) => {
  try {
    const {
      tableNumber,
      bookingDateTime,
      members,
      occasion,
      arrivalStatus,
      hasOrderedFood,
    } = req.body;

    // Create booking with pending payment if payment required
    const newBooking = new Booking({
      userId: req.user._id,
      tableNumber,
      bookingDateTime,
      members,
      occasion,
      hasOrderedFood,
      arrivalStatus: arrivalStatus || 'Not Arrived',
      paymentStatus: hasOrderedFood ? 'paid' : 'pending',
    });

    const savedBooking = await newBooking.save();

    // If payment needed
    if (!hasOrderedFood) {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        mode: 'payment',
        line_items: [
          {
            price_data: {
              currency: 'inr',
              product_data: {
                name: `Table Booking - Table ${tableNumber}`,
              },
              unit_amount: 5000, // ₹50.00 in paisa
            },
            quantity: 1,
          },
        ],
        success_url: `http://localhost:4000/tableSuccess?bookingId=${savedBooking._id}`,
        cancel_url: `http://localhost:4000/tableCancel?bookingId=${savedBooking._id}`,
      });

      return res.status(200).json({ url: session.url }); // Stripe payment URL
    }

    // If no payment needed, booking already saved with paid status
    res.status(201).json(savedBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ======================== GET ALL BOOKINGS (ADMIN) =========================
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      arrivalStatus: { $nin: ['Seated', 'Completed', 'Cancelled'] }
    })
      .populate('userId', 'name email')
      .sort({ bookingDateTime: -1 });

    if (!bookings || bookings.length === 0) {
      return res.status(404).json({ message: 'No bookings found' });
    }

    res.status(200).json(bookings);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ message: 'Failed to fetch bookings', error: error.message });
  }
};

// ======================== GET USER BOOKINGS =========================
export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id })
      .populate('userId', 'name email')
      .sort({ bookingDateTime: -1 });

    if (!bookings || bookings.length === 0) {
      return res.status(404).json({ message: 'No bookings found for this user' });
    }

    res.status(200).json(bookings);
  } catch (error) {
    console.error('Error fetching user bookings:', error);
    res.status(500).json({ message: 'Failed to fetch user bookings', error: error.message });
  }
};

// ======================== GET BOOKING BY ID =========================
export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('userId', 'name email');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ======================== UPDATE BOOKING =========================
export const updateBooking = async (req, res) => {
  try {
    const updatedBooking = await Booking.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );

    if (!updatedBooking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.status(200).json(updatedBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ======================== DELETE BOOKING =========================
export const deleteBooking = async (req, res) => {
  try {
    const deletedBooking = await Booking.findByIdAndDelete(req.params.id);

    if (!deletedBooking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.status(200).json({ message: 'Booking deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



export const adminUpdateBooking = async (req, res) => {
  try {
    const bookingId = req.params.id;

    // Step 1: Update Booking
    const updatedBooking = await Booking.findByIdAndUpdate(
      bookingId,
      { $set: req.body },
      { new: true }
    );

    if (!updatedBooking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Step 2: If booking has ordered food, update the corresponding Order
    if (updatedBooking.hasOrderedFood) {
      const updatedOrder = await Order.findOneAndUpdate(
        { bookingId }, // Match order using bookingId
        { $set: req.body }, // Admin can update order fields via same payload
        { new: true }
      );

      if (!updatedOrder) {
        return res.status(404).json({
          message: 'Order linked to this booking not found',
          booking: updatedBooking,
        });
      }

      return res.status(200).json({
        message: 'Booking and Order updated successfully',
        booking: updatedBooking,
        order: updatedOrder,
      });
    }

    // Step 3: If no food ordered, return booking update result
    res.status(200).json({
      message: 'Booking updated successfully (no food ordered)',
      booking: updatedBooking,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
