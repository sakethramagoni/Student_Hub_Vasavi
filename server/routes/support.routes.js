const express = require('express');
const router = express.Router();

const middleware = require('../middleware');
const supportteammodel = require('../models/supportteammodel');     // ✅ FIXED
const supportteammodelbme = require('../models/supportteammodel2'); // ✅ FIXED


// ADD SUPPORT TEAM (Main)
router.post('/addsupportteam', middleware, async (req, res) => {
    try {
        const newmember = new supportteammodel(req.body);
        await newmember.save();

        const all = await supportteammodel.find();
        res.json(all);

    } catch (err) {
        console.log(err);
        res.status(500).send('addsupportteam Server Error');
    }
});


// ADD SUPPORT TEAM BME
router.post('/addsupportteambme', middleware, async (req, res) => {
    try {
        const newmember = new supportteammodelbme(req.body);
        await newmember.save();

        res.send('team member saved successfully');

    } catch (err) {
        console.log(err);
        res.status(500).send('addsupportteambme Server Error');
    }
});

module.exports = router;
