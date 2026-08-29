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

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error || "Failed to get answer"
        );
      }

      const contentType = response.headers.get("content-type") || "";

      // Streaming response
      if (
        contentType.includes("text/event-stream") &&
        response.body
      ) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();

        let assistantMessage = "";
        let sources = [];
        let buffer = "";

        // Add empty assistant message first
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "",
            sources: [],
          },
        ]);

        while (true) {
          const { value, done } = await reader.read();

          if (done) {
            break;
          }

          buffer += decoder.decode(value, {
            stream: true,
          });

          const events = buffer.split("\n\n");

          buffer = events.pop() || "";

          for (const event of events) {
            const line = event
              .split("\n")
              .find((line) => line.startsWith("data: "));

            if (!line) {
              continue;
            }

            try {
              const payload = JSON.parse(
                line.replace("data: ", "")
              );

              if (payload.type === "text") {
                assistantMessage += payload.text;

                setMessages((prev) => {
                  const updated = [...prev];
                  const lastIndex = updated.length - 1;

                  if (
                    updated[lastIndex] &&
                    updated[lastIndex].role === "assistant"
                  ) {
                    updated[lastIndex] = {
                      ...updated[lastIndex],
                      content: assistantMessage,
                    };
                  }

                  return updated;
                });
              }

              if (payload.type === "sources") {
                sources = payload.sources || [];

                setMessages((prev) => {
                  const updated = [...prev];
                  const lastIndex = updated.length - 1;

                  if (
                    updated[lastIndex] &&
                    updated[lastIndex].role === "assistant"
                  ) {
                    updated[lastIndex] = {
                      ...updated[lastIndex],
                      sources,
                    };
                  }

                  return updated;
                });
              }

              if (payload.type === "error") {
                throw new Error(
                  payload.error || "Streaming error"
                );
              }
            } catch (parseError) {
              console.error(
                "SSE parsing error:",
                parseError
              );
            }
          }
        }

        setLoading(false);
        return;
      }

      // Fallback for non-streaming providers
      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.answer,
          sources: data.sources || [],
        },
      ]);
    } catch (error) {
      console.error("Chat error:", error);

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
          <p>
            Ask a question about your uploaded document.
          </p>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            style={{
              marginBottom: "20px",
              padding: "12px",
              background:
                message.role === "user"
                  ? "#f0f0f0"
                  : "#fafafa",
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
              <ChunkSourceList
                sources={message.sources || []}
              />
            )}
          </div>
        ))}

        {loading && (
          <p>
            AI is thinking...
          </p>
        )}
      </div>

      <form
        onSubmit={sendMessage}
        style={{
          display: "flex",
          gap: "10px",
        }}
      >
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
            cursor: loading
              ? "not-allowed"
              : "pointer",
          }}
        >
          {loading ? "Thinking..." : "Send"}
        </button>
      </form>
    </div>
  );
};

export default ChatDocPage;