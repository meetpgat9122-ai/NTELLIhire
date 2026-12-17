const Evaluation = require('../models/Evaluation');
const Attempt = require('../models/attemptmodel');

const getAttemptEvaluation = async (req, res) => {
    try {
        const { attemptId } = req.params;

        // Find the interview attempt
        const attempt = await Attempt.findById(attemptId);

        if (!attempt) {
            return res.status(404).json({
                message: 'Interview attempt not found'
            });
        }

        // Check whether logged-in candidate owns this attempt
        if (attempt.candidate.toString() !== req.user.userId) {
            return res.status(403).json({
                message: 'You are not allowed to view this evaluation'
            });
        }

        // Find all evaluations for this attempt
        const evaluations = await Evaluation.find({
            attempt: attemptId
        });

        if (evaluations.length === 0) {
            return res.status(404).json({
                message: 'No evaluations found for this attempt'
            });
        }

        // Calculate total score
        let totalScore = 0;

        evaluations.forEach((evaluation) => {
            totalScore += evaluation.score;
        });

        // Calculate average score
        const overallScore = totalScore / evaluations.length;

        res.status(200).json({
            attemptId,
            totalQuestions: evaluations.length,
            overallScore: Number(overallScore.toFixed(2)),
            evaluations
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};
const getPerformanceSummary = async (req, res) => {
    try {
        const { attemptId } = req.params;

        // 1. Find the interview attempt
        const attempt = await Attempt.findById(attemptId);

        if (!attempt) {
            return res.status(404).json({
                message: 'Interview attempt not found'
            });
        }

        // 2. Check ownership
        if (attempt.candidate.toString() !== req.user.userId) {
            return res.status(403).json({
                message: 'You are not allowed to view this summary'
            });
        }

        // 3. Get all evaluations
        const evaluations = await Evaluation.find({
            attempt: attemptId
        });

        if (evaluations.length === 0) {
            return res.status(404).json({
                message: 'No evaluations found for this attempt'
            });
        }

        // 4. Calculate overall score
        let totalScore = 0;

        evaluations.forEach((evaluation) => {
            totalScore += evaluation.score;
        });

        const overallScore = totalScore / evaluations.length;

        // 5. Collect strengths and weaknesses
        const strengths = [];
        const weaknesses = [];

        evaluations.forEach((evaluation) => {
            strengths.push(...evaluation.strengths);
            weaknesses.push(...evaluation.weaknesses);
        });

        // 6. Create response
        res.status(200).json({
            attemptId,
            totalQuestions: evaluations.length,
            evaluatedQuestions: evaluations.length,
            overallScore: Number(overallScore.toFixed(2)),

            summary: {
                strengths,
                weaknesses
            }
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

module.exports = {
    getAttemptEvaluation, getPerformanceSummary
};