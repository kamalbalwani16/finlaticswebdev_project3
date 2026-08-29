const Anthropic = require("@anthropic-ai/sdk");

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

async function getClaudeAnswer(query, context) {
  const message = await anthropic.messages.create({
    model: "claude-3-5-haiku-latest",
    max_tokens: 500,
    temperature: 0.2,
    system:
      "You are a helpful RAG assistant. Answer the user's question using only the provided context. If the answer is not available in the context, say you don't have enough information.",
    messages: [
      {
        role: "user",
        content: `Context:
${context}

Question:
${query}`,
      },
    ],
  });

  return message.content
    .filter((item) => item.type === "text")
    .map((item) => item.text)
    .join("");
}

module.exports = { getClaudeAnswer };