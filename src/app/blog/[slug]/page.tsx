import { notFound } from "next/navigation";

import { getAllPosts, getPostBySlug } from "@/lib/blog";

type BlogPostPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  try {
    const post = await getPostBySlug(params.slug);

    return (
      <main className="mx-auto min-h-screen max-w-3xl px-6 py-16">
        <article className="rounded-[28px] border border-white/10 bg-slate-950/70 p-8">
          <div className="text-sm text-cyan-200">{post.frontmatter.publishedAt}</div>
          <h1 className="mt-3 text-4xl font-semibold text-white">
            {post.frontmatter.title}
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-300">
            {post.frontmatter.excerpt}
          </p>
          <div className="prose prose-invert mt-10 max-w-none prose-headings:text-white prose-p:text-slate-300 prose-strong:text-white">
            {post.content}
          </div>
        </article>
      </main>
    );
  } catch {
    notFound();
  }
}
