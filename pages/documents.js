import React, { useState } from "react";
import { useRouter } from "next/router";

const DocumentsPage = () => {
  const router = useRouter();
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      setMessage("Please select a PDF file.");
      return;
    }

    if (file.type !== "application/pdf") {
      setMessage("Only PDF files are allowed.");
      return;
    }

    setUploading(true);
    setMessage("Uploading PDF...");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const uploadResponse = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const uploadData = await uploadResponse.json();

      if (!uploadResponse.ok) {
        throw new Error(uploadData.error || "Upload failed");
      }

      setMessage("PDF uploaded. Creating embeddings...");

      const processResponse = await fetch("/api/process", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          documentId: uploadData.documentId,
        }),
      });

      const processData = await processResponse.json();

      if (!processResponse.ok) {
        throw new Error(
          processData.error || "Failed to process document"
        );
      }

      setMessage(
        `Success! ${uploadData.title} processed into ${processData.chunksCreated} chunks.`
      );

      setTimeout(() => {
        router.push(`/chat/${uploadData.documentId}`);
      }, 1000);
    } catch (error) {
      console.error("Upload error:", error);
      setMessage(error.message || "Something went wrong.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        padding: "60px 20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
        }}
      >
        <button
          onClick={() => router.push("/")}
          style={{
            border: "none",
            background: "transparent",
            cursor: "pointer",
            marginBottom: "25px",
            fontSize: "15px",
          }}
        >
          ← Back to Home
        </button>

        <div
          style={{
            background: "#ffffff",
            padding: "40px",
            borderRadius: "16px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.07)",
          }}
        >
          <h1 style={{ marginBottom: "10px" }}>Upload a Document</h1>

          <p style={{ color: "#666", lineHeight: "1.6" }}>
            Upload a PDF document and our AI will process it for
            semantic search and question answering.
          </p>

          <form onSubmit={handleUpload}>
            <div
              style={{
                border: "2px dashed #ccc",
                borderRadius: "12px",
                padding: "35px 20px",
                textAlign: "center",
                marginTop: "25px",
              }}
            >
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) =>
                  setFile(e.target.files?.[0] || null)
                }
                disabled={uploading}
              />

              {file && (
                <p style={{ marginTop: "15px", color: "#444" }}>
                  Selected: <strong>{file.name}</strong>
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={uploading || !file}
              style={{
                width: "100%",
                marginTop: "20px",
                padding: "14px",
                border: "none",
                borderRadius: "8px",
                background: uploading ? "#9ca3af" : "#111827",
                color: "#ffffff",
                fontSize: "16px",
                cursor: uploading ? "not-allowed" : "pointer",
              }}
            >
              {uploading
                ? "Processing Document..."
                : "Upload & Process PDF"}
            </button>
          </form>

          {message && (
            <div
              style={{
                marginTop: "20px",
                padding: "14px",
                borderRadius: "8px",
                background: "#f1f5f9",
                color: "#333",
              }}
            >
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DocumentsPage;