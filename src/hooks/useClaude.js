import { useState } from "react";

export function useClaude() {
  const [loading, setLoading] = useState(false);
  const [result, setResult]   = useState("");

  async function ask(prompt) {
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      setResult(data.text || "Sin respuesta.");
      return data.text;
    } catch {
      setResult("Error de conexión. Intenta de nuevo.");
      return null;
    } finally {
      setLoading(false);
    }
  }

  return { ask, loading, result, setResult };
}
