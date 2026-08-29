import { embed } from "../../lib/embedder";
import { search } from "../../lib/vectorSearch";
import { getAnswer } from "../../lib/claudeRAG";
import { streamGeminiAnswer } from "../../lib/gemini";

export const config = {
  api: {
    bodyParser: true,
  },
};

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

    const sources = results.map((result) => ({
      chunkId: result.id,
      documentId: result.documentId,
      title: result.title,
      similarity: Number(result.similarity),
    }));

    if (results.length === 0) {
      return res.status(200).json({
        answer:
          "I don't have enough information in the uploaded document.",
        sources: [],
      });
    }

    // 3. Limit context to the top 5 retrieved chunks
    const context = results
      .slice(0, 5)
      .map(
        (result, index) =>
          `Source ${index + 1}:\n${result.content}`
      )
      .join("\n\n");

    const provider = process.env.LLM_PROVIDER || "gemini";

    // Gemini streaming response
    if (provider === "gemini") {
      res.writeHead(200, {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
        "X-Accel-Buffering": "no",
      });

      await streamGeminiAnswer(query, context, async (text) => {
        res.write(
          `data: ${JSON.stringify({
            type: "text",
            text,
          })}\n\n`
        );
      });

      res.write(
        `data: ${JSON.stringify({
          type: "sources",
          sources,
        })}\n\n`
      );

      res.write(
        `data: ${JSON.stringify({
          type: "done",
        })}\n\n`
      );

      res.end();
      return;
    }

    // Claude / Ollama continue using the existing non-streaming path
    const answer = await getAnswer(query, context);

    return res.status(200).json({
      answer,
      sources,
    });
  } catch (error) {
    console.error("Chat error:", error);

    if (!res.headersSent) {
      return res.status(500).json({
        error: "Failed to process chat query",
        details: error.message,
      });
    }

    res.write(
      `data: ${JSON.stringify({
        type: "error",
        error: error.message,
      })}\n\n`
    );

    res.end();
  }
}