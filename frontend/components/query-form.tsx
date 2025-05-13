"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export function QueryForm() {
  const [query, setQuery] = useState("up");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const executeQuery = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/query?query=${query}`,
        {
          mode: "cors",
        }
      );

      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setResult(data);
    } catch (error) {
      setResult({
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
    setLoading(false);
  };

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      <div className="flex gap-2">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter PromQL query"
        />
        <Button onClick={executeQuery} disabled={loading}>
          {loading ? "Executing..." : "Run Query"}
        </Button>
      </div>

      {result && (
        <div className="rounded-md border p-4">
          <pre className="overflow-x-auto">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
