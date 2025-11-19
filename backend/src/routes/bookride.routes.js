const express = require('express')
const router = express.Router()
const multer = require('multer');
const rideDetails = require('../controllers/bookride.controller')
const authMiddlewares = require('../middlewares/auth.middleware')

const storage = multer.memoryStorage();
const upload = multer({ storage });

// Book Ride APIs
router.post('/book-ride',authMiddlewares.verifyPassenger,  rideDetails.registerRideDetails)

module.exports = router