import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    tableNumber: {
      type: Number,
      required: true,
      min: [1, 'Table number must be between 1 and 15'],
      max: [15, 'Table number must be between 1 and 15'],
    },
    bookingDateTime: {
      type: Date,
      required: true,
    },
    isBooked: {
      type: Boolean,
      default: true,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed'],
      default: 'pending',
    },
    members: {
      type: Number,
      required: true,
      min: 1,
    },
    occasion: {
      type: String,
      enum: ['Birthday', 'Engagement', 'Anniversary', 'Wedding', 'Not Any Occasion'],
      default: 'Birthday',
    },
    arrivalStatus: {
      type: String,
      enum: ['Not Arrived', 'Arriving', 'Arrived', 'Seated', 'Completed', 'Cancelled'],
      default: 'Not Arrived',
    },
    hasOrderedFood: {
      type: Boolean,
      default: false,
    },
    foodIsAdded: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Booking = mongoose.models.Booking || mongoose.model('Booking', bookingSchema);
export default Booking;
