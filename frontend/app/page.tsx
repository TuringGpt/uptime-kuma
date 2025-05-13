import { QueryForm } from "@/components/query-form";

export default function Home() {
  return (
    <main className="container py-8">
      <h1 className="text-2xl font-bold mb-6">Prometheus Query Explorer</h1>
      <QueryForm />
    </main>
  );
}
