const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

router.post('/register', async (req, res) => {
    const { email, password, role } = req.body; // Role can be optional, defaults to 'user'

    try {
        // Check if user already exists
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: 'User already registered.' });
        }

        // 1. Password Hashing (bcrypt)
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Create new user and save the hash
        user = new User({
            email,
            password: hashedPassword,
            role: role || 'user' // Allow 'admin' creation here for testing
        });

        await user.save();
        res.status(201).json({ message: 'User registered successfully.' });

    } catch (err) {
        res.status(500).json({ message: 'Server error during registration.', error: err.message });
    }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        // Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        // Compare password with stored hash
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        // 2. JSON Web Tokens (JWT)
        // Payload includes non-sensitive data (ID and role)
        const payload = {
            id: user._id,
            role: user.role
        };

        const token = jwt.sign(
            payload, 
            process.env.JWT_SECRET, 
            { expiresIn: '1h' } // Token expires in 1 hour
        );

        res.status(200).json({ 
            message: 'Login successful.',
            token,
            role: user.role
        });

    } catch (err) {
        res.status(500).json({ message: 'Server error during login.', error: err.message });
    }
});

module.exports = router;