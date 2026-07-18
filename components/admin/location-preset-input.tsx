"use client";

import { useRef } from "react";
import { studioEventLocation } from "@/lib/event-options";

export function LocationPresetInput({ defaultValue }: { defaultValue?: string | null }) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <label className="grid gap-1 text-sm font-medium">
      Location
      <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
        <input
          ref={inputRef}
          name="location"
          type="text"
          defaultValue={defaultValue ?? ""}
          className="border-2 border-black bg-white px-4 py-3 text-base font-semibold text-black outline-none focus:border-studioBlue"
        />
        <button
          type="button"
          onClick={() => {
            if (inputRef.current) inputRef.current.value = studioEventLocation.address;
          }}
          className="border-2 border-studioBlue bg-white px-4 py-3 text-sm font-black text-studioBlue transition hover:bg-studioBlue hover:text-white"
        >
          Use {studioEventLocation.label}
        </button>
      </div>
    </label>
  );
}
