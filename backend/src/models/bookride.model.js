const mongoose = require('mongoose');

const RideBookingSchema = new mongoose.Schema({
  pickup: {
    type: String,
    required: true,
    trim: true
  },
  drop: {
    type: String,
    required: true,
    trim: true
  },
  passengers: {
    type: Number,
    required: true,
    min: 1
  },
  paymentMethod: {
    type: String,
    enum: ['card', 'cash', 'upi'],
    required: true
  },
  rideType: {
    type: String,
    enum: ['Economy', 'Sedan', 'Premium', 'SUV'],
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'passenger', // Assuming you have a User model
    required: true  // Set to true if user is required
  },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Cancelled', 'Completed'],
    default: 'Pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const RideBookingModel = mongoose.model('RideBooking', RideBookingSchema);

module.exports = RideBookingModel
