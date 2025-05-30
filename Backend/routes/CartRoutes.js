import express from 'express';
import { placeOrder, markOrderPaid , } from '../controllers/cartController.js';
import { protect } from '../middleware/authMiddleware.js';
import checkTableBooking from '../middleware/checkTableBooking.js';

const router = express.Router();

// Place an order and initiate Stripe session
router.post('/order', protect, checkTableBooking, placeOrder);

// Mark an order as paid (called from frontend after Stripe success)
router.put('/order/mark-paid/:orderId', protect, markOrderPaid);



export default router;
