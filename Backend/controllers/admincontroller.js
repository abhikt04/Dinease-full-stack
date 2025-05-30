import Order from '../models/Order.js';
import User from '../models/User.js';
import Food from '../models/Food.js';
import Booking from '../models/Booking.js';
import { v2 as cloudinary } from "cloudinary";
import connectCloudinary from '../config/cloudinary.js';


import jwt from 'jsonwebtoken'
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Convert ES module URL to file path
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename); // this is the correct dirname

// ======================== GET ALL ORDERS =========================
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('userId', 'name email')
      .populate('items.foodId', 'name price')
      .populate('bookingId', 'tableNumber bookingDateTime');

    const ordersWithRupees = orders.map(order => ({
      ...order.toObject(),
      totalAmount: order.totalAmount / 100, // Convert paise to rupees
    }));

    res.status(200).json(ordersWithRupees); // Always return 200 OK with array (even if empty)

  } catch (error) {
    console.error('Failed to fetch orders:', error.message);

    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid order ID or reference' });
    }

    res.status(500).json({ message: 'Failed to fetch orders', error: error.message });
  }
};



// ======================== GET ALL USERS =========================
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password'); // exclude passwords
    console.log(`✅ ${users.length} users fetched successfully`);
    res.status(200).json(users);
  } catch (error) {
    console.error('❌ Failed to fetch users:', error.message);
    res.status(500).json({ message: 'Failed to fetch users', error });
  }
};


