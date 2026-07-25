export default function Home() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      <section className="flex flex-col gap-6 pt-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          GreenMesh
        </h1>
        <p className="max-w-2xl text-xl leading-8 text-zinc-600 dark:text-zinc-400">
          A lightweight, high-performance multi-GPU LLM inference management proxy and control plane for <code className="text-sm px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">llama.cpp</code> (<code className="text-sm px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">llama-server</code>).
        </p>
        <div className="flex items-center gap-4 pt-4">
          <a
            href="/configuration"
            className="rounded-md bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
          >
            Get Started
          </a>
          <a
            href="https://github.com/realSalman/greenmesh"
            className="text-sm font-semibold leading-6 text-zinc-900 dark:text-zinc-100 hover:underline"
          >
            View on GitHub <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section className="flex flex-col gap-6 border-t border-zinc-200 dark:border-zinc-800 pt-12">
        <h2 className="text-2xl font-bold tracking-tight">Features</h2>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {[
            { title: "OpenAI-Compatible API Gateway", desc: "Full support for standard endpoints including chat completions, embeddings, reranking, and audio." },
            { title: "Multi-GPU & Multi-Runner", desc: "Host multiple models across different GPUs using separate llama-server processes." },
            { title: "Dynamic Auto-Unload", desc: "Automatically unload idle models from VRAM and spin them back up on incoming requests." },
            { title: "Real-Time Telemetry", desc: "Built-in GPU metrics collector for NVIDIA and AMD GPUs alongside real-time token throughput." },
            { title: "Unified MCP Proxy", desc: "Exposes a Model Context Protocol endpoint for seamless integration with MCP clients." },
            { title: "Built-in Dashboard", desc: "Integrated Next.js control panel for monitoring runners, GPU load, VRAM, and logs." },
          ].map((feature, i) => (
            <li key={i} className="flex flex-col gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 p-6">
              <h3 className="font-semibold">{feature.title}</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{feature.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-6 border-t border-zinc-200 dark:border-zinc-800 pt-12">
        <h2 className="text-2xl font-bold tracking-tight">System Architecture</h2>
        <div className="rounded-lg bg-zinc-50 dark:bg-zinc-900 p-6 overflow-x-auto border border-zinc-200 dark:border-zinc-800">
          <pre className="text-sm font-mono leading-relaxed text-zinc-800 dark:text-zinc-200">
{`                       +------------------------+
                       | OpenAI / MCP Client    |
                       +-----------+------------+
                                   |
                                   v
                       +------------------------+
                       |    GreenMesh Server    |
                       |  (aiohttp API Gateway) |
                       +----+--------------+----+
                            |              |
           +----------------+              +----------------+
           |                                                |
           v                                                v
+-----------------------+                        +-----------------------+
| Runner: GPU 0         |                        | Runner: GPU 1         |
| (llama-server: 8085)  |                        | (llama-server: 8086)  |
| Model: chat-model     |                        | Model: embed-model    |
+-----------------------+                        +-----------------------+`}
          </pre>
        </div>
      </section>

      <section className="flex flex-col gap-6 border-t border-zinc-200 dark:border-zinc-800 pt-12">
        <h2 className="text-2xl font-bold tracking-tight">Quick Start</h2>
        <div className="rounded-lg bg-zinc-950 p-4 border border-zinc-800 overflow-x-auto">
          <pre className="text-sm text-zinc-100 font-mono">
{`git clone https://github.com/realSalman/greenmesh.git
cd greenmesh
pip install -e .
greenmesh config.json`}
          </pre>
        </div>
      </section>
    </div>
  );
}
