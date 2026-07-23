import { UndoableDeleteButton } from "@/components/admin/undoable-delete-button";

export function TextInput({
  name,
  label,
  defaultValue,
  type = "text",
  required = true
}: {
  name: string;
  label: string;
  defaultValue?: string | number | null;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-1 text-sm font-medium">
      {label}
      <input
        name={name}
        type={type}
        defaultValue={defaultValue ?? ""}
        required={required}
        className="border-2 border-black bg-white px-4 py-3 text-base font-semibold text-black outline-none focus:border-studioBlue"
      />
    </label>
  );
}

export function TextArea({
  name,
  label,
  defaultValue,
  rows = 4,
  required = true
}: {
  name: string;
  label: string;
  defaultValue?: string | null;
  rows?: number;
  required?: boolean;
}) {
  return (
    <label className="grid gap-1 text-sm font-medium">
      {label}
      <textarea
        name={name}
        rows={rows}
        defaultValue={defaultValue ?? ""}
        required={required}
        className="border-2 border-black bg-white px-4 py-3 text-base font-semibold leading-7 text-black outline-none focus:border-studioBlue"
      />
    </label>
  );
}

export function SelectInput({
  name,
  label,
  defaultValue,
  options,
  required = true
}: {
  name: string;
  label: string;
  defaultValue?: string | null;
  options: readonly string[];
  required?: boolean;
}) {
  return (
    <label className="grid gap-1 text-sm font-medium">
      {label}
      <select
        name={name}
        defaultValue={defaultValue ?? options[0] ?? ""}
        required={required}
        className="border-2 border-black bg-white px-4 py-3 text-base font-semibold text-black outline-none focus:border-studioBlue"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export function SaveButton({ label = "Save" }: { label?: string }) {
  return <button className="studio-button w-fit px-4 py-3 text-sm">{label}</button>;
}

export function DeleteButton({ action, id }: { action: (formData: FormData) => Promise<void>; id?: unknown }) {
  if (typeof id !== "number" || !Number.isFinite(id)) return null;
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <UndoableDeleteButton
        label="Delete"
        pendingMessage="Item will be deleted."
        className="inline-flex items-center gap-2 rounded-md border border-red-200 px-3 py-2 text-sm font-semibold text-red-700"
      />
    </form>
  );
}

export function AdminCard({ children }: { children: React.ReactNode }) {
  return <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">{children}</div>;
}
