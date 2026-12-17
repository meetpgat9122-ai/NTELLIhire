
const Question = require('../models/questionmodel');
const Interview = require('../models/interviewmodel');

const {
    generateQuestions
} = require('../services/aiService');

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

const generateInterviewQuestions = async (req, res) => {
    try {

        const { interviewId } = req.params;
        const { numberOfQuestions } = req.body;

        // 1. Check interview exists
        const interview = await Interview.findById(interviewId);

        if (!interview) {
            return res.status(404).json({
                message: 'Interview not found'
            });
        }

        // 2. Validate number
        if (
            !Number.isInteger(numberOfQuestions) ||
            numberOfQuestions < 1 ||
            numberOfQuestions > 20
        ) {
            return res.status(400).json({
                message: 'Number of questions must be an integer between 1 and 20'
            });
        }

        // 3. Ask AI to generate questions
        const generatedQuestions = await generateQuestions(
            interview.title,
            interview.description,
            numberOfQuestions
        );

        // 4. Make sure AI returned an array
        if (!Array.isArray(generatedQuestions)) {
            return res.status(500).json({
                message: 'AI returned invalid question format'
            });
        }

        // 5. Make sure AI generated correct number
        if (generatedQuestions.length !== numberOfQuestions) {
            return res.status(500).json({
                message: 'AI did not generate the requested number of questions'
            });
        }

        // 6. Validate every question
        const allowedTypes = ['Technical', 'Behavioral', 'HR'];
        const allowedDifficulties = ['Easy', 'Medium', 'Hard'];

        for (const question of generatedQuestions) {

            if (!question.questionText || !question.questionText.trim()) {
                return res.status(500).json({
                    message: 'AI generated a question without questionText'
                });
            }

            if (!allowedTypes.includes(question.type)) {
                return res.status(500).json({
                    message: 'AI generated invalid question type'
                });
            }

            if (!allowedDifficulties.includes(question.difficulty)) {
                return res.status(500).json({
                    message: 'AI generated invalid difficulty'
                });
            }
        }

        // 7. Convert AI questions into MongoDB documents
        const questionsToSave = generatedQuestions.map((question) => ({
            interview: interviewId,
            questionText: question.questionText.trim(),
            type: question.type,
            difficulty: question.difficulty
        }));

        // 8. Save all questions
        const savedQuestions = await Question.insertMany(
            questionsToSave
        );

        // 9. Response
        res.status(201).json({
            message: 'Questions generated successfully',
            count: savedQuestions.length,
            questions: savedQuestions
        });

    } catch (error) {

        console.error('Question Generation Error:', error);

        res.status(500).json({
            message: 'Failed to generate questions',
            error: error.message
        });
    }
};
module.exports = {
    createQuestion,getQuestionsByInterview,generateInterviewQuestions
};