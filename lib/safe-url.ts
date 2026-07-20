export function isSafeHref(value?: string | null) {
  if (!value) return true;
  return /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(value.trim());
}

export function isSafeImageSrc(value?: string | null) {
  if (!value) return true;
  return /^(https?:\/\/|\/(?!\/))/i.test(value.trim());
}

export function safeHref(value?: string | null) {
  const trimmed = value?.trim() ?? "";
  return isSafeHref(trimmed) ? trimmed : "";
}

export function safeImageSrc(value?: string | null) {
  const trimmed = value?.trim() ?? "";
  return isSafeImageSrc(trimmed) ? trimmed : "";
}
