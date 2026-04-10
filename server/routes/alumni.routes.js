const express = require('express');
const router = express.Router();
const crypto = require('crypto');

const middleware = require('../middleware');
const users = require('../models/usermodel');
const aluminimodel = require('../models/aluminimodel');
const sendEmail = require('../sendmail');


// REGISTER ALUMNI
router.post('/aluminiregister', async (req, res) => {
    try {
        const exist = await aluminimodel.findOne({ email: req.body.email });
        if (exist) return res.status(400).send('user already registered');

        const newUser = new aluminimodel(req.body);
        await newUser.save();

        res.status(200).send('Alumni Registered Successfully');
    } catch (err) {
        res.status(500).send('aluminiregister Server Error');
    }
});


// GET ALL ALUMNI
router.get('/allaluminis', middleware, async (req, res) => {
    try {
        res.json(await aluminimodel.find());
    } catch (err) {
        res.status(500).send('allaluminis Server Error');
    }
});


// INDIVIDUAL ALUMNI PROFILE
router.get('/indprofilee2/:id', middleware, async (req, res) => {
    try {
        res.json(await aluminimodel.findById(req.params.id));
    } catch (err) {
        res.status(500).send('indprofilee2 Server Error');
    }
});


// ================= FORGET PASSWORD ALUMNI =================
router.post('/forgetpasswordalumini', async (req, res) => {
    try {
        const talumni = await aluminimodel.findOne({ email: req.body.email });
        if (!talumni) return res.status(404).send('user not found');

        const resetToken = talumni.getResetPassword();
        await talumni.save({ validateBeforeSave: false });

        const resetpasswordMessage = `Your Students Hub reset code is: ${resetToken}`;

        await sendEmail({
            email: talumni.email,
            subject: "Students Hub password Recovery",
            resetpasswordMessage,
        });

        res.status(200).json({
            success: true,
            message: `Email sent to ${talumni.email}`
        });

    } catch (err) {
        console.log(err);
        res.status(500).send('forgetpasswordalumini Server Error');
    }
});


// ================= RESET PASSWORD ALUMNI =================
router.post('/resetpasswordalumini/:token', async (req, res) => {
    try {
        const resetPasswordToken = crypto
            .createHash("sha256")
            .update(req.params.token)
            .digest("hex");

        const talumni = await aluminimodel.findOne({
            resetPasswordToken,
            resetPasswordExpire: { $gt: Date.now() },
        });

        if (!talumni)
            return res.status(400).send('password reset token invalid or expired');

        if (req.body.password !== req.body.confirmpassword)
            return res.status(400).send('password did not match');

        talumni.password = req.body.password;
        talumni.confirmpassword = req.body.password;
        talumni.resetPasswordToken = undefined;
        talumni.resetPasswordExpire = undefined;

        await talumni.save();

        res.status(200).send("password changed successfully");

    } catch (err) {
        console.log(err);
        res.status(500).send('resetpasswordalumini Server Error');
    }
});

// ================= PROJECT COLLABORATION RECOMMENDATIONS =================
const similarityUtils = require('../similarityUtils');

// Alumni finding student project partners
router.get('/recommendations/project-partners-students', middleware, async (req, res) => {
    try {
        const currentUser = await aluminimodel.findById(req.user.id) || await users.findById(req.user.id);
        if (!currentUser) return res.status(404).send('User not found');

        const allStudents = await users.find();
        const recommendations = await similarityUtils.getProjectRecommendations(currentUser, allStudents, 5);

        return res.json(recommendations);
    } catch (err) {
        console.log(err);
        return res.status(500).send('project-partners-students Server Error');
    }
});

// Alumni finding alumni project partners
router.get('/recommendations/project-partners-alumni', middleware, async (req, res) => {
    try {
        const currentUser = await aluminimodel.findById(req.user.id) || await users.findById(req.user.id);
        if (!currentUser) return res.status(404).send('User not found');

        const allAlumni = await aluminimodel.find();
        const recommendations = await similarityUtils.getProjectRecommendations(currentUser, allAlumni, 5);

        return res.json(recommendations);
    } catch (err) {
        console.log(err);
        return res.status(500).send('project-partners-alumni Server Error');
    }
});

module.exports = router;
