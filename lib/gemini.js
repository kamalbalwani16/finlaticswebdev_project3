const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

function buildPrompt(query, context) {
  return `You are a helpful RAG assistant.

Answer the user's question using ONLY the provided context.

If the answer is not available in the context, say:
"I don't have enough information in the uploaded document."

Context:
${context}

Question:
${query}`;
}

async function getGeminiAnswer(query, context) {
  const model = genAI.getGenerativeModel({
    model: "gemini-3.6-flash",
  });

  const result = await model.generateContent(buildPrompt(query, context));

  return result.response.text();
}

async function streamGeminiAnswer(query, context, onChunk) {
  const model = genAI.getGenerativeModel({
    model: "gemini-3.6-flash",
  });

  const result = await model.generateContentStream(
    buildPrompt(query, context)
  );

  let fullAnswer = "";

  for await (const chunk of result.stream) {
    const text = chunk.text();

    if (text) {
      fullAnswer += text;
      await onChunk(text);
    }
  }

  return fullAnswer;
}

module.exports = {
  getGeminiAnswer,
  streamGeminiAnswer,
};