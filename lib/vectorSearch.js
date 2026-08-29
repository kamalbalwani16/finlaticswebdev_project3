const prisma = require("./db");

async function search(
  queryEmbedding,
  limit = 5,
  documentId = null,
  similarityThreshold = 0.05
) {
  const vector = `[${queryEmbedding.join(",")}]`;

  let results;

  if (documentId) {
    results = await prisma.$queryRawUnsafe(
      `
      SELECT
        c.id,
        c.content,
        c."documentId",
        d.title,
        1 - (c.embedding <=> $1::vector) AS similarity
      FROM "Chunk" c
      JOIN "Document" d ON d.id = c."documentId"
      WHERE c."documentId" = $2
        AND 1 - (c.embedding <=> $1::vector) >= $4
      ORDER BY c.embedding <=> $1::vector
      LIMIT $3
      `,
      vector,
      Number(documentId),
      limit,
      similarityThreshold
    );
  } else {
    results = await prisma.$queryRawUnsafe(
      `
      SELECT
        c.id,
        c.content,
        c."documentId",
        d.title,
        1 - (c.embedding <=> $1::vector) AS similarity
      FROM "Chunk" c
      JOIN "Document" d ON d.id = c."documentId"
      WHERE 1 - (c.embedding <=> $1::vector) >= $3
      ORDER BY c.embedding <=> $1::vector
      LIMIT $2
      `,
      vector,
      limit,
      similarityThreshold
    );
  }

  return results;
}

module.exports = { search };