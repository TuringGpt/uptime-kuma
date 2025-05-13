"use client";

import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState, useEffect } from "react";
import { routes } from "@/lib/routes";

export function ResponseTimeChart({ route }: { route: string }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const query = `sum (rate(http_request_duration_seconds_sum{route='${route}'}[5m])) / sum (rate(http_request_duration_seconds_count{route='${route}'}[5m]))`;
        const res = await fetch(
          `${
            process.env.NEXT_PUBLIC_API_URL
          }/query-with-range?query=${encodeURIComponent(query)}`
        );
        const metrics = await res.json();
        if (metrics[0].values) {
          setData(
            metrics[0].values.map((metric) => {
              const value = parseFloat(metric[1] as string);
              return {
                time: new Date(metric[0] * 1000).toLocaleTimeString(),
                value: isNaN(value) ? null : value.toFixed(2),
              };
            })
          );
        }
      } catch (error) {
        console.error("Metrics fetch failed:", error);
      }
    };

    fetchMetrics();
    const interval = setInterval(fetchMetrics, 30000);
    return () => clearInterval(interval);
  }, [route]);

  return (
    <div className="h-[400px]">
      {data.length >= 0 && (
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <XAxis dataKey="time" />
            <YAxis unit="s" />
            <Tooltip />
            <Area
              connectNulls
              type="monotone"
              dataKey="value"
              stroke="#2563eb"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
