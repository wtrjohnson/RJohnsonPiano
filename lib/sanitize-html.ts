const allowedTags = new Set(["a", "b", "br", "div", "em", "h2", "h3", "i", "img", "li", "ol", "p", "span", "strong", "u", "ul"]);
const voidTags = new Set(["br", "img"]);

export function sanitizeHtml(value?: string | null) {
  if (!value) return "";
  if (!/<\/?[a-z][\s\S]*>/i.test(value)) return collapseOverEscapedEntities(value);

  return value.replace(/<!--[\s\S]*?-->|<![^>]*>|<[^>]*>|[^<]+/g, (token) => {
    if (!token.startsWith("<")) return escapeHtml(token);
    if (/^<!--/.test(token) || /^<!/i.test(token)) return "";

    const closing = token.match(/^<\/\s*([a-z0-9-]+)\s*>$/i);
    if (closing) {
      const tag = closing[1].toLowerCase();
      return allowedTags.has(tag) && !voidTags.has(tag) ? `</${tag}>` : "";
    }

    const opening = token.match(/^<\s*([a-z0-9-]+)([\s\S]*?)\/?\s*>$/i);
    if (!opening) return "";
    const tag = opening[1].toLowerCase();
    if (!allowedTags.has(tag)) return "";

    const attrs = sanitizeAttributes(tag, opening[2] ?? "");
    if (voidTags.has(tag)) return `<${tag}${attrs}>`;
    return `<${tag}${attrs}>`;
  });
}

function sanitizeAttributes(tag: string, rawAttrs: string) {
  const attrs: string[] = [];

  for (const match of rawAttrs.matchAll(/([a-z0-9:-]+)(?:\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/gi)) {
    const name = match[1].toLowerCase();
    const value = match[3] ?? match[4] ?? match[5] ?? "";

    if (tag === "a" && name === "href" && isSafeUrl(value)) {
      attrs.push(`href="${escapeHtmlAttribute(value)}"`);
    }

    if (tag === "a" && name === "target" && value === "_blank") {
      attrs.push('target="_blank"', 'rel="noreferrer noopener"');
    }

    if (tag === "img" && name === "src" && isSafeImageUrl(value)) {
      attrs.push(`src="${escapeHtmlAttribute(value)}"`);
    }

    if (tag === "img" && name === "alt") {
      attrs.push(`alt="${escapeHtmlAttribute(value).slice(0, 180)}"`);
    }
  }

  return attrs.length ? ` ${Array.from(new Set(attrs)).join(" ")}` : "";
}

function isSafeUrl(value: string) {
  const trimmed = value.trim();
  return /^(https?:|mailto:|tel:|\/(?!\/)|#)/i.test(trimmed);
}

function isSafeImageUrl(value: string) {
  const trimmed = value.trim();
  return /^(https?:|\/(?!\/))/i.test(trimmed);
}

// Matches an "&amp;" that is only there because an entity was escaped again,
// e.g. "&amp;nbsp;" or "&amp;amp;amp;". Collapsing these makes saving idempotent
// and repairs text that earlier saves already double-escaped.
const overEscapedEntity = /&amp;(?=(?:amp|nbsp|lt|gt|quot|apos|#39|#\d+|#x[0-9a-f]+);)/gi;

export function collapseOverEscapedEntities(value: string) {
  let current = value;
  let previous: string;
  do {
    previous = current;
    current = current.replace(overEscapedEntity, "&");
  } while (current !== previous);
  return current;
}

function escapeHtml(value: string) {
  return collapseOverEscapedEntities(value)
    // Escape bare ampersands but leave existing entities (&nbsp;, &amp;, &#39; ...) alone.
    .replace(/&(?!(?:[a-z][a-z0-9]*|#\d+|#x[0-9a-f]+);)/gi, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtmlAttribute(value: string) {
  return escapeHtml(value).replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
