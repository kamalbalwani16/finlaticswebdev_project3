import prisma from "../../lib/db";
import { chunkText } from "../../lib/chunker";
import { embed } from "../../lib/embedder";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  try {
    const { documentId } = req.body;

    if (!documentId) {
      return res.status(400).json({
        error: "documentId is required",
      });
    }

    const document = await prisma.document.findUnique({
      where: {
        id: Number(documentId),
      },
    });

    if (!document) {
      return res.status(404).json({
        error: "Document not found",
      });
    }

    const chunks = chunkText(document.content, 500, 50);

    if (chunks.length === 0) {
      return res.status(400).json({
        error: "No chunks could be created",
      });
    }

    await prisma.chunk.deleteMany({
      where: {
        documentId: document.id,
      },
    });

    for (const content of chunks) {
      const embedding = await embed(content);

      const vector = `[${embedding.join(",")}]`;

      await prisma.$executeRawUnsafe(
        `
        INSERT INTO "Chunk" ("content", "embedding", "documentId")
        VALUES ($1, $2::vector, $3)
        `,
        content,
        vector,
        document.id
      );
    }

    return res.status(200).json({
      message: "Document embedded and stored successfully",
      documentId: document.id,
      chunksCreated: chunks.length,
      dimensions: 384,
    });
  } catch (error) {
    console.error("Processing error:", error);

    return res.status(500).json({
      error: "Failed to process document",
      details: error.message,
    });
  }
}
