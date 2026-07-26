"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Plus, X } from "lucide-react";
import { parseBlogTags } from "@/lib/blog-topics";

function normalizeTag(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

function uniqueTags(tags: string[]) {
  const seen = new Set<string>();
  return tags.filter((tag) => {
    const key = tag.toLowerCase();
    if (!tag || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function BlogTagPicker({
  name,
  label,
  defaultValue,
  options
}: {
  name: string;
  label: string;
  defaultValue?: string | null;
  options: string[];
}) {
  const hiddenInputRef = useRef<HTMLInputElement>(null);
  const hasMountedRef = useRef(false);
  const [selectedTags, setSelectedTags] = useState(() => uniqueTags(parseBlogTags(defaultValue)));
  const [query, setQuery] = useState("");
  const normalizedQuery = normalizeTag(query);
  const selectedValue = selectedTags.join(", ");

  const availableOptions = useMemo(() => {
    const selectedKeys = new Set(selectedTags.map((tag) => tag.toLowerCase()));
    return uniqueTags(options)
      .filter((tag) => !selectedKeys.has(tag.toLowerCase()))
      .filter((tag) => !normalizedQuery || tag.toLowerCase().includes(normalizedQuery.toLowerCase()));
  }, [normalizedQuery, options, selectedTags]);

  const canAddQuery =
    normalizedQuery.length > 0 &&
    !selectedTags.some((tag) => tag.toLowerCase() === normalizedQuery.toLowerCase()) &&
    !availableOptions.some((tag) => tag.toLowerCase() === normalizedQuery.toLowerCase());

  function addTag(value: string) {
    const tag = normalizeTag(value);
    if (!tag) return;
    setSelectedTags((current) => uniqueTags([...current, tag]));
    setQuery("");
  }

  function removeTag(value: string) {
    setSelectedTags((current) => current.filter((tag) => tag !== value));
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      addTag(query);
    }
    if (event.key === "Backspace" && !query && selectedTags.length) {
      setSelectedTags((current) => current.slice(0, -1));
    }
  }

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const input = hiddenInputRef.current;
    if (!input) return;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }, [selectedValue]);

  return (
    <div className="grid gap-2 text-sm font-black uppercase tracking-[0.12em] text-studioBlue">
      <span>{label}</span>
      <input ref={hiddenInputRef} type="hidden" name={name} value={selectedValue} />
      <div className="border-2 border-black bg-white p-3 focus-within:border-studioBlue">
        <div className="flex min-h-11 flex-wrap items-center gap-2">
          {selectedTags.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-2 border-2 border-studioBlue px-3 py-2 text-xs font-black uppercase tracking-[0.12em] text-studioBlue">
              {tag}
              <button type="button" onClick={() => removeTag(tag)} className="text-studioBlue hover:text-black" aria-label={`Remove ${tag}`}>
                <X size={14} />
              </button>
            </span>
          ))}
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={selectedTags.length ? "Add tag" : "Choose or add tags"}
            aria-label="Add blog tag"
            className="min-w-40 flex-1 border-0 bg-transparent px-1 py-2 text-base font-semibold normal-case tracking-normal text-black outline-none placeholder:text-black/38"
          />
        </div>
        {(availableOptions.length || canAddQuery) ? (
          <div className="mt-3 flex flex-wrap gap-2 border-t-2 border-black/12 pt-3">
            {availableOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => addTag(option)}
                className="border-2 border-black bg-white px-3 py-2 text-xs font-black uppercase tracking-[0.12em] text-black transition hover:border-studioBlue hover:text-studioBlue"
              >
                {option}
              </button>
            ))}
            {canAddQuery ? (
              <button
                type="button"
                onClick={() => addTag(normalizedQuery)}
                className="inline-flex items-center gap-2 border-2 border-studioBlue bg-studioBlue px-3 py-2 text-xs font-black uppercase tracking-[0.12em] text-white"
              >
                <Plus size={14} />
                Add {normalizedQuery}
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
