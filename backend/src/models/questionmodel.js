const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
    {
        interview: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Interview',
            required: true
        },

        questionText: {
            type: String,
            required: true
        },

        type: {
            type: String,
            enum: ['Technical', 'Behavioral', 'HR'],
            required: true
        },

        difficulty: {
            type: String,
            enum: ['Easy', 'Medium', 'Hard'],
            default: 'Medium'
        }
    },
    {
        timestamps: true
    }
);

const Question = mongoose.model('Question', questionSchema);

module.exports = Question;