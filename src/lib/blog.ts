import fs from "node:fs/promises";
import path from "node:path";

import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";

const blogDirectory = path.join(process.cwd(), "content", "blog");

export type BlogFrontmatter = {
  title: string;
  excerpt: string;
  publishedAt: string;
};

export type BlogPostSummary = BlogFrontmatter & {
  slug: string;
};

function sortPosts(posts: BlogPostSummary[]) {
  return posts.sort((left, right) =>
    right.publishedAt.localeCompare(left.publishedAt),
  );
}

export async function getAllPosts() {
  const entries = await fs.readdir(blogDirectory, { withFileTypes: true });
  const posts = await Promise.all(
    entries
      .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
      .map(async (entry) => {
        const slug = entry.name.replace(/\.mdx$/, "");
        const source = await fs.readFile(
          path.join(blogDirectory, entry.name),
          "utf8",
        );
        const { data } = matter(source);
        const frontmatter = data as Partial<BlogFrontmatter>;

        return {
          slug,
          title: frontmatter.title || slug,
          excerpt: frontmatter.excerpt || "",
          publishedAt: frontmatter.publishedAt || "",
        };
      }),
  );

  return sortPosts(posts);
}

export async function getPostBySlug(slug: string) {
  const filePath = path.join(blogDirectory, `${slug}.mdx`);
  const source = await fs.readFile(filePath, "utf8");
  const { content, frontmatter } = await compileMDX<BlogFrontmatter>({
    source,
    options: { parseFrontmatter: true },
  });

  return {
    slug,
    content,
    frontmatter,
  };
}
