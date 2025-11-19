const driverModel = require('../models/driver.model')
const passengerModel = require('../models/passenger.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

async function registerDriver(req, res) {
    const isUserAlreadyExists = await driverModel.findOne({ email: req.body.email })
    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: 'Driver Already exists'
        })
    }
    const hashPassword = await bcrypt.hash(req.body.password, 10)

    const driver = await driverModel.create({
        fullName: req.body.fullName,
        email: req.body.email,
        phone: req.body.phone,
        password: hashPassword,
        vehicleType: req.body.vehicleType,
        gender: req.body.gender,
        licenseFile: {
            data: req.files['licenseFile'][0].buffer,
            contentType: req.files['licenseFile'][0].mimetype,
        },
        passportPhotoFile: {
            data: req.files['passportPhotoFile'][0].buffer,
            contentType: req.files['passportPhotoFile'][0].mimetype,
        },
    });


    const token = jwt.sign({
        id: driver._id,
    }, process.env.JWT_SECRET)

    res.cookie('token', token)

    res.status(201).json({
        message: "Driver registered successfully",
        driver: {
            _id: driver._id,
            fullName: driver.fullName,
            email: driver.email,
            phone: driver.phone,
        }
    })
}
async function loginDriver(req, res) {
    const driver = await driverModel.findOne({ email: req.body.email })
    if (!driver) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(req.body.password, driver.password)
    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }
    const token = jwt.sign({
        id: driver._id,
    }, process.env.JWT_SECRET)

    res.cookie('token', token)

    res.status(201).json({
        message: "Driver logged in successfully",
        driver: {
            _id: driver._id,
            fullName: driver.fullName,
            email: driver.email,
        }
    })
}
async function logoutDriver(req, res) {
    res.clearCookie('token')
    res.status(201).json({
        message: "Driver logged out successfully"
    })
}
async function getDriverDetails(req, res) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: 'No token found' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const driver = await driverModel.findById(decoded.id);

        if (!driver) {
            return res.status(404).json({ message: 'Driver not found' });
        }

        const imageBase64 = driver.passportPhotoFile?.data
            ? `data:${driver.passportPhotoFile.contentType};base64,${driver.passportPhotoFile.data.toString('base64')}`
            : null;
        const licenseBase64 = driver.licenseFile?.data
            ? `data:${driver.licenseFile.contentType};base64,${driver.licenseFile.data.toString('base64')}`
            : null;

        res.json({
            driver: {
                fullName: driver.fullName,
                email: driver.email,
                phone: driver.phone,
                gender: driver.gender,
                vehicleType: driver.vehicleType,
                image: imageBase64,
                license: licenseBase64,
            }
        });
    } catch (err) {
        console.error('JWT error:', err);
        res.status(401).json({ message: 'Invalid token' });
    }
}
async function registerPassenger(req, res) {
    const isUserAlreadyExists = await passengerModel.findOne({ email: req.body.email })
    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: 'Passenger Already exists'
        })
    }
    const hashPassword = await bcrypt.hash(req.body.password, 10)

    const passenger = await passengerModel.create({
        fullName: req.body.fullName,
        email: req.body.email,
        phone: req.body.phone,
        gender: req.body.gender,
        password: hashPassword,
    });


    const token = jwt.sign({
        id: passenger._id,
    }, process.env.JWT_SECRET)

    res.cookie('token', token)

    res.status(201).json({
        message: "Passenger registered successfully",
        passenger: {
            _id: passenger._id,
            fullName: passenger.fullName,
            email: passenger.email,
            phone: passenger.phone,
        }
    })
}
async function loginPassenger(req, res) {
    const passenger = await passengerModel.findOne({ email: req.body.email })
    if (!passenger) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(req.body.password, passenger.password)
    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }
    const token = jwt.sign({
        id: passenger._id,
    }, process.env.JWT_SECRET)

    res.cookie('token', token)

    res.status(201).json({
        message: "Passenger logged in successfully",
        driver: {
            _id: passenger._id,
            fullName: passenger.fullName,
            email: passenger.email,
        }
    })
}
async function logoutPassenger(req, res) {
    res.clearCookie('token')
    res.status(201).json({
        message: "Passenger logged out successfully"
    })
}

module.exports = {
    registerDriver,
    loginDriver,
    logoutDriver,
    getDriverDetails,
    registerPassenger,
    loginPassenger,
    logoutPassenger
}