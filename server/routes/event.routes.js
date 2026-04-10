const express = require('express');
const router = express.Router();

const poster = require('../models/poster');
const auditoriummodel = require('../models/auditoriummodel');
const nexteventmodel = require('../models/nexteventmodel');


// ================= ADD POSTER =================
router.post('/addposter', async (req, res) => {
    try {
        const { pic } = req.body;

        const newPoster = new poster({ pic });
        await newPoster.save();

        res.json("successfully poster Updated");

    } catch (err) {
        console.log(err);
        res.status(500).send("addposter server error");
    }
});


// ================= GET POSTER =================
router.get('/getposter', async (req, res) => {
    try {
        const allPosters = await poster.find();
        res.json(allPosters);

    } catch (err) {
        console.log(err);
        res.status(500).send("getposter server error");
    }
});


// ================= ADD AUDITORIUM =================
router.post('/addauditorium', async (req, res) => {
    try {
        const { a1, a2, a3 } = req.body;

        const newauditorium = new auditoriummodel({ a1, a2, a3 });
        await newauditorium.save();

        const all = await auditoriummodel.find();

        res.status(200).json({
            message: 'Auditorium Added successfully',
            update: all
        });

    } catch (err) {
        console.log(err);
        res.status(500).send('auditorium Server Error');
    }
});


// ================= GET AUDITORIUM =================
router.get('/getauditorium', async (req, res) => {
    try {
        const all = await auditoriummodel.find();
        res.status(200).json(all);

    } catch (err) {
        console.log(err);
        res.status(500).send('getauditorium Server Error');
    }
});


// ================= UPDATE AUDITORIUM =================
router.put('/updateauditorium/:id', async (req, res) => {
    try {
        const { a1, a2, a3 } = req.body;

        await auditoriummodel.findByIdAndUpdate(req.params.id, {
            a1: a1 || "-",
            a2: a2 || "-",
            a3: a3 || "-"
        });

        res.status(200).send("Updated Auditorium successfully");

    } catch (err) {
        console.log(err);
        res.status(500).send('updateauditorium Server Error');
    }
});


// ================= DELETE AUDITORIUM =================
router.delete('/deleteauditorium/:id', async (req, res) => {
    try {
        await auditoriummodel.findByIdAndDelete(req.params.id);

        const all = await auditoriummodel.find();

        res.status(200).json({
            message: 'deleted Auditoriums successfully',
            update: all
        });

    } catch (err) {
        console.log(err);
        res.status(500).send('deleteauditorium Server Error');
    }
});


// ================= ADD NEXT EVENT =================
router.post('/addnextevent', async (req, res) => {
    try {
        const { nextevent } = req.body;

        const newnextevent = new nexteventmodel({ nextevent });
        await newnextevent.save();

        const all = await nexteventmodel.find();

        res.status(200).json({
            message: 'next event updated successfully',
            update: all
        });

    } catch (err) {
        console.log(err);
        res.status(500).send('addnextevent Server Error');
    }
});


// ================= GET NEXT EVENT =================
router.get('/getnextevent', async (req, res) => {
    try {
        const all = await nexteventmodel.find();
        res.status(200).json(all);

    } catch (err) {
        console.log(err);
        res.status(500).send('getnextevent Server Error');
    }
});


// ================= UPDATE NEXT EVENT =================
router.put('/updatenextevent/:id/:nextevent', async (req, res) => {
    try {
        await nexteventmodel.findByIdAndUpdate(req.params.id, {
            nextevent: req.params.nextevent || "No Events"
        });

        const all = await nexteventmodel.find();

        res.status(200).json({
            message: "Updated next event successfully",
            update: all
        });

    } catch (err) {
        console.log(err);
        res.status(500).send('updatenextevent Server Error');
    }
});


module.exports = router;
