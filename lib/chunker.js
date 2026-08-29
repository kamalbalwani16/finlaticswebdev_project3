const { encodingForModel } = require("js-tiktoken");

const encoding = encodingForModel("text-embedding-3-small");

function chunkText(text, size = 500, overlap = 50) {
  if (!text || typeof text !== "string") {
    return [];
  }

  const tokens = encoding.encode(text);
  const chunks = [];

  let start = 0;

  while (start < tokens.length) {
    const end = Math.min(start + size, tokens.length);

    const chunkTokens = tokens.slice(start, end);
    const chunk = encoding.decode(chunkTokens).trim();

    if (chunk) {
      chunks.push(chunk);
    }

    if (end >= tokens.length) {
      break;
    }

    start = end - overlap;
  }

  return chunks;
}

module.exports = { chunkText };
