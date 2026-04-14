"use client";

import Loader from "./loader";

export default function CodeOutput({
  result,
  loading,
}: {
  result: any;
  loading: boolean;
}) {
  //   if (loading) return <Loader />;

  //   if (!result) return null;

  return (
    <div style={{ display: "flex" }}>
      <pre
        style={{
          background: "#111",
          color: "#0f0",
          margin: "10px",
          height: "100%",
          overflow: "auto",
          width: "50%",
          padding: "10px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h3>Code</h3>
          <button
            disabled={!result?.code}
            onClick={() => navigator.clipboard.writeText(result.code)}
            style={{
              alignItems: "center",
              justifyContent: "center",
              border: "0.5px solid #0070f3",
              height: "45px",
              width: "100px",
              background: "#0070f3",
              color: "#fff",
              cursor: "pointer",
              borderRadius: "5px",
            }}
          >
            ✅ Copy
          </button>
        </div>

        {result?.code}
      </pre>

      <pre
        style={{
          background: "#111",
          color: "#0ff",
          margin: "10px",
          width: "50%",
          padding: "10px",
        }}
      >
        <h3>Test</h3>
        {result?.test}
      </pre>
    </div>
  );
}
