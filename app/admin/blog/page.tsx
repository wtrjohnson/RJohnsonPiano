import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { deleteBlogPost, saveBlogPost } from "@/app/actions/admin";
import { AdminBlogList } from "@/components/admin/admin-blog-list";
import { BlogTagPicker } from "@/components/admin/blog-tag-picker";
import { FormSaveStatus } from "@/components/admin/form-save-status";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { SaveButton, TextInput } from "@/components/admin/admin-form";
import { UndoableDeleteButton } from "@/components/admin/undoable-delete-button";
import { getNumericParam, itemId } from "@/components/admin/visual-editor";
import { requireAdmin } from "@/lib/auth";
import { blogTagOptions } from "@/lib/blog-topics";
import { getAllPosts } from "@/lib/content";
import { hasDatabase } from "@/lib/env";

export default async function AdminBlogPage({ searchParams }: { searchParams?: Promise<{ edit?: string; editSlug?: string; new?: string }> }) {
  await requireAdmin();
  const params = searchParams ? await searchParams : {};
  const posts = await getAllPosts();
  const editId = getNumericParam(params.edit);
  const editing = editId
    ? posts.find((post) => itemId(post) === editId)
    : params.editSlug
      ? posts.find((post) => post.slug === params.editSlug)
      : undefined;
  const databaseReady = hasDatabase();

  if (params.new || editing) {
    return <BlogEditor post={editing} canSave={databaseReady} tagOptions={blogTagOptions(posts)} />;
  }

  return (
    <AdminBlogList
      posts={posts.map((post) => ({
        id: itemId(post),
        editHref: itemId(post) ? `/admin/blog?edit=${itemId(post)}` : `/admin/blog?editSlug=${encodeURIComponent(post.slug)}`,
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        body: post.body,
        tags: post.tags ?? "",
        status: post.status,
        publishedAt: post.publishedAt ? new Date(post.publishedAt).toISOString() : null
      }))}
    />
  );
}

function BlogEditor({ post, canSave, tagOptions }: { post?: any; canSave: boolean; tagOptions: string[] }) {
  const isPublished = post?.status === "published";

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b-2 border-black pb-6">
          <Link href="/admin/blog" className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.12em] text-studioBlue">
            <ArrowLeft size={16} />
            Back to blog admin
          </Link>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Edit blog entry</p>
              <h1 className="mt-2 text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">
                {post ? post.title : "New blog post"}
              </h1>
            </div>
            {isPublished ? (
              <Link href={`/blog/${post.slug}`} className="studio-button w-fit gap-2 rounded-t-[30px] px-4 py-3 text-sm">
                <ExternalLink size={16} />
                Public view
              </Link>
            ) : null}
          </div>
        </div>

        <form action={saveBlogPost} className="grid gap-8 py-8">
          {post?.id ? <input type="hidden" name="id" value={post.id} /> : null}
          {!canSave ? (
            <div className="border-2 border-studioBlue bg-studioBlue/8 p-4 text-sm font-semibold leading-6 text-black/72">
              This local editor is in preview mode because no database is connected. You can open the edit tools and work with the fields,
              but saving and deleting will be enabled after `DATABASE_URL` is configured.
            </div>
          ) : null}

          <div className="grid gap-5 md:grid-cols-2">
            <TextInput name="title" label="Title" defaultValue={post?.title} />
            <TextInput name="slug" label="Slug" defaultValue={post?.slug} />
          </div>

          <label className="grid gap-2 text-sm font-black uppercase tracking-[0.12em] text-studioBlue">
            Excerpt
            <textarea
              name="excerpt"
              rows={4}
              defaultValue={post?.excerpt ?? ""}
              required
              minLength={10}
              className="border-2 border-black bg-white px-4 py-3 text-base font-semibold normal-case leading-7 tracking-normal text-black outline-none focus:border-studioBlue"
            />
          </label>

          <div className="grid gap-5 md:grid-cols-2">
            <TextInput name="imageUrl" label="Featured image URL" defaultValue={post?.imageUrl} required={false} />
            <TextInput
              name="publishedAt"
              label="Publish date"
              type="date"
              defaultValue={post?.publishedAt ? new Date(post.publishedAt).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10)}
              required={false}
            />
          </div>

          <label className="grid gap-2 text-sm font-black uppercase tracking-[0.12em] text-studioBlue md:max-w-xs">
            Status
            <select
              name="status"
              defaultValue={post?.status ?? "draft"}
              className="border-2 border-black bg-white px-4 py-3 text-base font-semibold normal-case tracking-normal text-black outline-none focus:border-studioBlue"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </label>

          <BlogTagPicker name="tags" label="Tags" defaultValue={post?.tags ?? ""} options={tagOptions} />

          <RichTextEditor name="body" label="Body" defaultValue={post?.body} allowImageUpload />

          <div className="flex flex-col gap-3 border-t-2 border-black pt-6 sm:flex-row sm:items-center sm:justify-between">
            {canSave ? (
              <SaveButton label={post ? "Update post" : "Create post"} />
            ) : (
              <button disabled className="w-fit border-2 border-black/30 bg-black/8 px-4 py-3 text-sm font-black text-black/45">
                Connect database to save
              </button>
            )}
            {canSave && post?.id ? (
              <UndoableDeleteButton
                action={deleteBlogPost}
                name="id"
                value={post.id}
                label="Delete post"
                pendingMessage="Post will be deleted."
              />
            ) : null}
            <FormSaveStatus canSave={canSave} saveLabel={post ? "Update post" : "Create post"} />
          </div>
        </form>
      </div>
    </section>
  );
}
