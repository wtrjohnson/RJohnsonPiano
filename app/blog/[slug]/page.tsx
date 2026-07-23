import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RichTextContent } from "@/components/rich-text-content";
import { displayBlogTags, postsShareBlogTag } from "@/lib/blog-topics";
import { getPostBySlug, getPublishedPosts } from "@/lib/content";
import { dateFormatter } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return pageMetadata({
      title: "Blog Post | Piano Studio of Rene Johnson",
      description: "Studio notes and music-learning ideas from Rene Johnson.",
      path: `/blog/${slug}`,
      type: "article"
    });
  }

  return pageMetadata({
    title: `${post.title} | Medley Blog`,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.imageUrl,
    type: "article"
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [post, posts] = await Promise.all([getPostBySlug(slug), getPublishedPosts()]);
  if (!post) notFound();
  const tags = displayBlogTags(post);
  const relatedPosts = posts
    .filter((candidate) => candidate.slug !== post.slug && postsShareBlogTag(post, candidate))
    .slice(0, 3);

  return (
    <article className="bg-white">
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <Link href="/blog" className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">
          Back to Medley Blog
        </Link>
        <header className="mt-8 border-b-2 border-black pb-8">
          <p className="text-sm font-black text-studioBlue">
            {post.publishedAt ? dateFormatter.format(new Date(post.publishedAt)) : "Medley Blog"}
          </p>
          <h1 className="mt-3 text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">{post.title}</h1>
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="border-2 border-studioBlue px-3 py-1 text-xs font-black uppercase tracking-[0.12em] text-studioBlue">
                {tag}
              </span>
            ))}
          </div>
          {post.excerpt ? <p className="mt-5 text-xl font-medium leading-8 text-black/72">{post.excerpt}</p> : null}
        </header>
        {post.imageUrl ? (
          <div className="mt-10 overflow-hidden rounded-t-[56px]">
            <Image src={post.imageUrl} alt="" width={1200} height={760} className="h-auto w-full object-cover" />
          </div>
        ) : null}
        <RichTextContent html={post.body} className="mt-10 text-lg font-medium leading-8 text-black/76" />
        {relatedPosts.length ? (
          <section className="mt-14 border-t-2 border-black pt-8">
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Related posts</p>
            <div className="mt-5 divide-y-2 divide-black/12">
              {relatedPosts.map((relatedPost) => (
                <Link key={relatedPost.slug} href={`/blog/${relatedPost.slug}`} className="block py-5 transition hover:translate-x-1">
                  <p className="text-sm font-black text-studioBlue">
                    {relatedPost.publishedAt ? dateFormatter.format(new Date(relatedPost.publishedAt)) : "Medley Blog"}
                  </p>
                  <h2 className="mt-2 text-xl font-black leading-tight text-black">{relatedPost.title}</h2>
                  <p className="mt-2 font-medium leading-7 text-black/68">{relatedPost.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  );
}
