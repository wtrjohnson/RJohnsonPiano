"use client";

import { Bold, ImageIcon, Italic, LinkIcon, List, ListOrdered, Plus, RemoveFormatting, Upload, Underline, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type BlogImage = {
  url: string;
  pathname: string;
  uploadedAt?: string;
};

export function RichTextEditor({
  name,
  label,
  defaultValue,
  minHeight = "min-h-[320px]",
  maxLength,
  onChange,
  allowImageUpload = false
}: {
  name: string;
  label: string;
  defaultValue?: string | null;
  minHeight?: string;
  maxLength?: number;
  onChange?: (value: string) => void;
  allowImageUpload?: boolean;
}) {
  const editorRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const savedRangeRef = useRef<Range | null>(null);
  const onChangeRef = useRef(onChange);
  const [html, setHtml] = useState(defaultValue ?? "");
  const [imagePickerOpen, setImagePickerOpen] = useState(false);
  const [images, setImages] = useState<BlogImage[]>([]);
  const [imageStatus, setImageStatus] = useState("");
  const [imagesLoading, setImagesLoading] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== (defaultValue ?? "")) {
      editorRef.current.innerHTML = defaultValue ?? "";
    }
    setHtml(defaultValue ?? "");
    onChangeRef.current?.(defaultValue ?? "");
  }, [defaultValue]);

  function syncHtml() {
    const nextHtml = editorRef.current?.innerHTML ?? "";
    setHtml(nextHtml);
    onChangeRef.current?.(nextHtml);
    saveSelection();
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

  function saveSelection() {
    const selection = window.getSelection();
    if (!selection?.rangeCount || !editorRef.current) return;
    const range = selection.getRangeAt(0);
    if (editorRef.current.contains(range.commonAncestorContainer)) {
      savedRangeRef.current = range.cloneRange();
    }
  }

  function restoreSelection() {
    const range = savedRangeRef.current;
    if (!range) {
      editorRef.current?.focus();
      return;
    }
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
  }

  async function openImagePicker() {
    saveSelection();
    setImagePickerOpen(true);
    await loadBlogImages();
  }

  async function loadBlogImages() {
    setImagesLoading(true);
    setImageStatus("");
    try {
      const response = await fetch("/api/admin/blog-images", { cache: "no-store" });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "Images could not be loaded.");
      setImages(payload.images ?? []);
      if (!payload.images?.length) setImageStatus("No uploaded blog images yet.");
    } catch (error) {
      setImageStatus(error instanceof Error ? error.message : "Images could not be loaded.");
    } finally {
      setImagesLoading(false);
    }
  }

  async function uploadBlogImage(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/") || file.type === "image/svg+xml") {
      window.alert("Please choose a PNG, JPG, GIF, or WebP image.");
      return;
    }

    setImageUploading(true);
    setImageStatus("");
    try {
      const uploadFile = await prepareImageForUpload(file);
      if (uploadFile.size > 4 * 1024 * 1024) {
        throw new Error("Please choose a smaller image. Blog image uploads must be under 4 MB.");
      }
      const formData = new FormData();
      formData.set("file", uploadFile);
      const response = await fetch("/api/admin/blog-images/upload", {
        method: "POST",
        body: formData
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "Image could not be uploaded.");
      const image = payload.image as BlogImage;
      setImages((current) => [image, ...current.filter((item) => item.url !== image.url)]);
      insertBlogImage(image.url, file.name.replace(/\.[^.]+$/, ""));
      setImagePickerOpen(false);
    } catch (error) {
      setImageStatus(error instanceof Error ? error.message : "This image could not be uploaded.");
    } finally {
      setImageUploading(false);
      if (imageInputRef.current) imageInputRef.current.value = "";
    }
  }

  function insertBlogImage(url: string, fallbackAlt = "") {
    const alt = window.prompt("Add alt text for this image", fallbackAlt) ?? "";
    restoreSelection();
    document.execCommand("insertHTML", false, `<img src="${escapeAttribute(url)}" alt="${escapeAttribute(alt)}">`);
    syncHtml();
  }

  return (
    <div className="grid gap-2">
      <input type="hidden" name={name} value={html} maxLength={maxLength} />
      {allowImageUpload ? (
        <input
          ref={imageInputRef}
          type="file"
          accept="image/png,image/jpeg,image/gif,image/webp"
          className="hidden"
          onChange={(event) => void uploadBlogImage(event.target.files?.[0])}
        />
      ) : null}
      {label ? <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">{label}</p> : null}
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
        {allowImageUpload ? (
          <ToolbarButton label="Choose uploaded image" onClick={() => void openImagePicker()}>
            <Upload size={16} />
            <ImageIcon size={16} />
          </ToolbarButton>
        ) : null}
        <ToolbarButton label="Clear formatting" onClick={() => runCommand("removeFormat")}>
          <RemoveFormatting size={16} />
        </ToolbarButton>
      </div>
      <div
        ref={editorRef}
        contentEditable
        role="textbox"
        aria-multiline="true"
        aria-label={label}
        onInput={syncHtml}
        onBlur={syncHtml}
        onKeyUp={saveSelection}
        onMouseUp={saveSelection}
        className={`prose-studio ${minHeight} border-2 border-black bg-white px-4 py-4 text-lg font-medium leading-8 text-black/76 outline-none focus:border-studioBlue [&_img]:my-6 [&_img]:max-w-full`}
        suppressContentEditableWarning
      />
      {imagePickerOpen ? (
        <div className="fixed inset-0 z-[90] bg-black/40 p-4">
          <div className="mx-auto grid max-h-[calc(100vh-2rem)] max-w-4xl overflow-hidden border-2 border-black bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b-2 border-black p-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Blog images</p>
                <h2 className="mt-1 text-2xl font-black">Choose or upload a photo</h2>
              </div>
              <button type="button" onClick={() => setImagePickerOpen(false)} className="border-2 border-black p-2" aria-label="Close image picker">
                <X size={18} />
              </button>
            </div>
            <div className="grid gap-4 overflow-y-auto p-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => imageInputRef.current?.click()}
                  disabled={imageUploading}
                  className="studio-button px-4 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Upload size={16} />
                  {imageUploading ? "Uploading..." : "Upload photo"}
                </button>
                <button type="button" onClick={() => void loadBlogImages()} className="border-2 border-black px-4 py-3 text-sm font-black">
                  Refresh
                </button>
                {imageStatus ? <p className="text-sm font-semibold text-black/60">{imageStatus}</p> : null}
              </div>
              {imagesLoading ? <p className="text-sm font-semibold text-black/60">Loading images...</p> : null}
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {images.map((image) => (
                  <button
                    key={image.pathname}
                    type="button"
                    onClick={() => {
                      insertBlogImage(image.url, image.pathname.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "");
                      setImagePickerOpen(false);
                    }}
                    className="group grid gap-2 border-2 border-black bg-white p-2 text-left transition hover:border-studioBlue"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={image.url} alt="" className="aspect-[4/3] w-full object-cover" />
                    <span className="truncate text-xs font-black text-black/58 group-hover:text-studioBlue">{image.pathname.replace(/^blog\//, "")}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

async function prepareImageForUpload(file: File) {
  if (file.type === "image/gif") return file;

  const image = await loadImage(file);
  const maxWidth = 1600;
  const scale = Math.min(1, maxWidth / image.naturalWidth);
  const width = Math.max(1, Math.round(image.naturalWidth * scale));
  const height = Math.max(1, Math.round(image.naturalHeight * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return file;
  context.drawImage(image, 0, 0, width, height);
  const outputType = file.type === "image/png" ? "image/png" : "image/jpeg";
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, outputType, 0.86));
  if (!blob) return file;
  return new File([blob], file.name, { type: outputType });
}

function loadImage(file: File) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Image failed to load."));
    };
    image.src = url;
  });
}

function escapeAttribute(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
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
