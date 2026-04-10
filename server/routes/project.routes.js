const express = require('express');
const router = express.Router();

const middleware = require('../middleware');

const studentprojectmodel = require('../models/studentprojectmodel');
const wantedmodel = require('../models/wantedmodel');
const users = require('../models/usermodel');


// ================= ADD STUDENT PROJECT =================
router.post('/addstudentproject', middleware, async (req, res) => {
    try {
        const { name, clgid, category, projecttitle, projectdescription, github, video, website } = req.body;

        const newstudentproject = new studentprojectmodel({
            name,
            clgid,
            category,
            projecttitle,
            projectdescription,
            github,
            video,
            website
        });

        await newstudentproject.save();

        const projectts = await studentprojectmodel.find();

        res.status(200).json({
            message: 'project saved successfully',
            update: projectts
        });

    } catch (err) {
        console.log(err);
        res.status(500).send('addproject Server Error');
    }
});


// ================= GET STUDENT PROJECT =================
router.get('/getstudentproject', middleware, async (req, res) => {
    try {
        const projectts = await studentprojectmodel.find();
        res.status(200).json(projectts);

    } catch (err) {
        console.log(err);
        res.status(500).send('getproject Server Error');
    }
});


// ================= ADD REQUIREMENTS =================
router.post('/addrequirements', middleware, async (req, res) => {
    try {
        const { skillsreq, theme } = req.body;

        const exist = await users.findById(req.user.id);

        if (!exist)
            return res.status(404).send('user not found');

        const newwanted = new wantedmodel({
            userid: exist.id,
            clgid: exist.collegeId,
            name: exist.fullname,
            skillsreq,
            theme
        });

        await newwanted.save();

        const allreq = await wantedmodel.find();

        res.status(200).json({
            message: 'requirements added successfully',
            update: allreq
        });

    } catch (err) {
        console.log(err);
        res.status(500).send('requirements Server Error');
    }
});


// ================= GET REQUIREMENTS =================
router.get('/getrequirements', middleware, async (req, res) => {
    try {
        const allreq = await wantedmodel.find();
        res.status(200).json(allreq);

    } catch (err) {
        console.log(err);
        res.status(500).send('getrequirements Server Error');
    }
});


// ================= DELETE REQUIREMENT =================
router.delete('/deleterequirement/:id', middleware, async (req, res) => {
    try {
        await wantedmodel.findByIdAndDelete(req.params.id);

        const allreq = await wantedmodel.find();

        res.status(200).json({
            message: 'requirements deleted successfully',
            update: allreq
        });

    } catch (err) {
        console.log(err);
        res.status(500).send('deleterequirement Server Error');
    }
});


module.exports = router;
