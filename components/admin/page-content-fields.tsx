"use client";

import { useState } from "react";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import type { PageContentField } from "@/lib/page-content";

export function PageContentFields({ fields, values }: { fields: PageContentField[]; values: Record<string, string> }) {
  return (
    <div className="grid gap-6">
      {fields.map((field) => (
        <CountedField key={field.key} field={field} defaultValue={values[field.key] ?? field.defaultValue} />
      ))}
    </div>
  );
}

function CountedField({ field, defaultValue }: { field: PageContentField; defaultValue: string }) {
  const [value, setValue] = useState(defaultValue);
  const isOverLimit = value.length > field.maxLength;
  const counterClass = isOverLimit ? "text-red-700" : value.length > field.maxLength * 0.85 ? "text-yellow-800" : "text-black/55";
  const inputClass = `border-2 bg-white px-4 py-3 text-base font-semibold text-black outline-none focus:border-studioBlue ${
    isOverLimit ? "border-red-700" : "border-black"
  }`;

  return (
    <div className="grid gap-2">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">{field.label}</span>
          <p className="mt-1 text-sm font-semibold leading-6 text-black/58">{field.helper}</p>
        </div>
        <span className={`text-sm font-black ${counterClass}`}>
          {value.length} / {field.maxLength}
        </span>
      </div>
      {field.type === "textarea" ? (
        <RichTextEditor
          name={field.key}
          label=""
          defaultValue={defaultValue}
          maxLength={field.maxLength}
          minHeight="min-h-[220px]"
          onChange={setValue}
        />
      ) : field.type === "list" ? (
        <textarea
          name={field.key}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          maxLength={field.maxLength}
          rows={8}
          className={`${inputClass} leading-7`}
        />
      ) : (
        <input name={field.key} value={value} onChange={(event) => setValue(event.target.value)} maxLength={field.maxLength} className={inputClass} />
      )}
    </div>
  );
}
