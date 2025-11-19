const RideBookingModel = require('../models/bookride.model')

async function registerRideDetails(req, res) {
    const rideDetails = await RideBookingModel.create({
        pickup: req.body.pickup,
        drop: req.body.drop,
        passengers: req.body.passengers,
        paymentMethod: req.body.paymentMethod,
        rideType: req.body.rideType,
        user: req.passenger._id
    });

    return res.status(201).json({ success: true, rideDetails });
}

module.exports = {
    registerRideDetails
}