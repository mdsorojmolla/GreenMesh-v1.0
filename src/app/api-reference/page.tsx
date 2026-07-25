import { Metadata } from "next";

export const metadata: Metadata = {
  title: "API Reference | GreenMesh",
  description: "API Reference for GreenMesh endpoints.",
};

const endpoints = [
  { path: "/v1/chat/completions", method: "POST", desc: "OpenAI-compatible chat completions" },
  { path: "/v1/completions", method: "POST", desc: "OpenAI-compatible text completions" },
  { path: "/v1/embeddings", method: "POST", desc: "Text embedding generation" },
  { path: "/v1/rerank", method: "POST", desc: "Document reranking endpoint" },
  { path: "/v1/audio/transcriptions", method: "POST", desc: "Speech-to-text audio transcription" },
  { path: "/v1/audio/speech", method: "POST", desc: "Text-to-speech generation" },
  { path: "/v1/models", method: "GET", desc: "List available model aliases" },
  { path: "/v1/mcp", method: "POST", desc: "Model Context Protocol JSON-RPC proxy" },
  { path: "/v1/runners/status", method: "GET", desc: "Runner lifecycle & model load state" },
  { path: "/v1/metrics/gpus", method: "GET", desc: "Real-time GPU telemetry" },
  { path: "/v1/metrics/throughput", method: "GET", desc: "Inference token throughput statistics" },
  { path: "/health", method: "GET", desc: "System and runner health status" },
];

export default function ApiReferencePage() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      <section className="flex flex-col gap-4">
        <h1 className="text-4xl font-bold tracking-tight">API Reference</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          GreenMesh runs on port <code className="text-sm px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">8080</code> by default and exposes standard OpenAI-compatible endpoints along with additional telemetry capabilities.
        </p>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-zinc-200 dark:border-zinc-800 pb-2">Key Endpoints</h2>
        <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
          <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-800 text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-950">
              <tr>
                <th className="whitespace-nowrap px-4 py-3 text-left font-semibold text-zinc-900 dark:text-zinc-100">Endpoint</th>
                <th className="whitespace-nowrap px-4 py-3 text-left font-semibold text-zinc-900 dark:text-zinc-100">Method</th>
                <th className="whitespace-nowrap px-4 py-3 text-left font-semibold text-zinc-900 dark:text-zinc-100">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {endpoints.map((ep, i) => (
                <tr key={i} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-zinc-800 dark:text-zinc-200">{ep.path}</td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                      ep.method === 'GET' ? 'bg-blue-50 text-blue-700 ring-blue-700/10 dark:bg-blue-400/10 dark:text-blue-400 dark:ring-blue-400/30' :
                      ep.method === 'POST' ? 'bg-green-50 text-green-700 ring-green-600/20 dark:bg-green-500/10 dark:text-green-400 dark:ring-green-500/20' :
                      'bg-zinc-50 text-zinc-600 ring-zinc-500/10'
                    }`}>
                      {ep.method}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{ep.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-zinc-200 dark:border-zinc-800 pb-2">Code Examples</h2>
        
        <div className="flex flex-col gap-4">
          <h3 className="font-semibold text-lg">Chat Completions</h3>
          <div className="rounded-lg bg-zinc-950 p-4 border border-zinc-800 overflow-x-auto">
            <pre className="text-sm text-zinc-100 font-mono">
{`curl http://localhost:8080/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gemma-3-1b",
    "messages": [
      {"role": "user", "content": "Explain multi-GPU load balancing briefly."}
    ],
    "temperature": 0.7
  }'`}
            </pre>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-semibold text-lg">Text Embeddings</h3>
          <div className="rounded-lg bg-zinc-950 p-4 border border-zinc-800 overflow-x-auto">
            <pre className="text-sm text-zinc-100 font-mono">
{`curl http://localhost:8080/v1/embeddings \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "embedding-model",
    "input": "GreenMesh LLM Inference Gateway"
  }'`}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
}
