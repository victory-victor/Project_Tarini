const mongoose = require('mongoose');

const passengerSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String, required: true },
  gender: { type: String, required: true },
  password: { type: String, required: true },
}, {
  timestamps: true,
});

const passengerModel = mongoose.model('Passenger', passengerSchema);

module.exports = passengerModel
