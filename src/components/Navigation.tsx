import Link from "next/link";

export default function Navigation() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-sm dark:border-zinc-800 dark:bg-black/80">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <Link href="/" className="font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          GreenMesh
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          <Link href="/configuration" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
            Configuration
          </Link>
          <Link href="/api-reference" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
            API Reference
          </Link>
          <a href="https://github.com/realSalman/greenmesh" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
