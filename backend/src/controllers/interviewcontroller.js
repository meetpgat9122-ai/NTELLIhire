const Interview = require('../models/interviewmodel');

const createInterview = async (req, res) => {
    try {
        const interview = await Interview.create({
            title: req.body.title,
            description: req.body.description,
            duration: req.body.duration,
            createdBy: req.user.userId
        });

        res.status(201).json(interview);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};
const getInterviews = async (req, res) => {
    try {
        const interviews = await Interview.find({
            status: 'Active'
        });

        res.status(200).json(interviews);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};
module.exports = {
    createInterview,getInterviews
};