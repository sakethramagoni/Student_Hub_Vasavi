/**
 * SYNTHETIC DATA GENERATOR
 * 
 * Generates realistic student profiles for paper evaluation.
 * Profiles have diverse skills, branches, projects, and completeness levels.
 * 
 * Usage: node scripts/generate_synthetic_data.js
 * 
 * This inserts data into MongoDB. Run once before evaluation.
 * To clean up synthetic data: node scripts/generate_synthetic_data.js --cleanup
 */

const mongoose = require('mongoose');
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const bcrypt = require('bcryptjs');

const users = require('../models/usermodel');

// ============================================================
// REALISTIC DATA POOLS
// ============================================================

const BRANCHES = ['CSE', 'ECE', 'IT', 'EEE', 'Mechanical', 'Civil'];

const FIRST_NAMES = [
    'Aditya', 'Priya', 'Rahul', 'Sneha', 'Vikram', 'Ananya', 'Karthik', 'Pooja',
    'Arjun', 'Divya', 'Sai', 'Meghana', 'Harsha', 'Kavya', 'Nikhil', 'Shreya',
    'Ravi', 'Lakshmi', 'Varun', 'Nandini', 'Pranav', 'Swathi', 'Rohit', 'Deepika',
    'Suresh', 'Bhavani', 'Ajay', 'Mounika', 'Charan', 'Sravani', 'Manoj', 'Anusha',
    'Pavan', 'Keerthi', 'Teja', 'Sahasra', 'Vamsi', 'Ramya', 'Tarun', 'Lavanya',
    'Hemanth', 'Sowmya', 'Ganesh', 'Madhavi', 'Naveen', 'Sahithi', 'Krishna', 'Tejaswi',
    'Surya', 'Manasa', 'Prasad', 'Deepthi', 'Venkat', 'Chandana', 'Shankar', 'Vyshnavi',
    'Mahesh', 'Pallavi', 'Gopal', 'Harika', 'Raghav', 'Sirisha', 'Akhil', 'Supriya',
    'Bharath', 'Shravani', 'Dinesh', 'Vaishnavi', 'Phani', 'Sushma', 'Satish', 'Jyothi',
    'Uday', 'Priyanka', 'Rakesh', 'Sindhu', 'Lokesh', 'Apoorva', 'Naresh', 'Chaitra'
];

const LAST_NAMES = [
    'Reddy', 'Kumar', 'Sharma', 'Patel', 'Rao', 'Singh', 'Gupta', 'Verma',
    'Naidu', 'Choudhary', 'Joshi', 'Iyer', 'Nair', 'Das', 'Banerjee', 'Mishra',
    'Srinivas', 'Prasad', 'Murthy', 'Varma', 'Saxena', 'Agarwal', 'Bhat', 'Hegde',
    'Gowda', 'Raju', 'Chandra', 'Devi', 'Pandey', 'Tiwari'
];

// Skill pools by domain (realistic for engineering students)
const SKILL_POOLS = {
    frontend: ['React', 'Angular', 'Vue', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'Bootstrap', 'Tailwind', 'Next.js', 'jQuery'],
    backend: ['Node.js', 'Express', 'Python', 'Django', 'Flask', 'Java', 'Spring Boot', 'FastAPI', 'PHP', 'Laravel'],
    mobile: ['Flutter', 'React Native', 'Android', 'iOS', 'Kotlin', 'Swift'],
    database: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase', 'Redis', 'SQL'],
    devops: ['Docker', 'Kubernetes', 'AWS', 'Git', 'GitHub', 'Jenkins', 'CI/CD', 'Linux'],
    ml: ['Machine Learning', 'Python', 'TensorFlow', 'PyTorch', 'NLP', 'Deep Learning', 'Scikit-learn', 'Pandas', 'NumPy'],
    dataScience: ['Python', 'R', 'Pandas', 'NumPy', 'Matplotlib', 'Tableau', 'Power BI', 'SQL', 'Statistics'],
    embedded: ['Arduino', 'Raspberry Pi', 'IoT', 'C', 'C++', 'Embedded Systems', 'MATLAB'],
    networking: ['Networking', 'Cybersecurity', 'Linux', 'TCP/IP', 'Cloud Computing'],
    general: ['C', 'C++', 'Java', 'Python', 'Data Structures', 'Algorithms', 'OOP']
};

