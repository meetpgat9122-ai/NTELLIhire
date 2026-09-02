const mongoose = require('mongoose');

const attemptSchema = new mongoose.Schema(
    {
        candidate: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        interview: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Interview',
            required: true
        },

        startedAt: {
            type: Date,
            default: Date.now
        },

        completedAt: {
            type: Date
        },

        status: {
            type: String,
            enum: ['In Progress', 'Completed'],
            default: 'In Progress'
        }
    },
    {
        timestamps: true
    }
);

const Attempt = mongoose.model('Attempt', attemptSchema);

module.exports = Attempt;