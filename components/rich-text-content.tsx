import { containsHtml } from "@/lib/rich-text";

export function RichTextContent({ html, className = "" }: { html?: string | null; className?: string }) {
  const value = html?.trim();
  if (!value) return null;

  if (containsHtml(value)) {
    return <div className={`prose-studio ${className}`} dangerouslySetInnerHTML={{ __html: value }} />;
  }

  return (
    <div className={`prose-studio ${className}`}>
      {value.split(/\n{2,}|\n/).map((paragraph) => (paragraph.trim() ? <p key={paragraph}>{paragraph}</p> : null))}
    </div>
  );
}
