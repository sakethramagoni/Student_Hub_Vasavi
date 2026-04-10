const mongoose = require('mongoose');
const users = require('../models/usermodel');
const registerlogin = require('../models/registerloginmodel');
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.CONNECTION_URL);
        console.log(`MongoDB Connected: ${conn.connection.host}`);

        const allUsers = await users.find({});
        console.log(`Count of users: ${allUsers.length}`);

        const creds = await registerlogin.find({});
        console.log(`Count of admin creds: ${creds.length}`);
        console.log(creds);

        process.exit(0);
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

connectDB();
