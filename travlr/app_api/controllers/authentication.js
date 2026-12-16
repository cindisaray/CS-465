const passport = require('passport');
const User = require('../models/user');

// Register a new user
const register = async (req, res) => {
    const { name, email, password } = req.body || {};

    if (!name || !email || !password ||
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof password !== 'string') {
        return res.status(400).json({
            message: 'All fields are required'
        });
    }

    try {
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: 'User already exists'
            });
        }

        const user = new User({ name, email });

        user.setPassword(password);

        await user.save();

        return res.status(201).json({
            token: user.generateJWT()
        });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                message: 'User already exists'
            });
        }

        return res.status(500).json({
            message: 'Registration failed'
        });
    }
};

// Log in an existing user
const login = (req, res, next) => {
    const { email, password } = req.body || {};

    if (!email || !password ||
        typeof email !== 'string' ||
        typeof password !== 'string') {
        return res.status(400).json({
            message: 'All fields are required'
        });
    }

    passport.authenticate('local', {
        session: false
    }, (err, user) => {
        if (err) {
            return res.status(500).json({
                message: 'Authentication failed'
            });
        }

        if (!user) {
            return res.status(401).json({
                message: 'Incorrect email or password'
            });
        }

        return res.status(200).json({
            token: user.generateJWT()
        });
    })(req, res, next);
};

module.exports = {
    register,
    login
};