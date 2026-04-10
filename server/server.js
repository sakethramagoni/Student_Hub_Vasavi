const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ======================
// Database Connection
// ======================
mongoose.set('strictQuery', false);

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.CONNECTION_URL);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};

// ======================
// Middlewares
// ======================
app.use(express.json());
app.use(cors({ origin: "*" }));

app.get('/', (req, res) => {
    res.send('Students HUB API Running');
});

// ======================
// Import ALL Routes
// ======================

const userRoutes = require('./routes/user.routes');
const projectRoutes = require('./routes/project.routes');
const eventRoutes = require('./routes/event.routes');
//const adminRoutes = require('./routes/admin.routes');
const alumniRoutes = require('./routes/alumni.routes');
//const bmeRoutes = require('./routes/bme.routes'); // Empty file - disabled
const internshipRoutes = require('./routes/internship.routes');
const mentorRoutes = require('./routes/mentor.routes');
const queryRoutes = require('./routes/query.routes');
const resourceRoutes = require('./routes/resource.routes');
const reviewRoutes = require('./routes/review.routes');
const supportRoutes = require('./routes/support.routes');
//const teacherRoutes = require('./routes/teacher.routes'); // Empty file - disabled
const registerloginRoutes = require('./routes/registerlogin.routes');
const webhookRoutes = require('./routes/webhook.routes');
// ======================
// Use ALL Routes
// ======================

app.use('/', userRoutes);
app.use('/', projectRoutes);
app.use('/', eventRoutes);
//app.use('/', adminRoutes);
app.use('/', alumniRoutes);
//app.use('/', bmeRoutes); // Empty file - disabled
app.use('/', internshipRoutes);
app.use('/', mentorRoutes);
app.use('/', queryRoutes);
app.use('/', resourceRoutes);
app.use('/', reviewRoutes);
app.use('/', supportRoutes);
//app.use('/', teacherRoutes); // Empty file - disabled
app.use('/', registerloginRoutes);

app.use('/api/webhook', webhookRoutes);


// ======================
// Start Server
// ======================
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server is running...");
    });
});
