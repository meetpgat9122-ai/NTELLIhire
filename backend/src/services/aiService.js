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

Score should be between 0 and 10.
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

module.exports = { evaluateAnswer };