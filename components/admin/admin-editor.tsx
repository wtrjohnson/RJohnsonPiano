import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SaveButton } from "@/components/admin/admin-form";
import { FormSaveStatus } from "@/components/admin/form-save-status";
import { UndoableDeleteButton } from "@/components/admin/undoable-delete-button";

export function getIndexParam(value?: string) {
  const index = Number(value);
  return Number.isInteger(index) && index >= 0 ? index : null;
}

export function EditorHeader({ backHref, eyebrow, title }: { backHref: string; eyebrow: string; title: string }) {
  return (
    <div className="border-b-2 border-black pb-6">
      <Link href={backHref} className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.12em] text-studioBlue">
        <ArrowLeft size={16} />
        Back to admin list
      </Link>
      <p className="mt-6 text-sm font-black uppercase tracking-[0.12em] text-studioBlue">{eyebrow}</p>
      <h1 className="mt-2 text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">{title}</h1>
    </div>
  );
}

export function PreviewNotice({ canSave }: { canSave: boolean }) {
  if (canSave) return null;
  return (
    <div className="border-2 border-studioBlue bg-studioBlue/8 p-4 text-sm font-semibold leading-6 text-black/72">
      This local editor is in preview mode because no database is connected. Editing controls are available, but saving and deleting will
      be enabled after `DATABASE_URL` is configured.
    </div>
  );
}

export function Checkbox({ name, label, defaultChecked }: { name: string; label: string; defaultChecked: boolean }) {
  return (
    <label className="flex w-fit items-center gap-3 border-2 border-black px-4 py-3 text-sm font-black uppercase tracking-[0.12em] text-studioBlue">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} value="true" />
      {label}
    </label>
  );
}

export function EditorActions({
  canSave,
  isEditing,
  deleteAction,
  deleteId,
  saveLabel,
  deleteLabel = "Delete"
}: {
  canSave: boolean;
  isEditing: boolean;
  deleteAction: (formData: FormData) => Promise<void>;
  deleteId: number | null;
  saveLabel: string;
  deleteLabel?: string;
}) {
  return (
    <div className="flex flex-col gap-3 border-t-2 border-black pt-6 sm:flex-row sm:items-center sm:justify-between">
      {canSave ? (
        <SaveButton label={saveLabel} />
      ) : (
        <button disabled className="w-fit border-2 border-black/30 bg-black/8 px-4 py-3 text-sm font-black text-black/45">
          Connect database to save
        </button>
      )}
      {canSave && isEditing && deleteId ? (
        <UndoableDeleteButton
          action={deleteAction}
          name="id"
          value={deleteId}
          label={deleteLabel}
          pendingMessage="Item will be deleted."
        />
      ) : null}
      <FormSaveStatus canSave={canSave} saveLabel={saveLabel} />
    </div>
  );
}
