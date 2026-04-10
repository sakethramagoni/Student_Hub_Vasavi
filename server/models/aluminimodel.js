const mongoose = require('mongoose')
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

const alumini = new mongoose.Schema({
    fullname: {
        type: String,
        required: true
    },
    collegeId: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    branch: {
        type: String,
        required: true
    },
    mobile: {
        type: String,
        required: true,
    },
    skill: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
    confirmpassword: {
        type: String,
        required: true,
    },
    pg: String,
    job: String,
    bio: String,
    project: String,
    github: String,
    linkedin: String,
    currentcompany: String,
    currentjoblocation: String,
    experience: String,
    quote: String,
    resetPasswordToken: String,
    resetPasswordExpire: Date,
})

alumini.methods.getResetPassword = function () {
    //create a random 20chars token
    const resetToken = crypto.randomBytes(20).toString("hex");
    //make that token a reset password token
    this.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex");
    //give that token a expire date
    this.resetPasswordExpire = Date.now() + 15 * 60 * 1000;

    return resetToken;
}

alumini.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        this.confirmpassword = this.password;
        next();
    } catch (err) {
        next(err);
    }
});

module.exports = mongoose.model('Alumini', alumini)




