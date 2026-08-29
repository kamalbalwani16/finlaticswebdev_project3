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
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Upload failed");
      }

     setMessage(
  `PDF processed successfully: ${data.title}`
);

setTimeout(() => {
  router.push(`/chat/${data.documentId}`);
}, 1000);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{ maxWidth: "700px", margin: "60px auto", padding: "20px" }}>
      <h1>Documents</h1>

      <p>Upload a PDF to start chatting with it.</p>

      <form onSubmit={handleUpload}>
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />

        <br />
        <br />

        <button type="submit" disabled={uploading}>
          {uploading ? "Uploading..." : "Upload PDF"}
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
};

export default DocumentsPage;
