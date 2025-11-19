const jwt = require('jsonwebtoken');
const passengerModel = require('../models/passenger.model');
const driverModel = require('../models//driver.model');

const verifyPassenger = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: 'Unauthorized' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const passenger = await passengerModel.findById(decoded.id);
    if (!passenger) return res.status(401).json({ message: 'Passenger not found' });

    req.passenger = passenger;
    next();
  } catch (error) {
    console.error(error);
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};
const verifyDriver = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: 'Unauthorized' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const driver = await driverModel.findById(decoded.id);
    if (!driver) return res.status(401).json({ message: 'Driver not found' });

    req.driver = driver;
    next();
  } catch (error) {
    console.error(error);
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

module.exports = {verifyPassenger, verifyDriver};
