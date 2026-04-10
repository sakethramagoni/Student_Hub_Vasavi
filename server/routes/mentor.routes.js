const express = require('express');
const router = express.Router();

const middleware = require('../middleware');
const mentorsmodel = require('../models/mentorsmodel'); // FIXED

router.post('/addmentor', middleware, async (req, res) => {
    try {
        const newmentor = new mentorsmodel(req.body);
        await newmentor.save();
        res.json(await mentorsmodel.find());
    } catch (err) {
        res.status(500).send('add mentor Server Error');
    }
});

router.get('/getmentors', middleware, async (req, res) => {
    try {
        res.json(await mentorsmodel.find());
    } catch (err) {
        res.status(500).send('get mentor Server Error');
    }
});

module.exports = router;
