const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

async function fixPasswords() {
    await mongoose.connect(process.env.CONNECTION_URL);
    console.log('Connected to MongoDB');

    const users = require('../models/usermodel');
    const allUsers = await users.find();
    let fixed = 0;

    for (const user of allUsers) {
        // Check if password is NOT already hashed (bcrypt hashes start with $2b$)
        if (user.password && !user.password.startsWith('$2b$')) {
            console.log(`Fixing: ${user.fullname} (${user.email}) - password was plain text`);
            const salt = await bcrypt.genSalt(10);
            const hashed = await bcrypt.hash(user.password, salt);
            await users.updateOne(
                { _id: user._id },
                { $set: { password: hashed, confirmpassword: hashed } }
            );
            fixed++;
        } else {
            console.log(`OK: ${user.fullname} (${user.email}) - already hashed`);
        }
    }

    console.log(`\nDone! Fixed ${fixed} passwords out of ${allUsers.length} total users.`);
    await mongoose.disconnect();
    process.exit(0);
}

fixPasswords().catch(err => {
    console.error('Error:', err);
    process.exit(1);
});
