const express = require('express')
const router = express.Router()
const multer = require('multer');
const authController = require('../controllers/auth.controllers')

const storage = multer.memoryStorage();
const upload = multer({ storage });

// Drivers auth APIs
router.post('/driver/register', upload.fields([{ name: 'licenseFile', maxCount: 1 }, { name: 'passportPhotoFile', maxCount: 1 },]) ,authController.registerDriver)
router.post('/driver/login', authController.loginDriver)
router.get('/driver/logout', authController.logoutDriver)
router.get('/driver-details', authController.getDriverDetails)

// Passenger auth APIs
router.post('/passenger/register', authController.registerPassenger)
router.post('/passenger/login', authController.loginPassenger)
router.get('/passenger/logout', authController.logoutPassenger)


module.exports = router