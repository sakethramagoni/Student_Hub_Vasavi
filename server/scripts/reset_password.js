const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

async function resetPassword() {
    await mongoose.connect(process.env.CONNECTION_URL);
    console.log('Connected to MongoDB');

    const users = require('../models/usermodel');
    
    // List all users
    const allUsers = await users.find({}, 'fullname email collegeId');
    console.log('\n=== ALL USERS IN DATABASE ===');
    allUsers.forEach((u, i) => {
        console.log(`${i+1}. ${u.fullname} | ${u.email} | ${u.collegeId}`);
    });

    // Reset password for sakethramagoni@gmail.com
    const email = 'sakethramagoni@gmail.com';
    const newPassword = 'Saketh@123';
    
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(newPassword, salt);
    
    const result = await users.updateOne(
        { email: email },
        { $set: { password: hashed, confirmpassword: hashed } }
    );

    if (result.modifiedCount > 0) {
        console.log(`\n✅ Password reset for: ${email}`);
        console.log(`   New password: ${newPassword}`);
    } else {
        console.log(`\n❌ User not found: ${email}`);
    }

    // Verify it works
    const user = await users.findOne({ email });
    const isMatch = await bcrypt.compare(newPassword, user.password);
    console.log(`   Verification: ${isMatch ? '✅ PASS' : '❌ FAIL'}`);

    await mongoose.disconnect();
    process.exit(0);
}

resetPassword().catch(err => { console.error(err); process.exit(1); });
