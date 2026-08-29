const { getGeminiAnswer } = require("./gemini");
const { getOllamaAnswer } = require("./ollama");

async function getAnswer(query, context) {
  const provider = process.env.LLM_PROVIDER || "gemini";

  if (provider === "ollama") {
    return getOllamaAnswer(query, context);
  }

  if (provider === "claude") {
    const { getClaudeAnswer } = require("./claude");
    return getClaudeAnswer(query, context);
  }

  return getGeminiAnswer(query, context);
}

module.exports = { getAnswer };