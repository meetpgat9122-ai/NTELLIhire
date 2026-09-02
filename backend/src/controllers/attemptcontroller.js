const Attempt = require('../models/attemptmodel');
const Interview = require('../models/interviewmodel');

const startInterview = async (req, res) => {
    try {
        const { interviewId } = req.params;

        // Check whether interview exists
        const interview = await Interview.findById(interviewId);

        if (!interview) {
            return res.status(404).json({
                message: 'Interview not found'
            });
        }

        // Create attempt
        const attempt = await Attempt.create({
            candidate: req.user.userId,
            interview: interviewId
        });

        res.status(201).json(attempt);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const completeInterview = async (req, res) => {
    try {
        const { attemptId } = req.params;

        const attempt = await Attempt.findById(attemptId);

        if (!attempt) {
            return res.status(404).json({
                message: 'Interview attempt not found'
            });
        }

        // Make sure this attempt belongs to logged-in candidate
        if (attempt.candidate.toString() !== req.user.userId) {
            return res.status(403).json({
                message: 'You are not allowed to complete this attempt'
            });
        }

        // Prevent completing an already completed interview
        if (attempt.status === 'Completed') {
            return res.status(400).json({
                message: 'Interview already completed'
            });
        }

        attempt.status = 'Completed';
        attempt.completedAt = new Date();

        await attempt.save();

        res.status(200).json({
            message: 'Interview completed successfully',
            attempt
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};






module.exports = {
    startInterview,completeInterview
};