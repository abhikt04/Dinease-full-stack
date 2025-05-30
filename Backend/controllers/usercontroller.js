import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import Food from '../models/Food.js';
import Booking from '../models/Booking.js';
import asyncHandler from 'express-async-handler';
import jwt from 'jsonwebtoken';
import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';

// ======================== REGISTER USER =========================
export const registerUser = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({ name, email, phone, password: hashedPassword });
    const savedUser = await newUser.save();

    const token = jwt.sign({ id: savedUser._id }, process.env.JWT_SECRET);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: {
        _id: savedUser._id,
        name: savedUser.name,
        email: savedUser.email,
        phone: savedUser.phone,
      },
      token,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// ======================== LOGIN USER =========================
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: 'User does not exist' });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (isMatch) {
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
      res.json({ success: true, token });
    } else {
      res.json({ success: false, message: 'Invalid credentials' });
    }

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ======================== GET MENU ITEMS =========================
export const getMenuItems = async (req, res) => {
  try {
    const menuItems = await Food.find();
    console.log(`📋 ${menuItems.length} menu item(s) fetched successfully`);
    res.status(200).json(menuItems);
  } catch (error) {
    console.error('❌ Error fetching menu items:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// ======================== GET NEW DISHES =========================

export const getNewDishes = async (req, res) => {
  try {
    // Assuming your model has a createdAt field, sorting by newest first and limiting to 6
    const newDishes = await Food.find()
      .sort({ createdAt: -1 })  // descending order by creation date
      .limit(6);

    console.log(`🍽️ ${newDishes.length} new dish(es) fetched successfully`);
    res.status(200).json(newDishes);
  } catch (error) {
    console.error('❌ Error fetching new dishes:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};


// ======================== ADD TO ORDER =========================
export const addToOrder = async (req, res) => {
  try {
    const { foodId, quantity } = req.body;
    const userId = req.user.id;

    let order = await Order.findOne({ userId, paymentStatus: 'pending' });

    if (!order) {
      order = new Order({ userId, items: [{ foodId, quantity }], totalAmount: 0 });
    } else {
      const existingItem = order.items.find(item => item.foodId.toString() === foodId);
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        order.items.push({ foodId, quantity });
      }
    }

    const totalAmount = await calculateTotalAmount(order.items);
    order.totalAmount = totalAmount;

    await order.save();
    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ======================== REMOVE FROM ORDER =========================
export const removeFromOrder = async (req, res) => {
  try {
    const { foodId } = req.body;
    const userId = req.user.id;

    let order = await Order.findOne({ userId, paymentStatus: 'pending' });
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.items = order.items.filter(item => item.foodId.toString() !== foodId);

    const totalAmount = await calculateTotalAmount(order.items);
    order.totalAmount = totalAmount;

    await order.save();
    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ======================== CLEAR ORDER =========================
export const clearOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    await Order.deleteOne({ userId, paymentStatus: 'pending' });
    res.status(200).json({ message: 'Order cleared' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ======================== GET CURRENT ORDER =========================
export const getOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const order = await Order.findOne({ userId, paymentStatus: 'pending' }).populate('items.foodId');

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ======================== CALCULATE TOTAL AMOUNT =========================
export const calculateTotalAmount = async (items) => {
  let totalAmount = 0;
  for (let item of items) {
    const food = await Food.findById(item.foodId);
    totalAmount += food.price * item.quantity;
  }
  return totalAmount;
};

// ======================== GET ALL ORDERS =========================
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('userId', 'name email')
      .populate('items.foodId', 'name price image')
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ======================== GET USER PROFILE =========================
export const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');

  if (user) {
    res.json(user);
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

// ======================== UPDATE USER PROFILE =========================
export const updateUserProfile = async (req, res) => {
  try {
    const { name, phone, address, bio, gender } = req.body;
    const userId = req.user._id;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required." });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (address) user.address = address;
    if (bio) user.bio = bio;
    if (gender) user.gender = gender;

    if (req.file) {
      const imageUpload = await cloudinary.uploader.upload(req.file.path, {
        resource_type: 'image',
      });

      user.profileImage = imageUpload.secure_url;

      fs.unlink(req.file.path, (err) => {
        if (err) console.error('Failed to delete local image:', err);
      });
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        profileImage: user.profileImage,
        address: user.address,
        bio: user.bio,
        gender: user.gender,
      },
    });

  } catch (error) {
    console.error("Error updating user profile:", error);
    return res.status(500).json({ message: "Server error. Please try again later." });
  }
};
