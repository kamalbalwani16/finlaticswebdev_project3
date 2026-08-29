const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function getGeminiAnswer(query, context) {
  const model = genAI.getGenerativeModel({
    model: "gemini-3.6-flash",
  });

  const prompt = `You are a helpful RAG assistant.

Answer the user's question using ONLY the provided context.

If the answer is not available in the context, say:
"I don't have enough information in the uploaded document."

Context:
${context}

Question:
${query}`;

  const result = await model.generateContent(prompt);

  return result.response.text();
}

module.exports = { getGeminiAnswer };
