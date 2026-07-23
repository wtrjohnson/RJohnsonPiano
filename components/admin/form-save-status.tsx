"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Save } from "lucide-react";

type SaveState = "saved" | "dirty" | "saving";

export function FormSaveStatus({ canSave, saveLabel = "Save" }: { canSave: boolean; saveLabel?: string }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState<SaveState>("saved");

  useEffect(() => {
    const form = rootRef.current?.closest("form");
    if (!form) return;

    function markDirty() {
      setState("dirty");
    }

    function markSaving() {
      setState("saving");
    }

    form.addEventListener("input", markDirty);
    form.addEventListener("change", markDirty);
    form.addEventListener("submit", markSaving);
    form.dataset.saveState = state;
    form.classList.toggle("outline", state === "dirty");
    form.classList.toggle("outline-2", state === "dirty");
    form.classList.toggle("outline-offset-8", state === "dirty");
    form.classList.toggle("outline-amber-400", state === "dirty");
    form.classList.toggle("rounded-lg", state === "dirty");

    return () => {
      form.removeEventListener("input", markDirty);
      form.removeEventListener("change", markDirty);
      form.removeEventListener("submit", markSaving);
      delete form.dataset.saveState;
      form.classList.remove("outline", "outline-2", "outline-offset-8", "outline-amber-400", "rounded-lg");
    };
  }, [state]);

  const isDirty = state === "dirty";
  const statusText = state === "saving" ? "Saving..." : isDirty ? "Unsaved changes" : "Saved";

  return (
    <div ref={rootRef} className="fixed bottom-5 left-5 z-[90] flex max-w-[calc(100vw-2.5rem)] items-center gap-2 border-2 border-black bg-white px-3 py-3 shadow-2xl sm:px-4">
      <span
        className={`inline-flex h-7 w-7 items-center justify-center rounded-full border-2 ${
          isDirty ? "border-amber-500 bg-amber-100 text-amber-800" : "border-emerald-700 bg-emerald-100 text-emerald-800"
        }`}
        aria-hidden="true"
      >
        {isDirty ? <Save size={14} /> : <Check size={14} />}
      </span>
      <span className={`text-xs font-black uppercase tracking-[0.12em] ${isDirty ? "text-amber-800" : "text-emerald-800"}`}>{statusText}</span>
      {canSave ? (
        <button type="submit" className="studio-button ml-1 px-3 py-2 text-xs" disabled={state === "saving"}>
          <Save size={14} />
          {saveLabel}
        </button>
      ) : (
        <button disabled className="ml-1 border-2 border-black/30 bg-black/8 px-3 py-2 text-xs font-black text-black/45">
          Connect database
        </button>
      )}
    </div>
  );
}
