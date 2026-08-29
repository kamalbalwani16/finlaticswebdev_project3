import fs from "fs";
import formidable from "formidable";
import pdfParse from "pdf-parse";
import prisma from "../../lib/db";

export const config = {
  api: {
    bodyParser: false,
    responseLimit: "10mb",
  },
};

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  let uploadedFile = null;

  try {
    const form = formidable({
      keepExtensions: true,
      maxFileSize: MAX_FILE_SIZE,
      maxFiles: 1,
      filter: ({ mimetype }) => mimetype === "application/pdf",
    });

    const [, files] = await form.parse(req);

    uploadedFile = Array.isArray(files.file)
      ? files.file[0]
      : files.file;

    if (!uploadedFile) {
      return res.status(400).json({
        error: "No PDF file uploaded. Please select a PDF file.",
      });
    }

    if (uploadedFile.size > MAX_FILE_SIZE) {
      return res.status(413).json({
        error: "PDF is too large. Maximum allowed size is 10 MB.",
      });
    }

    const pdfBuffer = fs.readFileSync(uploadedFile.filepath);

    if (!pdfBuffer.length) {
      return res.status(400).json({
        error: "Uploaded PDF is empty.",
      });
    }

    const data = await pdfParse(pdfBuffer);

    const text = data.text?.trim();

    if (!text) {
      return res.status(400).json({
        error:
          "Could not extract text from this PDF. It may be scanned, image-only, encrypted, or corrupted.",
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
      fileSize: uploadedFile.size,
    });
  } catch (error) {
    console.error("Upload/process error:", error);

    if (error?.code === "ETOOBIG") {
      return res.status(413).json({
        error: "PDF is too large. Maximum allowed size is 10 MB.",
      });
    }

    return res.status(500).json({
      error:
        "Failed to process PDF. Please make sure the file is a valid, text-based PDF.",
    });
  } finally {
    if (uploadedFile?.filepath) {
      try {
        fs.unlinkSync(uploadedFile.filepath);
      } catch {
        // Temporary file cleanup failed; nothing else to do.
      }
    }
  }
}