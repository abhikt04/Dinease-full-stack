import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import Order from './models/Order.js';
import Booking from './models/Booking.js';

import adminRoutes from './routes/admin.js';
import userRoutes from './routes/userRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';
import CartRoutes from './routes/CartRoutes.js'; 

//Event emitter
import { EventEmitter } from 'events';
EventEmitter.defaultMaxListeners = 20;


// App config
const app = express();
const port = process.env.PORT || 4000;  // ✅ FIXED here
connectDB();
connectCloudinary();

// Middlewares
app.use(express.json());
app.use(cors());

// API routes
app.use('/api/admin', adminRoutes);
app.use('/api/users', userRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/orders',CartRoutes);

// Root route
app.get('/', (req, res) => {
  res.send('API WORKING');
});


// ✅ Stripe success route
app.get('/success', async (req, res) => {
  const { orderId } = req.query;
  if (!orderId) return res.status(400).send('Missing order ID');

  try {
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).send('Order not found');

    // Update payment status to paid (or isPaid: true)
    order.paymentStatus = 'paid';  // or order.isPaid = true, depends on your schema
    await order.save();

    res.send(`✅ Payment successful! Order ID: ${orderId}`);
  } catch (error) {
    console.error('Error in /success:', error);
    res.status(500).send('Server error.');
  }
});

// ❌ Stripe cancel route
app.get('/cancel', (req, res) => {
  res.send('❌ Payment was cancelled.');
});




// ...

app.get('/tableSuccess', async (req, res) => {
  const { bookingId } = req.query;
  if (!bookingId) return res.status(400).send('Missing booking ID');

  try {
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).send('Booking not found');

    booking.paymentStatus = 'paid';
    await booking.save();

    res.send(`✅ Table booking payment successful! Booking ID: ${bookingId}`);
  } catch (error) {
    console.error('Error in /tableSuccess:', error);
    res.status(500).send('Server error.');
  }
});

app.get('/tableCancel', (req, res) => {
  res.send('❌ Table booking payment was cancelled.');
});


// Server
app.listen(port, () => console.log('Server Started on port', port));
