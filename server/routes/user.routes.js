const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

const middleware = require('../middleware');
const users = require('../models/usermodel');
const aluminimodel = require('../models/aluminimodel');
const usersbme = require('../models/usermodel2');
const sendEmail = require('../sendmail');


// ================= REGISTER =================
router.post('/register', async (req, res) => {
    try {
        const { fullname, collegeId, branch, email, mobile, github, linkedin, skill, password, confirmpassword } = req.body;

        const exist = await users.findOne({ email });
        if (exist) return res.status(400).send('user already registered');

        const existId = await users.findOne({ collegeId });
        if (existId) return res.status(400).send('this collegeID already registered');

        if (password !== confirmpassword)
            return res.status(400).send('password invalid');

        const newUser = new users({
            fullname, collegeId, branch, email, mobile,
            github, linkedin, skill, password,
            confirmpassword, msg: "allow"
        });

        await newUser.save();
        res.status(200).send('User Registered Successfully');

    } catch (err) {
        console.log(err);
        res.status(500).send('register Server Error');
    }
});


// ================= LOGIN =================
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        let exist = await users.findOne({ email });
        if (!exist) exist = await aluminimodel.findOne({ email });

        if (!exist)
            return res.status(404).send('User not Exist plz register');

        const isMatch = await bcrypt.compare(password, exist.password);
        if (!isMatch)
            return res.status(401).send('password invalid');

        const payload = {
            user: { id: exist.id }
        };

        jwt.sign(payload, 'jwtPassword', { expiresIn: "1d" },
            (err, token) => {
                if (err) throw err;
                res.json({ token: token, id: exist.collegeId });
            });

    } catch (err) {
        console.log(err);
        res.status(500).send('login Server Error');
    }
});


// ================= GET ALL PROFILES =================
router.get('/allprofiles', middleware, async (req, res) => {
    try {
        const allprofiles = await users.find();
        res.json(allprofiles);
    } catch (err) {
        console.log(err);
        res.status(500).send('allprofiles Server Error');
    }
});


// ================= GET MY PROFILE =================
router.get('/myprofile', middleware, async (req, res) => {
    try {
        let myprofile = await users.findById(req.user.id);
        if (!myprofile)
            myprofile = await aluminimodel.findById(req.user.id);

        res.json(myprofile);
    } catch (err) {
        console.log(err);
        res.status(500).send('myprofile Server Error');
    }
});


// ================= GET INDIVIDUAL PROFILE =================
router.get('/indprofilee/:id', middleware, async (req, res) => {
    try {
        const indprofile = await users.findById(req.params.id);
        res.json(indprofile);
    } catch (err) {
        console.log(err);
        res.status(500).send('indprofile Server Error');
    }
});


// ================= UPDATE SKILL =================
router.put('/updatemyprofile/:id', middleware, async (req, res) => {
    try {
        const { newSkill } = req.body;

        await users.findByIdAndUpdate(req.params.id, {
            skill: newSkill || "c",
        });

        const updated = await users.findById(req.user.id);

        res.status(200).json({
            message: "successfully updated new skill",
            update: updated
        });

    } catch (err) {
        console.log(err);
        res.status(500).send('updatemyprofile Server Error');
    }
});


// ================= UPDATE GITHUB =================
router.put('/updatemygithub/:id', middleware, async (req, res) => {
    try {
        const { newgithub } = req.body;

        await users.findByIdAndUpdate(req.params.id, {
            github: newgithub || "-"
        });

        const updated = await users.findById(req.user.id);

        res.status(200).json({
            message: "successfully Added github",
            update: updated
        });

    } catch (err) {
        console.log(err);
        res.status(500).send('updatemygithub Server Error');
    }
});


