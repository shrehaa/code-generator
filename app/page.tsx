"use client";

import { useState } from "react";
import CodeForm from "./components/code-form";
import CodeOutput from "./components/code-output";

export default function Home() {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const generateCode = async (input: string, language: string) => {
    setLoading(true);

    const res = await fetch("/api/generate", {
      method: "POST",
      body: JSON.stringify({ input, language }),
    });

    const data = await res.json();
    setResult(data);
    setLoading(false);
  };

  return (
    <div style={{ padding: "24px" }}>
      <h1 style={{ textAlign: "center" }}>AI Code Generator</h1>

      <CodeForm onSubmit={generateCode} loading={loading} />

      <CodeOutput result={result} loading={loading} />
    </div>
  );
}
