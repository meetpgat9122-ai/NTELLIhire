const mongoose = require('mongoose');

const interviewSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },

        description: {
            type: String,
            required: true
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        duration: {
            type: Number,
            required: true
        },

        status: {
            type: String,
            enum: ['Active', 'Inactive'],
            default: 'Active'
        }
    },
    {
        timestamps: true
    }
);

const Interview = mongoose.model('Interview', interviewSchema);

module.exports = Interview;