const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema(
    {
        attempt: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Attempt',
            required: true,
            unique: true
        },

        overallScore: {
            type: Number,
            required: true
        },

        strengths: {
            type: [String],
            default: []
        },

        weaknesses: {
            type: [String],
            default: []
        },

        feedback: {
            type: String,
            default: ''
        }
    },
    {
        timestamps: true
    }
);

const Result = mongoose.model('Result', resultSchema);

module.exports = Result;