// ================= UPDATE LINKEDIN =================
router.put('/updatemylinkedin/:id', middleware, async (req, res) => {
    try {
        const { newlinkedin } = req.body;

        await users.findByIdAndUpdate(req.params.id, {
            linkedin: newlinkedin || "-"
        });

        const updated = await users.findById(req.user.id);

        res.status(200).json({
            message: "successfully Added linkedin",
            update: updated
        });

    } catch (err) {
        console.log(err);
        res.status(500).send('updatemylinkedin Server Error');
    }
});


// ================= UPDATE PROJECT =================
router.put('/updatemyproject/:id', middleware, async (req, res) => {
    try {
        const { project } = req.body;

        await users.findByIdAndUpdate(req.params.id, {
            project: project || "-"
        });

        const updated = await users.findById(req.user.id);

        res.status(200).json({
            message: "successfully updated project",
            update: updated
        });

    } catch (err) {
        console.log(err);
        res.status(500).send('updatemyproject Server Error');
    }
});


// ================= UPDATE DESCRIPTION =================
router.put('/updatemydescription/:id', middleware, async (req, res) => {
    try {
        const { description } = req.body;

        await users.findByIdAndUpdate(req.params.id, {
            description: description || "-"
        });

        const updated = await users.findById(req.user.id);

        res.status(200).json({
            message: "successfully updated bio",
            update: updated
        });

    } catch (err) {
        console.log(err);
        res.status(500).send('updatemydescription Server Error');
    }
});


// ================= DELETE USER =================
router.delete('/delete/:id', middleware, async (req, res) => {
    try {
        await users.findByIdAndDelete(req.params.id);
        res.status(200).send('deleted successfully');
    } catch (err) {
        console.log(err);
        res.status(500).send('delete Server Error');
    }
});


// ================= FORGET PASSWORD =================
router.post('/forgetpassword', async (req, res) => {
    try {
        const tuser = await users.findOne({ email: req.body.email });
        if (!tuser) return res.status(404).send('user not found');

        const resetToken = tuser.getResetPassword();
        await tuser.save({ validateBeforeSave: false });

        const resetpasswordMessage = `Your Students Hub reset code is: ${resetToken}`;

        await sendEmail({
            email: tuser.email,
            subject: "Students Hub password Recovery",
            resetpasswordMessage,
        });

        res.status(200).json({
            success: true,
            message: `Email sent to ${tuser.email}`
        });

    } catch (err) {
        console.log(err);
        res.status(500).send('forgetpassword Server Error');
    }
});


// ================= RESET PASSWORD =================
router.post('/resetpassword/:token', async (req, res) => {
    try {
        const resetPasswordToken = crypto
            .createHash("sha256")
            .update(req.params.token)
            .digest("hex");

        const tuser = await users.findOne({
            resetPasswordToken,
            resetPasswordExpire: { $gt: Date.now() },
        });

        if (!tuser)
            return res.status(400).send('password reset token invalid or expired');

        if (req.body.password !== req.body.confirmpassword)
            return res.status(400).send('password did not match');

        tuser.password = req.body.password;
        tuser.confirmpassword = req.body.password;
        tuser.resetPasswordToken = undefined;
        tuser.resetPasswordExpire = undefined;

        await tuser.save();

        res.status(200).send("password changed successfully");

    } catch (err) {
        console.log(err);
        res.status(500).send('resetpassword Server Error');
    }
});


// ================= GET PRESENT USER BME =================
router.get('/getpresentuserbme', middleware, async (req, res) => {
    try {
        const exist = await usersbme.findById(req.user.id);
        res.status(200).json(exist.collegeId);
    } catch (err) {
        console.log(err);
        res.status(500).send('getpresentuser Server Error');
    }
});

// ================= RECOMMENDATIONS =================
const similarityUtils = require('../similarityUtils');
const Feedback = require('../models/feedbackmodel');

