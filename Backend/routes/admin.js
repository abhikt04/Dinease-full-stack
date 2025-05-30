import express from 'express';
import {
  getAllOrders,
  getAllUsers,
  getDashboardStats,
  addMenuItem,
  getAllMenuItems,
  deleteMenuItem,
  adminLogin,
  getAllBookings,
  deleteCancelledBookings,
  deletePendingPaymentBookings,
  deleteCancelledOrders,
  deletePendingPaymentOrders,
  deleteOrderWithBooking,
  adminUpdateBooking,
  updateOrderStatus, // Import the new controller
} from '../controllers/adminController.js';

import upload from '../middleware/multer.js';
import { verifyAdmin } from '../middleware/auth.js';

const router = express.Router();

// Admin auth
router.post('/login', adminLogin);

// Protected admin routes
router.get('/orders', verifyAdmin, getAllOrders);
router.get('/users', verifyAdmin, getAllUsers);
router.get('/stats', verifyAdmin, getDashboardStats);
router.get('/foods', verifyAdmin, getAllMenuItems);
router.delete('/food/:id', verifyAdmin, deleteMenuItem);
router.get('/getAllBookings', verifyAdmin, getAllBookings);
router.delete('/bookings/cancelled', verifyAdmin, deleteCancelledBookings);
router.delete('/bookings/pending-payment', verifyAdmin, deletePendingPaymentBookings);
router.delete('/orders/cancelled', verifyAdmin, deleteCancelledOrders);
router.delete('/orders/pending-payment', verifyAdmin, deletePendingPaymentOrders);
router.delete('/order/:orderId', verifyAdmin, deleteOrderWithBooking);
router.put('/admin/bookings/:id', verifyAdmin, adminUpdateBooking);

// Route to update order status
router.patch('/order/:orderId/status', verifyAdmin, updateOrderStatus);

// Add new menu item
router.post('/addmenu', verifyAdmin, upload.single('image'), addMenuItem);

export default router;
