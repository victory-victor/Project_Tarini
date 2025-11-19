const mongoose = require('mongoose');

const driverSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  vehicleType: { type: String, required: true },
  gender: { type: String, required: true },
  licenseFile: {
    data: Buffer,
    contentType: String,
  },
  passportPhotoFile: {
    data: Buffer,
    contentType: String,
  },
}, {
  timestamps: true,
});

const driverModel = mongoose.model('Driver', driverSchema);

module.exports = driverModel
