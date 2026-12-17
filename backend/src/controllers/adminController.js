const Attempt = require('../models/attemptmodel');
const Evaluation = require('../models/Evaluation');
const Answer = require('../models/answermodel');

const getAllAttempts = async (req, res) => {
    try {

        const attempts = await Attempt.find()
            .populate('candidate', '-password');

        res.status(200).json({
            count: attempts.length,
            attempts
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};


const getAttemptDetails = async (req, res) => {
    try {

        const { attemptId } = req.params;

        // Find attempt
        const attempt = await Attempt.findById(attemptId)
            .populate('candidate', '-password');

        if (!attempt) {
            return res.status(404).json({
                message: 'Interview attempt not found'
            });
        }

        // Find answers
        const answers = await Answer.find({
            attempt: attemptId
        }).populate('question');

        // Find AI evaluations
        const evaluations = await Evaluation.find({
            attempt: attemptId
        });

        // Calculate overall score
        let overallScore = 0;

        if (evaluations.length > 0) {

            let totalScore = 0;

            evaluations.forEach((evaluation) => {
                totalScore += evaluation.score;
            });

            overallScore = totalScore / evaluations.length;
        }

        res.status(200).json({
            attempt,
            answers,
            evaluations,
            overallScore: Number(overallScore.toFixed(2))
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};


module.exports = {
    getAllAttempts,
    getAttemptDetails
};