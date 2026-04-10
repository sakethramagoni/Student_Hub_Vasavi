const mongoose = require('mongoose');
const registerlogin = require('../models/registerloginmodel');

const connectDB = async () => {
    try {
        require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
        const conn = await mongoose.connect(process.env.CONNECTION_URL);
        console.log(`MongoDB Connected: ${conn.connection.host}`);

        const newAdmin = new registerlogin({
            username: "superadmin@test.com",
            password: "secureAdminPassword2026"
        });

        await newAdmin.save();
        console.log("Admin seeded successfully");

        process.exit(0);
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

connectDB();