router.get('/recommendations/students', middleware, async (req, res) => {
    try {
        const currentUser = await users.findById(req.user.id) || await aluminimodel.findById(req.user.id);
        if (!currentUser) return res.status(404).send('User not found');

        // GAP 3: Load user's past feedback for score adjustment
        const pastFeedback = await Feedback.find({ userId: req.user.id });
        const feedbackMap = new Map();
        pastFeedback.forEach(f => feedbackMap.set(f.recommendedUserId.toString(), f.feedback));

        const allStudents = await users.find();
        const recommendations = await similarityUtils.getRecommendations(currentUser, allStudents, 5, feedbackMap);

        return res.json(recommendations);
    } catch (err) {
        console.log(err);
        return res.status(500).send('recommendations/students Server Error');
    }
});

router.get('/recommendations/alumni', middleware, async (req, res) => {
    try {
        const currentUser = await users.findById(req.user.id) || await aluminimodel.findById(req.user.id);
        if (!currentUser) return res.status(404).send('User not found');

        const pastFeedback = await Feedback.find({ userId: req.user.id });
        const feedbackMap = new Map();
        pastFeedback.forEach(f => feedbackMap.set(f.recommendedUserId.toString(), f.feedback));

        const allAlumni = await aluminimodel.find();
        const recommendations = await similarityUtils.getRecommendations(currentUser, allAlumni, 5, feedbackMap);

        return res.json(recommendations);
    } catch (err) {
        console.log(err);
        return res.status(500).send('recommendations/alumni Server Error');
    }
});

// ================= PROJECT COLLABORATION RECOMMENDATIONS =================
router.get('/recommendations/project-partners', middleware, async (req, res) => {
    try {
        const currentUser = await users.findById(req.user.id) || await aluminimodel.findById(req.user.id);
        if (!currentUser) return res.status(404).send('User not found');

        const allUsers = await users.find();
        const recommendations = await similarityUtils.getProjectRecommendations(currentUser, allUsers, 5);

        return res.json(recommendations);
    } catch (err) {
        console.log(err);
        return res.status(500).send('project-partners Server Error');
    }
});

router.get('/recommendations/project-partners-alumni', middleware, async (req, res) => {
    try {
        const currentUser = await users.findById(req.user.id) || await aluminimodel.findById(req.user.id);
        if (!currentUser) return res.status(404).send('User not found');

        const allAlumni = await aluminimodel.find();
        const recommendations = await similarityUtils.getProjectRecommendations(currentUser, allAlumni, 5);

        return res.json(recommendations);
    } catch (err) {
        console.log(err);
        return res.status(500).send('project-partners-alumni Server Error');
    }
});

// ================= GAP 3: RECOMMENDATION FEEDBACK (Base Paper Gap) =================
// SBERT is static — this adds an implicit feedback loop so the system learns
// from user interactions and adjusts future recommendations accordingly.
router.post('/recommendations/feedback', middleware, async (req, res) => {
    try {
        const { recommendedUserId, feedback } = req.body;

        if (!recommendedUserId || !['positive', 'negative'].includes(feedback)) {
            return res.status(400).json({ error: 'Invalid feedback. Must have recommendedUserId and feedback (positive/negative)' });
        }

        // Upsert: update if exists, create if not
        const result = await Feedback.findOneAndUpdate(
            { userId: req.user.id, recommendedUserId: recommendedUserId },
            { feedback: feedback, timestamp: Date.now() },
            { upsert: true, new: true }
        );

        return res.json({
            success: true,
            message: `Feedback recorded: ${feedback}`,
            data: result
        });
    } catch (err) {
        console.log(err);
        return res.status(500).send('feedback Server Error');
    }
});

// Get user's feedback history
router.get('/recommendations/feedback', middleware, async (req, res) => {
    try {
        const feedbackList = await Feedback.find({ userId: req.user.id });
        const feedbackMap = {};
        feedbackList.forEach(f => {
            feedbackMap[f.recommendedUserId.toString()] = f.feedback;
        });
        return res.json(feedbackMap);
    } catch (err) {
        console.log(err);
        return res.status(500).send('get feedback Server Error');
    }
});

module.exports = router;

