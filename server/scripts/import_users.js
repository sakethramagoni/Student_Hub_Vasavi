const mongoose = require('mongoose');
const users = require('../models/usermodel');
const fs = require('fs');
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

// Connect to DB
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.CONNECTION_URL || 'mongodb://localhost:27017/students_hub');
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error connecting to MongoDB: ${error.message}`);
        process.exit(1);
    }
};

const importData = async () => {
    await connectDB();

    try {
        // Read JSON file
        const dataPath = './students_data.json';
        if (!fs.existsSync(dataPath)) {
            console.error(`Error: File not found at ${dataPath}`);
            console.log('Please export your Google Form data to JSON and save it as "students_data.json" in this directory.');
            process.exit(1);
        }

        const jsonData = fs.readFileSync(dataPath, 'utf-8');
        const students = JSON.parse(jsonData);

        console.log(`Found ${students.length} students to process...`);

        let successCount = 0;
        let failCount = 0;

        for (const student of students) {
            try {
                // Check if user already exists
                const existingUser = await users.findOne({
                    $or: [{ email: student.email }, { collegeId: student.collegeId }]
                });

                if (existingUser) {
                    console.log(`Skipping: User with email ${student.email} or ID ${student.collegeId} already exists.`);
                    failCount++;
                    continue;
                }

                // Add default fields if missing
                const newUser = new users({
                    fullname: student.fullname,
                    collegeId: student.collegeId,
                    branch: student.branch,
                    email: student.email,
                    mobile: student.mobile,
                    github: student.github || "-",
                    linkedin: student.linkedin || "-",
                    skill: student.skill,
                    password: student.password,
                    confirmpassword: student.confirmpassword || student.password,
                    msg: "allow", // Default setting
                    description: student.description || "",
                    project: student.project || ""
                });

                await newUser.save();
                console.log(`Imported: ${student.fullname} (${student.collegeId})`);
                successCount++;

            } catch (err) {
                console.error(`Failed to import ${student.fullname || 'Unknown'}: ${err.message}`);
                failCount++;
            }
        }

        console.log('------------------------------------------------');
        console.log(`Import Completed.`);
        console.log(`Successfully Imported: ${successCount}`);
        console.log(`Failed/Skipped: ${failCount}`);

        process.exit();

    } catch (error) {
        console.error(`Error during import: ${error}`);
        process.exit(1);
    }
};

importData();
