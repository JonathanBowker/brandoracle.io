import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="w-full max-w-4xl rounded-[28px] border border-white/10 bg-slate-950/75 p-10 shadow-2xl shadow-slate-950/40">
        <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-200">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-cyan-300" />
          Brand Oracle
        </div>
        <h1 className="mt-8 max-w-2xl text-5xl font-semibold tracking-tight text-white">
          The brand authority layer for AI agents.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-slate-300">
          Public portal foundation for governed brand workflows, authenticated
          review, and future backend integration.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            className="rounded-lg bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
            href="/login"
          >
            Go to login
          </Link>
          <Link
            className="rounded-lg border border-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/40"
            href="/blog"
          >
            View blog
          </Link>
        </div>
      </div>
    </main>
  );
}
