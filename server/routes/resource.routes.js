const express = require('express');
const router = express.Router();

const middleware = require('../middleware');
const resourcemodel = require('../models/resourcemodel');  

router.post('/addresource', middleware, async (req, res) => {
    try {
        const newresource = new resourcemodel(req.body);
        await newresource.save();
        res.json(await resourcemodel.find());
    } catch (err) {
        res.status(500).send('add resource Server Error');
    }
});

router.get('/getresource', middleware, async (req, res) => {
    try {
        res.json(await resourcemodel.find());
    } catch (err) {
        res.status(500).send('get resource Server Error');
    }
});

module.exports = router;
