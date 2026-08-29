async function getOllamaAnswer(query, context) {
  const response = await fetch("http://localhost:11434/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "llama3.2:3b",
      stream: false,
      messages: [
        {
          role: "system",
          content:
            "You are a helpful RAG assistant. Answer the user's question using only the provided context. If the answer is not available in the context, say you don't have enough information.",
        },
        {
          role: "user",
          content: `Context:
${context}

Question:
${query}`,
        },
      ],
      options: {
        temperature: 0.2,
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Ollama error: ${errorText}`);
  }

  const data = await response.json();

  return data.message?.content || "No answer generated.";
}

module.exports = { getOllamaAnswer };
