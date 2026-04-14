"use client";

import { useState } from "react";

export default function CodeForm({
  onSubmit,
  loading,
}: {
  onSubmit: (input: string, language: string) => void;
  loading: boolean;
}) {
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState("javascript");

  return (
    <div
      style={{ marginBottom: "20px", display: "flex", justifyContent: "left" }}
    >
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter task..."
        style={{ margin: "30px", width: "70%" }}
      />

      <select value={language} onChange={(e) => setLanguage(e.target.value)}>
        <option value="javascript">JavaScript</option>
        <option value="python">Python</option>
      </select>

      <button
        onClick={() => onSubmit(input, language)}
        disabled={loading}
        style={{
          margin: "30px",
          alignItems: "center",
          justifyContent: "center",
          border: "0.5px solid #0070f3",
          height: "40px",
          width: "10%",
          background: "#0070f3",
          color: "#fff",
          cursor: "pointer",
          borderRadius: "5px",
        }}
      >
        {loading ? "Generating..." : "Generate"}
      </button>
    </div>
  );
}
