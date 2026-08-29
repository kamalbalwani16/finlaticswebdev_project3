const prisma = require("./db");

async function search(queryEmbedding, limit = 5) {
  const vector = `[${queryEmbedding.join(",")}]`;

  const results = await prisma.$queryRawUnsafe(
    `
    SELECT
      c.id,
      c.content,
      c."documentId",
      d.title,
      1 - (c.embedding <=> $1::vector) AS similarity
    FROM "Chunk" c
    JOIN "Document" d ON d.id = c."documentId"
    ORDER BY c.embedding <=> $1::vector
    LIMIT $2
    `,
    vector,
    limit
  );

  return results;
}

module.exports = { search };