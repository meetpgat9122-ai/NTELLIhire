const Result = require('../models/resultmodel');
const Attempt = require('../models/attemptmodel');

const createResult = async (req, res) => {
    try {
        const { attemptId } = req.params;

        const {
            overallScore,
            strengths,
            weaknesses,
            feedback
        } = req.body;

        const attempt = await Attempt.findById(attemptId);

        if (!attempt) {
            return res.status(404).json({
                message: 'Interview attempt not found'
            });
        }

        if (attempt.status !== 'Completed') {
            return res.status(400).json({
                message: 'Interview is not completed yet'
            });
        }

        const result = await Result.create({
            attempt: attemptId,
            overallScore,
            strengths,
            weaknesses,
            feedback
        });

        res.status(201).json(result);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

module.exports = {
    createResult
};