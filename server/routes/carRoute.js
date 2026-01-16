const express = require('express');
const { createCar, getCar, listCars, listForSale, buyCar } = require('../controllers/carController');
const { isAuthenticatedUser } = require('../middlewares/user_actions/auth');

const router = express.Router();

router.route('/cars').get(listCars);
router.route('/car/new').post(isAuthenticatedUser, createCar);
router.route('/car/:id').get(getCar);
router.route('/car/:id/list').put(isAuthenticatedUser, listForSale);
router.route('/car/:id/buy').post(isAuthenticatedUser, buyCar);

module.exports = router;
