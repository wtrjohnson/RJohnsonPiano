"use client";

import { Bold, ImageIcon, Italic, LinkIcon, List, ListOrdered, Plus, RemoveFormatting, Underline } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const textSizes = [
  { label: "Normal", value: "3" },
  { label: "Small", value: "2" },
  { label: "Large", value: "5" },
  { label: "Huge", value: "6" }
];

export function RichTextEditor({
  name,
  label,
  defaultValue
}: {
  name: string;
  label: string;
  defaultValue?: string | null;
}) {
  const editorRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [html, setHtml] = useState(defaultValue ?? "");

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== (defaultValue ?? "")) {
      editorRef.current.innerHTML = defaultValue ?? "";
    }
  }, [defaultValue]);

  function syncHtml() {
    setHtml(editorRef.current?.innerHTML ?? "");
  }

  function runCommand(command: string, value?: string) {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    syncHtml();
  }

  function addLink() {
    const url = window.prompt("Paste the link URL");
    if (!url) return;
    runCommand("createLink", url);
  }

  function addImage() {
    const url = window.prompt("Paste the image URL");
    if (!url) return;
    runCommand("insertImage", url);
  }

  function uploadImage(file: File | undefined) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      runCommand("insertImage", reader.result);
      if (fileInputRef.current) fileInputRef.current.value = "";
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="grid gap-2">
      <input type="hidden" name={name} value={html} />
      <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">{label}</p>
      <div className="flex flex-wrap items-center gap-2 border-2 border-black bg-white p-2">
        <ToolbarButton label="Bold" onClick={() => runCommand("bold")}>
          <Bold size={16} />
        </ToolbarButton>
        <ToolbarButton label="Italic" onClick={() => runCommand("italic")}>
          <Italic size={16} />
        </ToolbarButton>
        <ToolbarButton label="Underline" onClick={() => runCommand("underline")}>
          <Underline size={16} />
        </ToolbarButton>
        <select
          aria-label="Text size"
          onChange={(event) => runCommand("fontSize", event.target.value)}
          defaultValue="3"
          className="h-10 border-2 border-black bg-white px-2 text-sm font-black"
        >
          {textSizes.map((size) => (
            <option key={size.value} value={size.value}>
              {size.label}
            </option>
          ))}
        </select>
        <label className="flex h-10 items-center gap-2 border-2 border-black bg-white px-2 text-sm font-black">
          Color
          <input
            type="color"
            defaultValue="#000000"
            onChange={(event) => runCommand("foreColor", event.target.value)}
            className="h-6 w-8 cursor-pointer border-0 bg-transparent p-0"
            aria-label="Text color"
          />
        </label>
        <ToolbarButton label="Bulleted list" onClick={() => runCommand("insertUnorderedList")}>
          <List size={16} />
        </ToolbarButton>
        <ToolbarButton label="Numbered list" onClick={() => runCommand("insertOrderedList")}>
          <ListOrdered size={16} />
        </ToolbarButton>
        <ToolbarButton label="Add link" onClick={addLink}>
          <LinkIcon size={16} />
        </ToolbarButton>
        <ToolbarButton label="Add image" onClick={addImage}>
          <ImageIcon size={16} />
          <Plus size={13} />
        </ToolbarButton>
        <ToolbarButton label="Upload image" onClick={() => fileInputRef.current?.click()}>
          <Plus size={16} />
          <ImageIcon size={16} />
        </ToolbarButton>
        <ToolbarButton label="Clear formatting" onClick={() => runCommand("removeFormat")}>
          <RemoveFormatting size={16} />
        </ToolbarButton>
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => uploadImage(event.target.files?.[0])}
      />
      <div
        ref={editorRef}
        contentEditable
        role="textbox"
        aria-multiline="true"
        aria-label={label}
        onInput={syncHtml}
        onBlur={syncHtml}
        className="prose-studio min-h-[420px] border-2 border-black bg-white px-4 py-4 text-lg font-medium leading-8 text-black/76 outline-none focus:border-studioBlue [&_img]:my-6 [&_img]:max-w-full"
        suppressContentEditableWarning
      />
    </div>
  );
}

function ToolbarButton({
  label,
  onClick,
  children
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      className="inline-flex h-10 items-center justify-center gap-1 border-2 border-black bg-white px-3 text-sm font-black text-black transition hover:bg-studioBlue hover:text-white"
    >
      {children}
    </button>
  );
}
