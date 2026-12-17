const Groq = require("groq-sdk");

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

async function evaluateAnswer(question, answer) {

    const prompt = `
You are a technical interviewer.

Evaluate the candidate's answer.

Question:
${question}

Candidate Answer:
${answer}

Return ONLY valid JSON in this format:

{
    "score": 0,
    "strengths": [],
    "weaknesses": [],
    "feedback": ""
}

Score should be between 0 and 100.
`;

    const completion = await groq.chat.completions.create({
        model: "openai/gpt-oss-20b",
        messages: [
            {
                role: "user",
                content: prompt
            }
        ],
        temperature: 0.2
    });

    const response = completion.choices[0].message.content;

    const evaluation = JSON.parse(response);

    return evaluation;
}

async function generateQuestions(title, description, numberOfQuestions) {

    const prompt = `
You are an expert technical interviewer.

Generate interview questions based on the following interview:

Interview Title:
${title}

Interview Description:
${description}

Generate exactly ${numberOfQuestions} questions.

For every question, return:

- questionText
- type
- difficulty

Allowed type values:
Technical
Behavioral
HR

Allowed difficulty values:
Easy
Medium
Hard

Return ONLY valid JSON.

Use exactly this format:

{
    "questions": [
        {
            "questionText": "string",
            "type": "Technical",
            "difficulty": "Easy"
        }
    ]
}
`;

    const completion = await groq.chat.completions.create({
        model: "openai/gpt-oss-20b",

        messages: [
            {
                role: "user",
                content: prompt
            }
        ],

        temperature: 0.4
    });

    const response = completion.choices[0].message.content;

    const result = JSON.parse(response);

    return result.questions;
}



module.exports = { evaluateAnswer, generateQuestions };