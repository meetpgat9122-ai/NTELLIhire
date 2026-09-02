const Answer = require('../models/answermodel');
const Attempt = require('../models/attemptmodel');
const Question = require('../models/questionmodel');
const Evaluation = require('../models/Evaluation');

const { evaluateAnswer } = require('../services/aiService');


const submitAnswer = async (req, res) => {
    try {
        const { attemptId, questionId } = req.params;
        const { answerText } = req.body;


        // Check whether attempt exists
        const attempt = await Attempt.findById(attemptId);

        if (!attempt) {
            return res.status(404).json({
                message: 'Interview attempt not found'
            });
        }


        // Make sure this attempt belongs to logged-in candidate
        if (attempt.candidate.toString() !== req.user.userId) {
            return res.status(403).json({
                message: 'You are not allowed to submit this answer'
            });
        }


        // Check whether question exists
        const question = await Question.findById(questionId);

        if (!question) {
            return res.status(404).json({
                message: 'Question not found'
            });
        }


        // Save answer
        const answer = await Answer.create({
            attempt: attemptId,
            question: questionId,
            answerText
        });


        // Evaluate answer using AI
        const evaluation = await evaluateAnswer(
            question.questionText,
            answerText
        );
        const savedEvaluation = await Evaluation.create({
            attempt: attemptId,
            questionId: questionId,
            question: question.questionText,
            answer: answerText,
            score: evaluation.score,
            strengths: evaluation.strengths,
            weaknesses: evaluation.weaknesses,
            feedback: evaluation.feedback
        });


        // Return answer + AI evaluation
        res.status(201).json({
            answer,
            evaluation,savedEvaluation
        });


    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};


module.exports = {
    submitAnswer
};