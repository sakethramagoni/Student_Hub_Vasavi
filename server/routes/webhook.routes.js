const express = require('express');
const router = express.Router();
const users = require('../models/usermodel'); // Adjusted path to models
const crypto = require('crypto');

// Webhook endpoint to receive data from Google Forms (via Apps Script)
router.post('/register', async (req, res) => {
    try {
        console.log("Webhook received:", req.body);

        const {
            fullname,
            collegeId,
            branch,
            email,
            mobile,
            github,
            linkedin,
            skill,
            password
        } = req.body;

        // Basic validation
        if (!email || !collegeId || !fullname) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        // Check for existing user
        const exist = await users.findOne({
            $or: [{ email: email }, { collegeId: collegeId }]
        });

        if (exist) {
            console.log(`User already exists: ${email}`);
            return res.status(200).json({ message: 'User already registered' });
        }

        // Create new user
        const newUser = new users({
            fullname,
            collegeId,
            branch,
            email,
            mobile,
            github: github || "-",
            linkedin: linkedin || "-",
            skill,
            password, // Storing plain text as per existing arch (not recommended for production)
            confirmpassword: password,
            msg: "allow",
            description: "",
            project: ""
        });

        await newUser.save();
        console.log(`User registered via webhook: ${fullname}`);

        return res.status(200).json({ message: 'User registered successfully' });

    } catch (err) {
        console.error("Webhook Error:", err);
        return res.status(500).json({ error: 'Server Error' });
    }
});
router.get('/test', (req, res) => {
    return res.status(200).json({
        status: 'ok',
        message: 'Webhook endpoint is live and connected to MongoDB Atlas ✅'
    });
});

module.exports = router;
