const { evaluateAnswer } = require("../services/aiService");
const Evaluation = require("../models/Evaluation");

const evaluateCandidateAnswer = async (req, res) => {
    try {
        const { question, answer } = req.body;

        if (!question || !answer) {
            return res.status(400).json({
                message: "Question and answer are required"
            });
        }

        // 1. Askingn  AI to evaluate the answer that will be given by the candidate    
        const result = await evaluateAnswer(question, answer);

        // 2. Save evaluation in MongoDB ie: we are creating mongodb model 
        const evaluation = await Evaluation.create({
            question: question,
            answer: answer,
            score: result.score,
            strengths: result.strengths,
            weaknesses: result.weaknesses,
            feedback: result.feedback
        });

        // 3. Send saved evaluation back
        res.status(201).json({
            success: true,
            evaluation: evaluation
        });

    } catch (error) {
        console.error("AI Evaluation Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to evaluate answer"
        });
    }
};

module.exports = { evaluateCandidateAnswer };