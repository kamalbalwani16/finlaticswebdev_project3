import React from "react";

const ChunkSourceList = ({ sources = [] }) => {
  if (sources.length === 0) {
    return null;
  }

  return (
    <div style={{ marginTop: "12px" }}>
      <strong>Sources:</strong>

      <ul style={{ marginTop: "8px" }}>
        {sources.map((src, idx) => (
          <li key={src.chunkId || idx} style={{ marginBottom: "6px" }}>
            {src.title || "Uploaded document"}
            {src.similarity !== undefined && (
              <span>
                {" "}
                — relevance: {(Number(src.similarity) * 100).toFixed(1)}%
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ChunkSourceList;
