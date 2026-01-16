const Car = require('../models/Car');
const ErrorHandler = require('../utils/errorHandler');

exports.createCar = async (req, res, next) => {
    try {
        const payload = req.body;
        payload.owner = req.user.id; // assuming auth middleware sets req.user
        const car = await Car.create(payload);
        res.status(201).json({ success: true, car });
    } catch (err) {
        next(new ErrorHandler(err.message, 500));
    }
}

exports.getCar = async (req, res, next) => {
    try {
        const car = await Car.findById(req.params.id).populate('owner', 'name email');
        if (!car) return next(new ErrorHandler('Car not found', 404));
        res.json({ success: true, car });
    } catch (err) {
        next(new ErrorHandler(err.message, 500));
    }
}

exports.listCars = async (req, res, next) => {
    try {
        const cars = await Car.find({}).sort({ createdAt: -1 });
        res.json({ success: true, cars });
    } catch (err) {
        next(new ErrorHandler(err.message, 500));
    }
}

// List a car for sale (admin or owner)
exports.listForSale = async (req, res, next) => {
    try {
        const car = await Car.findById(req.params.id);
        if (!car) return next(new ErrorHandler('Car not found', 404));
        // permission check
        if (car.owner.toString() !== req.user.id && req.user.role !== 'admin') return next(new ErrorHandler('Not authorized', 403));
        car.status = 'available';
        car.price = req.body.price || car.price;
        await car.save();
        res.json({ success: true, car });
    } catch (err) {
        next(new ErrorHandler(err.message, 500));
    }
}

// Buy car placeholder — assumes payment handled client-side
exports.buyCar = async (req, res, next) => {
    try {
        const car = await Car.findById(req.params.id);
        if (!car) return next(new ErrorHandler('Car not found', 404));
        if (car.status !== 'available') return next(new ErrorHandler('Car not available', 400));
        car.owner = req.user.id;
        car.status = 'sold';
        await car.save();
        res.json({ success: true, car });
    } catch (err) {
        next(new ErrorHandler(err.message, 500));
    }
}

// module.exports handled by exports above
