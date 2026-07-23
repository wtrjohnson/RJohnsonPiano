"use client";

import { useEffect, useRef, useState } from "react";
import { Trash2 } from "lucide-react";

type DeleteAction = (formData: FormData) => Promise<void>;

export function UndoableDeleteButton({
  action,
  onConfirm,
  name,
  value,
  label = "Delete",
  ariaLabel,
  undoLabel = "Undo",
  pendingMessage = "Item will be deleted.",
  className = "inline-flex w-fit items-center gap-2 border-2 border-red-700 bg-white px-4 py-3 text-sm font-black text-red-700 transition hover:bg-red-700 hover:text-white",
  iconSize = 16
}: {
  action?: DeleteAction;
  onConfirm?: () => void;
  name?: string;
  value?: string | number;
  label?: string;
  ariaLabel?: string;
  undoLabel?: string;
  pendingMessage?: string;
  className?: string;
  iconSize?: number;
}) {
  const [isPendingDelete, setIsPendingDelete] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const submitButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  function clearPendingDelete() {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
    setIsPendingDelete(false);
  }

  function scheduleDelete(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();

    if (isPendingDelete) return;
    const button = event.currentTarget;
    const form = button.form;
    if (!form && !onConfirm) return;

    submitButtonRef.current = button;
    setIsPendingDelete(true);
    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
      if (onConfirm) {
        onConfirm?.();
        form?.dispatchEvent(new Event("input", { bubbles: true }));
        setIsPendingDelete(false);
      } else {
        form?.requestSubmit(submitButtonRef.current ?? undefined);
      }
    }, 6000);
  }

  return (
    <>
      <button
        ref={submitButtonRef}
        type={onConfirm ? "button" : "submit"}
        formAction={action}
        name={name}
        value={value}
        onClick={scheduleDelete}
        aria-label={ariaLabel}
        className={className}
      >
        <Trash2 size={iconSize} />
        {label}
      </button>
      {isPendingDelete ? (
        <div className="fixed bottom-5 right-5 z-[100] flex max-w-[calc(100vw-2.5rem)] items-center gap-3 border-2 border-black bg-white px-4 py-3 shadow-2xl">
          <span className="text-sm font-black text-black">{pendingMessage}</span>
          <button type="button" onClick={clearPendingDelete} className="studio-button px-3 py-2 text-xs">
            {undoLabel}
          </button>
        </div>
      ) : null}
    </>
  );
}
