import React, { useState } from "react";
import { useRouter } from "next/router";
import ChunkSourceList from "../../components/ChunkSourceList";

const ChatDocPage = () => {
  const router = useRouter();
  const { docId } = router.query;

  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();

    const question = query.trim();

    if (!question || loading || !docId) {
      return;
    }

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: question,
      },
    ]);

    setQuery("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: question,
          documentId: docId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to get answer");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.answer,
          sources: data.sources || [],
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Error: ${error.message}`,
          sources: [],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "40px auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>Chat with Document</h1>

      <p>Document ID: {docId}</p>

      <div
        style={{
          minHeight: "400px",
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "20px",
          marginBottom: "20px",
        }}
      >
        {messages.length === 0 && (
          <p>Ask a question about your uploaded document.</p>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            style={{
              marginBottom: "20px",
              padding: "12px",
              background:
                message.role === "user" ? "#f0f0f0" : "#fafafa",
              borderRadius: "8px",
            }}
          >
            <strong>
              {message.role === "user" ? "You" : "AI"}:
            </strong>

            <p style={{ whiteSpace: "pre-wrap" }}>
              {message.content}
            </p>

            {message.role === "assistant" && (
              <ChunkSourceList sources={message.sources || []} />
            )}
          </div>
        ))}

        {loading && <p>AI is thinking...</p>}
      </div>

      <form onSubmit={sendMessage} style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask something about your document..."
          disabled={loading}
          style={{
            flex: 1,
            padding: "12px",
            border: "1px solid #ccc",
            borderRadius: "6px",
          }}
        />

        <button
          type="submit"
          disabled={loading || !query.trim()}
          style={{
            padding: "12px 20px",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Thinking..." : "Send"}
        </button>
      </form>
    </div>
  );
};

export default ChatDocPage;