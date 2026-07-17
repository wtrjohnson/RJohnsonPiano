import Link from "next/link";
import { Pencil, Plus, X } from "lucide-react";
import { DeleteButton } from "@/components/admin/admin-form";

export function VisualAdminPage({
  title,
  description,
  addHref,
  children,
  drawer
}: {
  title: string;
  description: string;
  addHref: string;
  children: React.ReactNode;
  drawer?: React.ReactNode;
}) {
  return (
    <div className="relative">
      <div className="mb-6 flex flex-col gap-4 border-2 border-studioBlue bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Admin editing mode</p>
          <h1 className="mt-2 text-3xl font-black leading-[1.08]">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm font-medium leading-6 text-black/65">{description}</p>
        </div>
        <Link href={addHref} className="studio-button gap-2 rounded-t-[30px] px-4 py-3 text-sm">
          <Plus size={16} />
          Add new
        </Link>
      </div>
      <div className="rounded-t-[44px] border-2 border-dashed border-studioBlue/60 bg-white/75 p-3 sm:p-5">
        {children}
      </div>
      {drawer}
    </div>
  );
}

export function EditableRegion({
  title,
  editHref,
  deleteAction,
  deleteId,
  children
}: {
  title: string;
  editHref?: string;
  deleteAction?: (formData: FormData) => Promise<void>;
  deleteId?: unknown;
  children: React.ReactNode;
}) {
  return (
    <div className="group relative">
      <div className="pointer-events-none absolute inset-0 z-10 rounded-t-[44px] border-2 border-transparent transition group-hover:border-studioBlue group-focus-within:border-studioBlue" />
      <div className="absolute right-3 top-3 z-20 flex flex-wrap items-center gap-2 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">
        {editHref ? (
          <Link
            href={editHref}
            className="inline-flex items-center gap-2 rounded-t-[24px] bg-studioBlue px-3 pb-2 pt-3 text-xs font-black leading-none text-white"
            aria-label={`Edit ${title}`}
          >
            <Pencil size={14} />
            Edit
          </Link>
        ) : null}
        {deleteAction ? <DeleteButton action={deleteAction} id={deleteId} /> : null}
      </div>
      {children}
    </div>
  );
}

export function AdminDrawer({
  title,
  closeHref,
  children
}: {
  title: string;
  closeHref: string;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-[70] bg-black/30">
      <div className="absolute right-0 top-0 h-full w-full overflow-y-auto border-l-2 border-black bg-white p-5 shadow-2xl sm:max-w-xl">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Edit content</p>
            <h2 className="mt-2 text-2xl font-black">{title}</h2>
          </div>
          <Link href={closeHref} className="border-2 border-black p-2" aria-label="Close editor">
            <X size={18} />
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}

export function getNumericParam(value?: string) {
  const id = Number(value);
  return Number.isFinite(id) && id > 0 ? id : null;
}

export function itemId(item: unknown) {
  return typeof item === "object" && item !== null && "id" in item && typeof item.id === "number" ? item.id : null;
}
