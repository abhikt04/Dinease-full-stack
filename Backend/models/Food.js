import mongoose from 'mongoose';

const foodSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Food name is required'],
      trim: true,
    },
    category: {
  type: String,
  required: [true, 'Category is required'],
  enum: [
    'Indian Curry',
    'Fast Food',
    'Snacks',
    'Drinks',
    'Dessert',
    'Chinese',
    'Italian',
    'Main Course',
    'Salads', // Added
    'Soups', // Added
    'Appetizers', // Added
    'Beverages', // Added
    'Vegetarian', // Added
    'Street Food' // Added
  ],
},

    price: {
      type: Number,
      required: [true, 'Price is required'],
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    image: {
      type: String,
      required: [true, 'Image is required'],
    },
    quantity: {
      type: Number,
      default: 1,
      min: [0, 'Quantity cannot be negative'],
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Ensures reusability during development / hot reloads
const Food = mongoose.models.Food || mongoose.model('Food', foodSchema);

export default Food;
