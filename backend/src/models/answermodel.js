const mongoose = require('mongoose');

const answerSchema = new mongoose.Schema(
    {
        attempt: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Attempt',
            required: true
        },

        question: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Question',
            required: true
        },

        answerText: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Answer = mongoose.model('Answer', answerSchema);

module.exports = Answer;