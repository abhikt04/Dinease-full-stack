// routes/userRoutes.js

import express from 'express';
import {
  registerUser,
  loginUser,
  getMenuItems,
  getUserProfile,
  updateUserProfile,
  getNewDishes ,
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';
import upload from '../middleware/multer.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/menu', getMenuItems);
router.get('/profile', protect, getUserProfile);
router.get('/menu/new', getNewDishes);

// Use PUT or PATCH for updating the profile
router.put('/updateUser', protect, upload.single("image"), updateUserProfile);

export default router;
