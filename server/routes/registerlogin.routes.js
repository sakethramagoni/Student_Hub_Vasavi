const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const registerloginmodel = require('../models/registerloginmodel');

// Create Admin
router.post('/addregisterlogin', async (req, res) => {
    try {
        const { username, password } = req.body;

        const exist = await registerloginmodel.findOne({ username });
        if (exist) return res.status(400).send('Admin already exists');

        const newadmin = new registerloginmodel({ username, password });
        await newadmin.save();

        res.status(200).send('Admin created successfully');
    } catch (err) {
        console.log(err);
        res.status(500).send('addregisterlogin Server Error');
    }
});


// Verify Admin
router.post('/verifyregisterlogin', async (req, res) => {
    try {
        console.log("verifyregisterlogin called with:", req.body);
        const { username, passwordv } = req.body;

        if (!username || !passwordv) {
            console.log("Missing fields");
            return res.status(200).send('failure');
        }

        const exist = await registerloginmodel.findOne({ username });
        if (!exist) {
            console.log("User not found");
            return res.status(200).send('failure');
        }

        const isMatch = await bcrypt.compare(passwordv, exist.password);
        if (!isMatch) {
            console.log("Password mismatch");
            return res.status(200).send('failure');
        }

        console.log("Success");
        res.status(200).send('success');
    } catch (err) {
        console.log(err);
        res.status(500).send('verifyregisterlogin Server Error');
    }
});


module.exports = router;