// Project pools by domain
const PROJECT_POOLS = {
    frontend: ['E-commerce Website', 'Portfolio Website', 'Social Media Dashboard', 'Blog Platform', 'Landing Page'],
    backend: ['REST API Server', 'Chat Application Backend', 'Authentication System', 'File Upload Service', 'Task Manager API'],
    fullstack: ['Students Hub Platform', 'Online Library System', 'Event Management System', 'Hospital Management', 'College ERP'],
    mobile: ['Food Delivery App', 'Fitness Tracker App', 'News Reader App', 'Weather App', 'Chat Messenger'],
    ml: ['Sentiment Analysis Tool', 'Image Classifier', 'Movie Recommendation System', 'Spam Detector', 'Chatbot', 'Fake News Detection'],
    iot: ['Smart Home Automation', 'Weather Station', 'Plant Watering System', 'Attendance System', 'Smart Parking'],
    data: ['Sales Dashboard', 'COVID Data Analysis', 'Stock Price Predictor', 'Customer Segmentation', 'Survey Analysis'],
    general: ['Calculator App', 'To-Do List', 'Snake Game', 'Quiz Application', 'Student Database']
};

const BIOS = [
    'Passionate about building web applications and solving real-world problems with technology.',
    'Aspiring software developer with a keen interest in full-stack development and cloud computing.',
    'Enthusiastic learner exploring machine learning and data science to create intelligent systems.',
    'Creative coder who loves designing beautiful user interfaces and seamless user experiences.',
    'Backend developer focused on building scalable and secure server-side applications.',
    'Mobile app developer passionate about creating cross-platform solutions for everyday problems.',
    'Data science enthusiast who enjoys uncovering insights from complex datasets.',
    'IoT and embedded systems developer building smart connected devices.',
    'Cybersecurity enthusiast focused on building secure systems and ethical hacking.',
    'Open source contributor and tech community builder.',
    'Competitive programmer with strong problem-solving skills in algorithms and data structures.',
    'DevOps engineer in training, learning CI/CD and cloud infrastructure.',
    'AI/ML researcher exploring natural language processing and computer vision applications.',
    'Full-stack developer experienced in MERN stack and microservices architecture.',
    'Interested in blockchain technology and decentralized applications.',
    '',  // Empty bio — simulates incomplete profile
    '',
    '-',
    ''
];

// ============================================================
// PROFILE TEMPLATES (Different student "types")
// Skills are spread across ALL branches — any student can learn any skill
// This ensures cross-branch recommendations (e.g., ECE student who knows React)
// ============================================================
const PROFILE_TEMPLATES = [
    // Type 1: Full-stack developer — can be ANY branch
    { skillDomains: ['frontend', 'backend', 'database'], projectDomains: ['fullstack', 'frontend'], branches: ['CSE', 'IT', 'ECE', 'EEE'], weight: 12 },
    // Type 2: Frontend specialist — cross-branch
    { skillDomains: ['frontend', 'general'], projectDomains: ['frontend', 'fullstack'], branches: ['CSE', 'IT', 'ECE', 'Mechanical'], weight: 8 },
    // Type 3: Backend specialist — cross-branch
    { skillDomains: ['backend', 'database', 'devops'], projectDomains: ['backend', 'fullstack'], branches: ['CSE', 'IT', 'ECE'], weight: 8 },
    // Type 4: ML/AI enthusiast — very cross-branch (ECE/EEE students also do ML)
    { skillDomains: ['ml', 'dataScience'], projectDomains: ['ml', 'data'], branches: BRANCHES, weight: 12 },
    // Type 5: Mobile developer — cross-branch
    { skillDomains: ['mobile', 'frontend'], projectDomains: ['mobile', 'frontend'], branches: ['CSE', 'IT', 'ECE'], weight: 6 },
    // Type 6: IoT/Embedded — cross-branch (CSE students also do IoT)
    { skillDomains: ['embedded', 'general'], projectDomains: ['iot', 'general'], branches: ['ECE', 'EEE', 'CSE', 'Mechanical'], weight: 8 },
    // Type 7: Data science — very cross-branch
    { skillDomains: ['dataScience', 'general'], projectDomains: ['data', 'ml'], branches: BRANCHES, weight: 8 },
    // Type 8: General/Beginner (sparse profile) — all branches
    { skillDomains: ['general'], projectDomains: ['general'], branches: BRANCHES, weight: 10 },
    // Type 9: DevOps/Cloud — cross-branch
    { skillDomains: ['devops', 'backend'], projectDomains: ['backend', 'fullstack'], branches: ['CSE', 'IT', 'ECE'], weight: 5 },
    // Type 10: Networking/Security — cross-branch
    { skillDomains: ['networking', 'general'], projectDomains: ['general'], branches: ['ECE', 'EEE', 'CSE', 'IT'], weight: 5 },
    // Type 11: Python generalist — Mech/Civil students who know Python, ML
    { skillDomains: ['ml', 'general'], projectDomains: ['ml', 'general'], branches: ['Mechanical', 'Civil'], weight: 6 },
    // Type 12: Web developer from non-CS branch
    { skillDomains: ['frontend', 'backend'], projectDomains: ['fullstack', 'general'], branches: ['ECE', 'EEE', 'Mechanical', 'Civil'], weight: 6 },
    // Type 13: Mixed skills across domains
    { skillDomains: ['frontend', 'ml'], projectDomains: ['fullstack', 'ml'], branches: BRANCHES, weight: 6 },
];

