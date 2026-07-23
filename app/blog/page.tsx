import { BlogIndex } from "@/components/blog/blog-index";
import { getPublishedPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Medley Blog | Piano Studio of Rene Johnson",
  description: "Studio notes, practice ideas, recital reflections, resources, and music-learning updates from Rene Johnson.",
  path: "/blog"
});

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
