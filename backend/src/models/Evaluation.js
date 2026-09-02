const mongoose = require("mongoose");

const evaluationSchema = new mongoose.Schema(
    {
        attempt: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Attempt",
            required: true
        },

        questionId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Question",
            required: true
        },
        
        question: {
            type: String,
            required: true
        },

        answer: {
            type: String,
            required: true
        },

        score: {
            type: Number,
            required: true,
            min: 0,
            max: 10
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
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Evaluation", evaluationSchema);