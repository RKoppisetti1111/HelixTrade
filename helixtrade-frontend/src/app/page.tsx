"use client";

import { useEffect, useState } from "react";

type Health = { status: string; service: string; version: string } | null;

export default function HomePage() {
  const [health, setHealth] = useState<Health>(null);
  const [error, setError] = useState<string | null>(null);

  // Read the base URL from the env var (Next.js exposes NEXT_PUBLIC_* to the browser)
  const baseUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

  useEffect(() => {
    fetch(`${baseUrl}/health`)
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setHealth(data);
      })
      .catch((err) => {
        setError(err.message || "Unknown error");
      });
  }, [baseUrl]); // include baseUrl so if it changes, we re-fetch

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold">HelixTrade Dashboard</h1>

      <div className="mt-6 rounded-xl border p-4">
        <h2 className="text-xl font-semibold">Backend Health</h2>
        {!health && !error && <p>Checking backend…</p>}
        {error && <p className="text-red-600">Error: {error}</p>}
        {health && (
          <pre className="mt-2 text-sm bg-gray-50 p-2 rounded">
            {JSON.stringify(health, null, 2)}
          </pre>
        )}
      </div>
    </main>
  );
}
