import Link from "next/link";

import { getAllPosts } from "@/lib/blog";

export const metadata = {
  title: "Brand Oracle Blog",
};

export default async function BlogIndexPage() {
  const posts = await getAllPosts();

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-16">
      <div className="max-w-2xl">
        <div className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300/70">
          Blog
        </div>
        <h1 className="mt-4 text-4xl font-semibold text-white">
          Notes from the Brand Oracle build.
        </h1>
      </div>

      <div className="mt-12 grid gap-5">
        {posts.map((post) => (
          <Link
            className="rounded-2xl border border-white/10 bg-slate-950/70 p-6 transition hover:border-cyan-300/30"
            href={`/blog/${post.slug}`}
            key={post.slug}
          >
            <div className="text-sm text-cyan-200">{post.publishedAt}</div>
            <h2 className="mt-2 text-2xl font-semibold text-white">
              {post.title}
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              {post.excerpt}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
