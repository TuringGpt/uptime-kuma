// app/status/page.tsx
import ApiGeneralStatus from "@/components/api-general-status";
import { HealthStatus } from "@/components/health-status";

export default function StatusPage() {
  return (
    <main className="container py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-4">Service Health</h1>
        <HealthStatus />
      </div>

      <div>
        <ApiGeneralStatus />
      </div>
    </main>
  );
}
