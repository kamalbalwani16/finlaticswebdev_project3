import React from "react";
import { useRouter } from "next/router";

export default function Home() {
  const router = useRouter();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f8fafc",
        fontFamily: "Arial, sans-serif",
        padding: "24px",
      }}
    >
      <div
        style={{
          maxWidth: "760px",
          width: "100%",
          textAlign: "center",
          background: "#ffffff",
          padding: "50px 30px",
          borderRadius: "16px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        }}
      >
        <h1
          style={{
            fontSize: "42px",
            marginBottom: "16px",
          }}
        >
          AI RAG Document Chatbot
        </h1>

        <p
          style={{
            fontSize: "18px",
            lineHeight: "1.6",
            color: "#555",
            marginBottom: "30px",
          }}
        >
          Upload a PDF and ask questions about its content using
          AI-powered semantic search and retrieval-augmented generation.
        </p>

        <button
          onClick={() => router.push("/documents")}
          style={{
            padding: "14px 28px",
            fontSize: "16px",
            border: "none",
            borderRadius: "8px",
            background: "#111827",
            color: "#ffffff",
            cursor: "pointer",
          }}
        >
          Upload a PDF
        </button>

        <div
          style={{
            marginTop: "35px",
            display: "flex",
            justifyContent: "center",
            gap: "25px",
            flexWrap: "wrap",
            color: "#666",
            fontSize: "14px",
          }}
        >
          <span>📄 PDF Upload</span>
          <span>🔎 Vector Search</span>
          <span>🤖 Gemini AI</span>
          <span>📚 Source Citations</span>
        </div>
      </div>
    </div>
  );
}
