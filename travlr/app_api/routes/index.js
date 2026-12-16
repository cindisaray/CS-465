const express = require('express');
const router = express.Router();
const { expressjwt: jwt } = require('express-jwt');

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

// JWT authentication middleware
const auth = jwt({
    secret: process.env.JWT_SECRET,
    algorithms: ['HS256'],
    requestProperty: 'auth'
});

// GET all trips and POST a new trip
router.route('/trips')
    .get(tripsController.tripsList)
    .post(auth, tripsController.tripsAddTrip);

// GET, PUT and DELETE a specific trip
router.route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(auth, tripsController.tripsUpdateTrip)
    .delete(auth, tripsController.tripsDeleteTrip);

// Authentication endpoints
router.post('/register', authController.register);
router.post('/login', authController.login);

module.exports = router;