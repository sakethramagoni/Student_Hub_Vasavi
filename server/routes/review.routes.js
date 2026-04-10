const express = require('express');
const router = express.Router();

const middleware = require('../middleware');
const reviewmodel = require('../models/reviewmodel');      
const users = require('../models/usermodel');              
const aluminimodel = require('../models/aluminimodel');    


// ADD REVIEW
router.post('/addreview', middleware, async (req, res) => {
    try {
        let exist = await users.findById(req.user.id);
        if (!exist) exist = await aluminimodel.findById(req.user.id);

        const newReview = new reviewmodel({
            messageSender: exist.email,
            messageSenderId: exist._id,
            messageSenderclgId: exist.collegeId,
            messageReceiver: req.body.messageReceiver,
            message: req.body.message
        });

        await newReview.save();
        res.status(200).send('Message Sent successfully');

    } catch (err) {
        console.log(err);
        res.status(500).send('addreview Server Error');
    }
});


// MY REVIEWS
router.get('/myreview', middleware, async (req, res) => {
    try {
        const all = await reviewmodel.find();
        const myreviews = all.filter(r =>
            r.messageReceiver.toString() === req.user.id.toString()
        );

        res.json(myreviews);

    } catch (err) {
        console.log(err);
        res.status(500).send('myreview Server Error');
    }
});

module.exports = router;
