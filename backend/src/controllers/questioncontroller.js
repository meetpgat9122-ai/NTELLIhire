const Question = require('../models/questionmodel');

const createQuestion = async (req, res) => {
    try {
        const question = await Question.create({
            interview: req.body.interview,
            questionText: req.body.questionText,
            type: req.body.type,
            difficulty: req.body.difficulty
        });

        res.status(201).json(question);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};
const getQuestionsByInterview = async (req, res) => {
    try {
        const questions = await Question.find({
            interview: req.params.interviewId
        });

        res.status(200).json(questions);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};
module.exports = {
    createQuestion,getQuestionsByInterview
};