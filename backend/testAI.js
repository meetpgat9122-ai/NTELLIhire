require('dotenv').config({ path: './backend/.env' });

const { evaluateAnswer } = require('./src/services/aiService.js');

const testAI = async () => {
    try {

        const result = await evaluateAnswer(
            "What is middleware in Express.js?",
            "Middleware is a function that has access to the request object, response object and next function."
        );

        console.log("AI RESPONSE:");
        console.log(result);

    } catch (error) {
        console.error("AI ERROR:", error.message);
    }
};

testAI();