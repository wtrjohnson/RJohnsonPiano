import { BlogIndex } from "@/components/blog/blog-index";
import { getPublishedPosts } from "@/lib/content";

export default async function BlogPage() {
  const posts = await getPublishedPosts();
  return (
    <BlogIndex
      posts={posts.map((post) => ({
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        body: post.body,
        tags: post.tags ?? "",
        publishedAt: post.publishedAt ? new Date(post.publishedAt).toISOString() : null
      }))}
    />
  );
}
