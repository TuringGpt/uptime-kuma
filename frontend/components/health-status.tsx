// components/health-status.tsx
"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";

export function HealthStatus() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/query?query=up`
        );
        const metrics = await res.json();
        console.log(metrics, "<<<<<status");
        setServices(
          metrics.map((metric) => ({
            instance: metric.metric.instance,
            status: metric.value[1] === "1",
            job: metric.metric.job,
          }))
        );
      } catch (error) {
        console.error("Health check failed:", error);
      }
      setLoading(false);
    };

    fetchHealth();
    const interval = setInterval(fetchHealth, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => (
        <Card key={index} className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">{service.job}</h3>
              <p className="text-sm text-muted-foreground">
                {service.instance}
              </p>
            </div>
            <Badge variant={service.status ? "default" : "destructive"}>
              {service.status ? "Healthy" : "Down"}
            </Badge>
          </div>
        </Card>
      ))}
    </div>
  );
}
