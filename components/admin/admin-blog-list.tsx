"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Pencil } from "lucide-react";
import { blogTagOptions, displayBlogTags, plainBlogText } from "@/lib/blog-topics";
import { dateFormatter } from "@/lib/format";

export type AdminBlogListPost = {
  id: number | null;
  editHref: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  tags: string;
  status: "draft" | "published";
  publishedAt: string | null;
};

const sortOptions = [
  { label: "Newest first", value: "newest" },
  { label: "Oldest first", value: "oldest" },
  { label: "A-Z", value: "az" },
  { label: "Drafts first", value: "drafts" }
] as const;

type SortValue = (typeof sortOptions)[number]["value"];

export function AdminBlogList({ posts }: { posts: AdminBlogListPost[] }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortValue>("newest");
  const [topic, setTopic] = useState<string>("All");
  const tagOptions = useMemo(() => blogTagOptions(posts), [posts]);

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return posts
      .filter((post) => topic === "All" || displayBlogTags(post).includes(topic))
      .filter((post) => {
        if (!normalizedQuery) return true;
        const searchable = `${post.title} ${post.excerpt} ${plainBlogText(post.body)} ${displayBlogTags(post).join(" ")} ${post.status}`.toLowerCase();
        return searchable.includes(normalizedQuery);
      })
      .sort((a, b) => {
        if (sort === "az") return a.title.localeCompare(b.title);
        if (sort === "drafts") return Number(a.status === "published") - Number(b.status === "published");
        const aTime = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
        const bTime = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
        return sort === "oldest" ? aTime - bTime : bTime - aTime;
      });
  }, [posts, query, sort, topic]);

  const hasActiveFilters = query.trim() !== "" || sort !== "newest" || topic !== "All";

  function clearFilters() {
    setQuery("");
    setSort("newest");
    setTopic("All");
  }

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="border-b-2 border-black pb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Admin editing mode</p>
              <h1 className="mt-2 text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">Medley Blog</h1>
            </div>
            <Link href="/admin/blog?new=1" className="studio-button w-fit gap-2 rounded-t-[30px] px-4 py-3 text-sm">
              Add new
            </Link>
          </div>
        </header>

        <div className="border-b-2 border-black/12 py-6">
          <div className="grid gap-4 lg:grid-cols-[1fr_220px]">
            <label className="grid gap-2 text-sm font-black uppercase tracking-[0.12em] text-studioBlue">
              Search
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search posts"
                className="border-2 border-black bg-white px-4 py-3 text-base font-semibold normal-case tracking-normal text-black outline-none placeholder:text-black/38 focus:border-studioBlue"
              />
            </label>
            <label className="grid gap-2 text-sm font-black uppercase tracking-[0.12em] text-studioBlue">
              Sort
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortValue)}
                className="border-2 border-black bg-white px-4 py-3 text-base font-semibold normal-case tracking-normal text-black outline-none focus:border-studioBlue"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {["All", ...tagOptions].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setTopic(option)}
                className={`border-2 px-3 py-2 text-sm font-black transition ${
                  topic === option ? "border-studioBlue bg-studioBlue text-white" : "border-black bg-white text-black hover:border-studioBlue hover:text-studioBlue"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-3 text-sm font-black text-black/58 sm:flex-row sm:items-center sm:justify-between">
            <p>
              Showing {filteredPosts.length} of {posts.length} posts
            </p>
            {hasActiveFilters ? (
              <button type="button" onClick={clearFilters} className="w-fit font-black text-studioBlue underline underline-offset-4">
                Clear filters
              </button>
            ) : null}
          </div>
        </div>

        {filteredPosts.length ? (
          <div className="divide-y-2 divide-black/12">
            {filteredPosts.map((post) => (
              <article key={post.slug} className="grid gap-5 py-8 transition hover:bg-black/[0.025] sm:grid-cols-[1fr_auto]">
                <div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <p className="text-sm font-black text-studioBlue">
                      {post.publishedAt ? dateFormatter.format(new Date(post.publishedAt)) : "Draft"}
                    </p>
                    {displayBlogTags(post).map((tag) => (
                      <p key={tag} className="text-xs font-black uppercase tracking-[0.12em] text-black/48">{tag}</p>
                    ))}
                    <p className="text-xs font-black uppercase tracking-[0.12em] text-black/48">{post.status}</p>
                  </div>
                  <h2 className="mt-2 text-2xl font-black leading-tight">{post.title}</h2>
                  <p className="mt-3 text-lg font-medium leading-8 text-black/72">{post.excerpt}</p>
                  {post.status === "published" ? (
                    <Link href={`/blog/${post.slug}`} className="mt-4 inline-flex text-sm font-black uppercase tracking-[0.12em] text-black/48 hover:text-studioBlue">
                      Public view
                    </Link>
                  ) : null}
                </div>
                <Link
                  href={post.editHref}
                  className="studio-button h-fit w-fit gap-2 rounded-t-[30px] px-4 py-3 text-sm"
                  aria-label={`Edit ${post.title}`}
                >
                  <Pencil size={16} />
                  Edit
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-16">
            <h2 className="text-2xl font-black">No posts match that search.</h2>
            <p className="mt-3 text-lg font-medium leading-8 text-black/72">Try a different topic, search term, or sort setting.</p>
            <button type="button" onClick={clearFilters} className="mt-5 font-black text-studioBlue underline underline-offset-4">
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