// ============================================================
// HELPER FUNCTIONS
// ============================================================

function randomChoice(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function randomSample(arr, min, max) {
    const count = Math.floor(Math.random() * (max - min + 1)) + min;
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return [...new Set(shuffled.slice(0, count))]; // unique items
}

function generateCollegeId(index) {
    // Format: 1602-2x-73x-xxx (matching VCE roll number pattern)
    const prefix = '1602';
    const second = '2' + Math.floor(Math.random() * 10); // 20-29
    const third = '73' + Math.floor(Math.random() * 10);  // 730-739
    const roll = String(index + 100).padStart(3, '0');      // 100-999
    return `${prefix}-${second}-${third}-${roll}`;
}

function generateEmail(fullname, index) {
    const clean = fullname.toLowerCase().replace(/\s+/g, '.');
    return `synth.${clean}.${index}@vce.ac.in`;
}

function generateGithub(fullname, hasSocial) {
    if (!hasSocial) return '-';
    const clean = fullname.toLowerCase().replace(/\s+/g, '');
    return `https://github.com/${clean}${Math.floor(Math.random() * 100)}`;
}

function generateLinkedin(fullname, hasSocial) {
    if (!hasSocial) return '-';
    const clean = fullname.toLowerCase().replace(/\s+/g, '-');
    return `https://linkedin.com/in/${clean}-${Math.floor(Math.random() * 1000)}`;
}

// Weighted random template selection
function selectTemplate() {
    const totalWeight = PROFILE_TEMPLATES.reduce((sum, t) => sum + t.weight, 0);
    let random = Math.random() * totalWeight;
    for (const template of PROFILE_TEMPLATES) {
        random -= template.weight;
        if (random <= 0) return template;
    }
    return PROFILE_TEMPLATES[0];
}

// ============================================================
// GENERATE PROFILES
// ============================================================

function generateProfiles(count = 80) {
    const profiles = [];
    const usedNames = new Set();

    for (let i = 0; i < count; i++) {
        // Pick template
        const template = selectTemplate();

        // Generate unique name
        let fullname;
        do {
            fullname = `${randomChoice(FIRST_NAMES)} ${randomChoice(LAST_NAMES)}`;
        } while (usedNames.has(fullname));
        usedNames.add(fullname);

        // Branch from template
        const branch = randomChoice(template.branches);

        // Skills: pick from template domains
        let allSkills = [];
        template.skillDomains.forEach(domain => {
            const pool = SKILL_POOLS[domain] || SKILL_POOLS.general;
            const picked = randomSample(pool, 1, 4);
            allSkills.push(...picked);
        });
        // Deduplicate and limit
        allSkills = [...new Set(allSkills)];
        const skillCount = Math.min(allSkills.length, Math.floor(Math.random() * 5) + 2); // 2-6 skills
        const skills = allSkills.slice(0, skillCount).join(', ');

        // Projects: pick from template domains
        let allProjects = [];
        template.projectDomains.forEach(domain => {
            const pool = PROJECT_POOLS[domain] || PROJECT_POOLS.general;
            const picked = randomSample(pool, 0, 2);
            allProjects.push(...picked);
        });
        allProjects = [...new Set(allProjects)];
        const projectCount = Math.min(allProjects.length, Math.floor(Math.random() * 3) + 1); // 1-3 projects
        const projects = allProjects.slice(0, projectCount).join(', ');

        // Profile completeness (variable — some profiles sparse, some full)
        const completeness = Math.random();
        const hasSocial = completeness > 0.3;  // 70% have social links
        const hasBio = completeness > 0.25;     // 75% have bio
        const hasProjects = completeness > 0.15; // 85% have projects

        const profile = {
            fullname: fullname,
            collegeId: generateCollegeId(i),
            email: generateEmail(fullname, i),
            branch: branch,
            mobile: `9${String(Math.floor(Math.random() * 999999999)).padStart(9, '0')}`,
            github: generateGithub(fullname, hasSocial),
            linkedin: generateLinkedin(fullname, hasSocial),
            skill: skills,
            description: hasBio ? randomChoice(BIOS.filter(b => b.length > 5)) || '' : '',
            project: hasProjects ? projects : '',
            password: 'SynthUser@123',
            confirmpassword: 'SynthUser@123',
            msg: 'synthetic_evaluation_user',  // Tag to identify synthetic users
        };

        profiles.push(profile);
    }

    return profiles;
}

// ============================================================
// MAIN: Insert into MongoDB
// ============================================================

async function main() {
    const args = process.argv.slice(2);
    const isCleanup = args.includes('--cleanup');
    const count = parseInt(args.find(a => !a.startsWith('--')) || '80');

    await mongoose.connect(process.env.CONNECTION_URL);
    console.log('✅ Connected to MongoDB\n');

    if (isCleanup) {
        console.log('🧹 Cleaning up synthetic users...');
        const result = await users.deleteMany({ msg: 'synthetic_evaluation_user' });
        console.log(`   Deleted ${result.deletedCount} synthetic users.`);
        await mongoose.disconnect();
        process.exit(0);
    }

    // Check if synthetic data already exists
    const existingSynth = await users.countDocuments({ msg: 'synthetic_evaluation_user' });
    if (existingSynth > 0) {
        console.log(`⚠️  Found ${existingSynth} existing synthetic users.`);
        console.log(`   Run with --cleanup first to remove them, or they will be added alongside.`);
        console.log(`   Proceeding to add ${count} more...\n`);
    }

    // Count real users
    const realUsers = await users.countDocuments({ msg: { $ne: 'synthetic_evaluation_user' } });
    console.log(`📊 Real users in database: ${realUsers}`);

    // Generate profiles
    console.log(`\n⚙️  Generating ${count} synthetic student profiles...`);
    const profiles = generateProfiles(count);

    // Show distribution
    const branchDist = {};
    profiles.forEach(p => {
        branchDist[p.branch] = (branchDist[p.branch] || 0) + 1;
    });
    console.log('\n📊 Branch Distribution:');
    Object.entries(branchDist).sort((a, b) => b[1] - a[1]).forEach(([branch, count]) => {
        console.log(`   ${branch.padEnd(12)} : ${count} students`);
    });

    // Skill statistics
    const avgSkills = profiles.reduce((sum, p) => sum + p.skill.split(',').length, 0) / profiles.length;
    const withGithub = profiles.filter(p => p.github !== '-').length;
    const withLinkedin = profiles.filter(p => p.linkedin !== '-').length;
    const withBio = profiles.filter(p => p.description && p.description.length > 5).length;
    const withProjects = profiles.filter(p => p.project && p.project.length > 2).length;

    console.log(`\n📊 Profile Statistics:`);
    console.log(`   Avg skills/user   : ${avgSkills.toFixed(1)}`);
    console.log(`   With GitHub       : ${withGithub}/${count} (${((withGithub/count)*100).toFixed(0)}%)`);
    console.log(`   With LinkedIn     : ${withLinkedin}/${count} (${((withLinkedin/count)*100).toFixed(0)}%)`);
    console.log(`   With Bio          : ${withBio}/${count} (${((withBio/count)*100).toFixed(0)}%)`);
    console.log(`   With Projects     : ${withProjects}/${count} (${((withProjects/count)*100).toFixed(0)}%)`);

    // Insert into database
    console.log(`\n⏳ Inserting ${count} profiles into MongoDB (passwords will be hashed)...`);
    let inserted = 0;
    for (const profile of profiles) {
        try {
            const newUser = new users(profile);
            await newUser.save();  // This triggers the bcrypt pre-save hook
            inserted++;
            if (inserted % 10 === 0) {
                process.stdout.write(`   Inserted ${inserted}/${count}...\r`);
            }
        } catch (err) {
            console.log(`   ⚠️ Skipped ${profile.fullname}: ${err.message}`);
        }
    }

    console.log(`\n\n✅ Successfully inserted ${inserted} synthetic students!`);
    console.log(`📊 Total users now: ${realUsers + inserted} (${realUsers} real + ${inserted} synthetic)`);
    console.log(`\n💡 To clean up later: node scripts/generate_synthetic_data.js --cleanup`);

    await mongoose.disconnect();
    process.exit(0);
}

main().catch(err => {
    console.error('Error:', err);
    process.exit(1);
});
