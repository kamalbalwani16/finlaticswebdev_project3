import fs from "fs";
import formidable from "formidable";
import pdfParse from "pdf-parse";
import prisma from "../../lib/db";

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const form = formidable({
      keepExtensions: true,
    });

    const [fields, files] = await form.parse(req);

    const uploadedFile = Array.isArray(files.file)
      ? files.file[0]
      : files.file;

    if (!uploadedFile) {
      return res.status(400).json({
        error: "No PDF file uploaded",
      });
    }

    const pdfBuffer = fs.readFileSync(uploadedFile.filepath);

    const data = await pdfParse(pdfBuffer);

    const text = data.text?.trim();

    if (!text) {
      return res.status(400).json({
        error: "Could not extract text from PDF",
      });
    }

    const document = await prisma.document.create({
      data: {
        title: uploadedFile.originalFilename || "Untitled PDF",
        content: text,
      },
    });

    return res.status(200).json({
      message: "PDF processed successfully",
      documentId: document.id,
      title: document.title,
      pages: data.numpages,
      characters: text.length,
    });
  } catch (error) {
    console.error("Upload/process error:", error);

    return res.status(500).json({
      error: "Failed to process PDF",
    });
  }
}