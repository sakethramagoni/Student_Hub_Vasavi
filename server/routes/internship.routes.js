const express = require('express');
const router = express.Router();

const middleware = require('../middleware');
const Internshipmodel = require('../models/Internshipmodel'); // FIXED

router.post('/addinternship', middleware, async (req, res) => {
    try {
        const newinternship = new Internshipmodel(req.body);
        await newinternship.save();
        res.json(await Internshipmodel.find());
    } catch (err) {
        res.status(500).send('add internship Server Error');
    }
});

router.get('/getinternship', middleware, async (req, res) => {
    try {
        res.json(await Internshipmodel.find());
    } catch (err) {
        res.status(500).send('get internship Server Error');
    }
});

module.exports = router;
