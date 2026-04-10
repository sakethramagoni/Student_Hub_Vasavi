const users = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// REGISTER
const registerUser = async (req, res) => {
    try {
        const { fullname, collegeId, branch, email, mobile, github, linkedin, skill, password, confirmpassword } = req.body;

        const exist = await users.findOne({ email });
        if (exist) return res.status(400).json({ message: "User already exists" });

        const existId = await users.findOne({ collegeId });
        if (existId) return res.status(400).json({ message: "College ID already registered" });

        if (password !== confirmpassword)
            return res.status(400).json({ message: "Passwords do not match" });

        const newUser = new users({
            fullname,
            collegeId,
            branch,
            email,
            mobile,
            github,
            linkedin,
            skill,
            password,
            msg: "allow"
        });

        await newUser.save();
        res.status(201).json({ message: "User registered successfully" });

    } catch (error) {
        res.status(500).json({ message: "Register Server Error" });
    }
};

// LOGIN
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await users.findOne({ email });
        if (!user) return res.status(404).json({ message: "User not found" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch)
            return res.status(401).json({ message: "Invalid password" });

        const payload = {
            user: { id: user.id }
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET || "defaultsecret",
            { expiresIn: "1d" },
            (err, token) => {
                if (err) throw err;
                res.json({ token });
            }
        );

    } catch (error) {
        res.status(500).json({ message: "Login Server Error" });
    }
};

// GET ALL
const getAllProfiles = async (req, res) => {
    try {
        const profiles = await users.find();
        res.json(profiles);
    } catch (error) {
        res.status(500).json({ message: "Get Profiles Error" });
    }
};

// GET MY PROFILE
const getMyProfile = async (req, res) => {
    try {
        const profile = await users.findById(req.user.id);
        res.json(profile);
    } catch (error) {
        res.status(500).json({ message: "Get Profile Error" });
    }
};

// UPDATE SKILL
const updateSkill = async (req, res) => {
    try {
        const { skill } = req.body;

        await users.findByIdAndUpdate(req.params.id, { skill });

        const updated = await users.findById(req.params.id);

        res.json({ message: "Skill updated", update: updated });

    } catch (error) {
        res.status(500).json({ message: "Update Skill Error" });
    }
};

// DELETE USER
const deleteUser = async (req, res) => {
    try {
        await users.findByIdAndDelete(req.params.id);
        res.json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Delete User Error" });
    }
};

module.exports = {
    registerUser,
    loginUser,
    getAllProfiles,
    getMyProfile,
    updateSkill,
    deleteUser
};
