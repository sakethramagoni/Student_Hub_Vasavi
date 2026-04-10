const express = require('express');
const router = express.Router();

const adminbmemodel = require('../models/adminbmemodel');

router.post('/newadminbme', async (req, res) => {
    try {
        const newadmin = new adminbmemodel(req.body);
        await newadmin.save();
        res.send('New Admin saved successfully');
    } catch (err) {
        res.status(500).send('New Admin Server Error');
    }
});

router.post('/verifyadminbme', async (req, res) => {
    try {
        const exist = await adminbmemodel.findOne({ email: req.body.email });
        if (!exist) return res.send('Invalid info');
        if (exist.password !== req.body.password)
            return res.send('Incorrect Password');
        res.send('success');
    } catch (err) {
        res.status(500).send('verify Admin Server Error');
    }
});

module.exports = router;
