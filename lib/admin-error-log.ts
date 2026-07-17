export type AdminErrorEntry = {
  id: string;
  source: string;
  message: string;
  digest?: string;
  stack?: string;
  createdAt: string;
};

declare global {
  var rjAdminErrorLog: AdminErrorEntry[] | undefined;
}

const maxEntries = 20;

export function recordAdminError(entry: Omit<AdminErrorEntry, "id" | "createdAt">) {
  const nextEntry: AdminErrorEntry = {
    ...entry,
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    createdAt: new Date().toISOString()
  };
  const current = globalThis.rjAdminErrorLog ?? [];
  globalThis.rjAdminErrorLog = [nextEntry, ...current].slice(0, maxEntries);
  return nextEntry;
}

export function getAdminErrors() {
  return globalThis.rjAdminErrorLog ?? [];
}

export function messageFromError(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}