// ======================== GET STATS =========================
export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalFoods = await Food.countDocuments();
    const totalBookings = await Booking.countDocuments();

    // Total order revenue (in rupees)
    const totalRevenueAgg = await Order.aggregate([
      { $match: { paymentStatus: 'paid' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]);
    const totalOrderRevenue = (totalRevenueAgg[0]?.total || 0) / 100;

    // Total booking revenue (in rupees)
    const bookingRevenueAgg = await Booking.aggregate([
      { $match: { paymentStatus: 'paid' } },
      // Assuming you store amount somewhere — if you don't, you might need to store it or use a fixed amount
      // Here, I'm assuming each booking paid ₹50 (unit_amount from stripe)
      {
        $group: {
          _id: null,
          total: { $sum: 5000 }, // 5000 paise = ₹50 per paid booking
        },
      },
    ]);
    const totalBookingRevenue = (bookingRevenueAgg[0]?.total || 0) / 100;

    res.status(200).json({
      users: totalUsers,
      orders: totalOrders,
      foods: totalFoods,
      bookings: totalBookings,
      revenue: totalOrderRevenue + totalBookingRevenue, // total combined revenue
      orderRevenue: totalOrderRevenue,
      bookingRevenue: totalBookingRevenue,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to get stats', error });
  }
};

// ======================== GET MENU ITEMS =========================
export const getAllMenuItems = async (req, res) => {
  try {
    const menuItems = await Food.find();
    console.log(`📋 ${menuItems.length} menu item(s) fetched successfully`);
    res.status(200).json(menuItems);
  } catch (error) {
    console.error('❌ Error fetching menu items:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};


// ======================== ADD MENU ITEM =========================
export const addMenuItem = async (req, res) => {
  try {
    const { name, category, price, rating = 0, quantity = 1 } = req.body;

    // Basic field check
    if (!name || !category || !price || !req.file) {
      return res.status(400).json({ success: false, message: 'Name, category, price, and image are required' });
    }

    // Check valid number inputs
    if (isNaN(price) || isNaN(rating) || isNaN(quantity)) {
      return res.status(400).json({ success: false, message: 'Price, rating, and quantity must be numbers' });
    }

    // Upload image to cloudinary
    const imageUpload = await cloudinary.uploader.upload(req.file.path, { resource_type: 'image' });
    const imageUrl = imageUpload.secure_url;

    // Create new food item
    const newFood = new Food({
      name: name.trim(),
      category: category.trim(),
      price: parseFloat(price),
      rating: parseFloat(rating),
      quantity: parseInt(quantity),
      image: imageUrl,
    });

    await newFood.save();

    res.status(201).json({
      success: true,
      message: 'Menu item added successfully',
      food: newFood,
    });

  } catch (error) {
    console.error('❌ Error adding menu item:', error.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};


// ======================== DELETE MENU ITEM (with cloudinary image) =========================
export const deleteMenuItem = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedFood = await Food.findByIdAndDelete(id);

    if (!deletedFood) {
      console.warn(`⚠️  Attempted to delete menu item with ID: ${id}, but it was not found.`);
      return res.status(404).json({ message: 'Menu item not found' });
    }

    // 🛑 Delete the image from Cloudinary
    if (deletedFood.image) {
      // Extract public_id from image URL
      // Example image URL: https://res.cloudinary.com/<cloud_name>/image/upload/v<timestamp>/<public_id>.jpg

      const segments = deletedFood.image.split('/');
      const fileNameWithExtension = segments[segments.length - 1]; // example: abc123.jpg
      const publicId = fileNameWithExtension.split('.')[0]; // remove .jpg, .png, etc.

      await cloudinary.uploader.destroy(publicId);

      console.log(`🧹 Image deleted from Cloudinary: ${publicId}`);
    }

    console.log(`✅ Menu item deleted from DB:
    ├─ ID: ${deletedFood._id}
    ├─ Name: ${deletedFood.name}
    ├─ Category: ${deletedFood.category}
    └─ Price: ₹${deletedFood.price}`);

    res.status(200).json({ success: true, message: 'Menu item deleted successfully' });
  } catch (error) {
    console.error('❌ Error deleting menu item:', error.message);
    res.status(500).json({ message: 'Server error while deleting' });
  }
};


// ======================== ADMIN LOGIN =========================

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      const token = jwt.sign(
        { admin: true, email }, // payload
        process.env.JWT_SECRET,
        { expiresIn: '1h' } // optional expiry
      );

      console.log('✅ Admin logged in successfully');
      return res.status(200).json({ message: 'Login successful', token });
    } else {
      console.warn('❌ Invalid admin credentials');
      return res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    console.error('❌ Error during admin login:', error.message);
    res.status(500).json({ message: 'Server error during login' });
  }
};



// =================== GET ALL BOOKINGS =========================
export const getAllBookings = async (req, res) => {
  try {
    // Fetch bookings excluding 'Seated', 'Completed', 'Cancelled' statuses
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


// =================== DELETE CANCELLED BOOKINGS =========================
export const deleteCancelledBookings = async (req, res) => {
  try {
    const result = await Booking.deleteMany({
      arrivalStatus: { $regex: /^cancelled$/i }
    });

    res.status(200).json({
      message: `${result.deletedCount} cancelled bookings deleted successfully.`,
    });
  } catch (error) {
    console.error('Error deleting cancelled bookings:', error);
    res.status(500).json({
      message: 'Failed to delete cancelled bookings.',
      error: error.message,
    });
  }
};


// =================== DELETE PENDING PAYMENT BOOKINGS =========================
export const deletePendingPaymentBookings = async (req, res) => {
  try {
    const result = await Booking.deleteMany({
      paymentStatus: { $regex: /^pending$/i }
    });

    res.status(200).json({
      message: `${result.deletedCount} pending payment bookings deleted successfully.`,
    });
  } catch (error) {
    console.error('Error deleting pending payment bookings:', error);
    res.status(500).json({
      message: 'Failed to delete pending payment bookings.',
      error: error.message,
    });
  }
};

// =================== DELETE CANCELLED ORDERS =========================
export const deleteCancelledOrders = async (req, res) => {
  try {
    const result = await Order.deleteMany({
      status: { $regex: /^cancelled$/i }
    });

    res.status(200).json({
      message: `${result.deletedCount} cancelled orders deleted successfully.`,
    });
  } catch (error) {
    console.error('Error deleting cancelled orders:', error);
    res.status(500).json({
      message: 'Failed to delete cancelled orders.',
      error: error.message,
    });
  }
};

// =================== DELETE PENDING PAYMENT ORDERS =========================
export const deletePendingPaymentOrders = async (req, res) => {
  try {
    const result = await Order.deleteMany({
      paymentStatus: { $regex: /^pending$/i }
    });

    res.status(200).json({
      message: `${result.deletedCount} pending payment orders deleted successfully.`,
    });
  } catch (error) {
    console.error('Error deleting pending payment orders:', error);
    res.status(500).json({
      message: 'Failed to delete pending payment orders.',
      error: error.message,
    });
  }
};



export const deleteOrderWithBooking = async (req, res) => {
  try {
    const { orderId } = req.params;

    // Find the order
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    // Delete the order
    await Order.findByIdAndDelete(orderId);

    // If there's a booking associated, try to delete it
    if (order.bookingId) {
      const booking = await Booking.findById(order.bookingId);
      if (booking) {
        await Booking.findByIdAndDelete(order.bookingId);
      }
    }

    res.status(200).json({ message: 'Order and associated booking deleted successfully.' });
  } catch (error) {
    console.error('Error deleting order and booking:', error);
    res.status(500).json({ message: 'An error occurred while deleting the order and booking.' });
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



export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    // Validate the status value if necessary
    const validStatuses = ['pending', 'preparing', 'ready', 'served', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.status(200).json({ message: 'Order status updated', order: updatedOrder });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
