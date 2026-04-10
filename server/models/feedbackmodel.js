const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'users'
    },
    recommendedUserId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'users'
    },
    feedback: {
        type: String,
        enum: ['positive', 'negative'],
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

// Compound index: one feedback per user-recommendation pair
feedbackSchema.index({ userId: 1, recommendedUserId: 1 }, { unique: true });

module.exports = mongoose.model('Feedback', feedbackSchema);
