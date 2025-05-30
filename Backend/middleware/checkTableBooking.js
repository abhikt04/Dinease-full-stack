import Booking from "../models/Booking.js";

const checkTableBooking = async (req, res, next) => {
  try {
    const userId = req.user.id; // You get this from your auth middleware

    const activeBooking = await Booking.findOne({
      userId,
      isBooked: true,
      arrivalStatus: { $nin: ['Cancelled', 'Completed', 'No Show'] }
    });

    if (!activeBooking) {
      return res.status(403).json({
        message: 'You must book a table before placing an order.'
      });
    }

    // Optionally attach booking to request if needed later
    req.booking = activeBooking;

    next();
  } catch (error) {
    console.error('Error checking table booking:', error);
    res.status(500).json({ message: 'Internal server error while verifying table booking.' });
  }
};

export default checkTableBooking;
