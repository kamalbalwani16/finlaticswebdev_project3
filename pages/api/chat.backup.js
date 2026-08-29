import { embed } from "../../lib/embedder";
import { search } from "../../lib/vectorSearch";
import { getAnswer } from "../../lib/claudeRAG";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  try {
    const { query, documentId } = req.body;

    if (!query || typeof query !== "string") {
      return res.status(400).json({
        error: "query is required",
      });
    }

    if (!documentId || Number.isNaN(Number(documentId))) {
      return res.status(400).json({
        error: "documentId is required",
      });
    }

    // 1. Embed the user's question
    const queryEmbedding = await embed(query);

    // 2. Search only within the selected document
    const results = await search(queryEmbedding, 5, documentId);

    if (results.length === 0) {
      return res.status(200).json({
        answer:
          "I don't have enough information in the uploaded document.",
        sources: [],
      });
    }

    // 3. Build context from the top results
    const context = results
      .map(
        (result, index) =>
          `Source ${index + 1}:\n${result.content}`
      )
      .join("\n\n");

    // 4. Generate answer using the configured LLM
    const answer = await getAnswer(query, context);

    return res.status(200).json({
      answer,
      sources: results.map((result) => ({
        chunkId: result.id,
        documentId: result.documentId,
        title: result.title,
        similarity: Number(result.similarity),
      })),
    });
  } catch (error) {
    console.error("Chat error:", error);

    return res.status(500).json({
      error: "Failed to process chat query",
      details: error.message,
    });
  }
}
