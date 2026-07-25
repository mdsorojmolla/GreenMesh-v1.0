import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Configuration | GreenMesh",
  description: "Configuration guide for GreenMesh.",
};

export default function ConfigurationPage() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      <section className="flex flex-col gap-4">
        <h1 className="text-4xl font-bold tracking-tight">Configuration Guide</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          This guide covers all configuration options available in GreenMesh's <code className="text-sm px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">config.json</code> file.
        </p>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-zinc-200 dark:border-zinc-800 pb-2">Basic Structure</h2>
        <p className="text-zinc-600 dark:text-zinc-400">Edit <code className="text-sm px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">config.json</code> to configure your runners and models:</p>
        <div className="rounded-lg bg-zinc-950 p-4 border border-zinc-800 overflow-x-auto">
          <pre className="text-sm text-zinc-100 font-mono">
{`{
    "auto_start_clusters": true,
    "api": {
        "host": "0.0.0.0",
        "port": 8080,
        "health_endpoint": "/health"
    },
    "cluster1": {
        "type": "llama-server",
        "path": "/path/to/llama-server",
        "host": "127.0.0.1",
        "port": 8085,
        "inherit_env": true,
        "env": {}
    },
    "models": [
        {
            "cluster": "cluster1",
            "model": "/path/to/model.gguf",
            "model_alias": "my-model",
            "n_ctx": 4096,
            "n_gpu_layers": 99,
            "main_gpu": 0
        }
    ]
}`}
          </pre>
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-zinc-200 dark:border-zinc-800 pb-2">Auto-unload Configuration</h2>
        <p className="text-zinc-600 dark:text-zinc-400">GreenMesh supports automatic model unloading to free up RAM when models are idle. This is useful for managing memory usage when running multiple models.</p>
        <ul className="list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400">
          <li><code className="text-sm px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100">auto_unload_timeout_seconds: 0</code> - Disables auto-unload (default)</li>
          <li><code className="text-sm px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100">auto_unload_timeout_seconds: 300</code> - Unloads model after 5 minutes of inactivity</li>
          <li>Models are considered active while processing requests.</li>
          <li>Auto-unload frees RAM by stopping the runner process entirely. Models automatically reload when needed.</li>
        </ul>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-zinc-200 dark:border-zinc-800 pb-2">Environment Variables</h2>
        <p className="text-zinc-600 dark:text-zinc-400">GreenMesh supports setting environment variables for runners and individual models. This is useful for configuring GPU devices, library paths, or other runtime settings.</p>
        <div className="rounded-lg bg-zinc-950 p-4 border border-zinc-800 overflow-x-auto">
          <pre className="text-sm text-zinc-100 font-mono">
{`"runner_vulkan": {
    "type": "llama-server",
    "path": "/path/to/llama-server",
    "port": 8085,
    "inherit_env": true,
    "env": {
        "GGML_VULKAN_DEVICE": "1"
    }
}`}
          </pre>
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-zinc-200 dark:border-zinc-800 pb-2">Advanced Options</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-3">Model Types</h3>
            <ul className="list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400">
              <li><code className="text-sm px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">embedding: true</code></li>
              <li><code className="text-sm px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">reranking: true</code></li>
              <li><code className="text-sm px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">type: "audio"</code></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">Performance & Memory</h3>
            <ul className="list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400">
              <li><code className="text-sm px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">n_ctx</code> - Context window size</li>
              <li><code className="text-sm px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">main_gpu</code> - Which GPU to use</li>
              <li><code className="text-sm px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">n_gpu_layers</code> - Layers to offload (99 for all)</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
