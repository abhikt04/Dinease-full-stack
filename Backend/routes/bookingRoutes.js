import express from 'express';
import {
  createBooking,
  getAllBookings,
  getUserBookings,
  getBookingById,
  updateBooking,
  deleteBooking
} from '../controllers/bookingController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Protected routes
router.post('/', protect, createBooking);
router.get('/', protect, getAllBookings);           // Admin view (can be further restricted by role)
router.get('/mybookings', protect, getUserBookings); // ✅ Logged-in user bookings
router.get('/:id', protect, getBookingById);
router.put('/:id', protect, updateBooking);
router.delete('/:id', protect, deleteBooking);

export default router;
