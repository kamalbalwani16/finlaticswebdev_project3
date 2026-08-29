import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

let extractor;

async function getLocalExtractor() {
  if (!extractor) {
    const { pipeline } = await import("@xenova/transformers");

    extractor = await pipeline(
      "feature-extraction",
      "Xenova/all-MiniLM-L6-v2"
    );
  }

  return extractor;
}

async function localEmbed(text) {
  const model = await getLocalExtractor();

  const output = await model(text, {
    pooling: "mean",
    normalize: true,
  });

  return Array.from(output.data);
}

// OpenAI embedding when available, otherwise free local embedding.
export async function embed(text) {
  try {
    const response = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: text,
    });

    return response.data[0].embedding;
  } catch (error) {
    if (
      error?.status === 429 ||
      error?.code === "insufficient_quota" ||
      error?.code === "rate_limit_exceeded"
    ) {
      console.warn(
        "OpenAI embedding unavailable. Using local MiniLM fallback."
      );

      return localEmbed(text);
    }

    throw error;
  }
}

export async function embedBatch(texts) {
  if (!texts.length) return [];

  try {
    const response = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: texts,
    });

    return response.data
      .sort((a, b) => a.index - b.index)
      .map((item) => item.embedding);
  } catch (error) {
    if (
      error?.status === 429 ||
      error?.code === "insufficient_quota" ||
      error?.code === "rate_limit_exceeded"
    ) {
      console.warn(
        "OpenAI embeddings unavailable. Using local MiniLM fallback."
      );

      const embeddings = [];

      for (const text of texts) {
        embeddings.push(await localEmbed(text));
      }

      return embeddings;
    }

    throw error;
  }
}