"use client";

import { useEffect } from "react";

export default function AdminError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    void fetch("/api/admin/report-error", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        source: "Admin route error",
        message: error.message,
        digest: error.digest,
        stack: error.stack
      })
    });
  }, [error]);

  return (
    <section className="border-2 border-red-700 bg-white p-6">
      <p className="text-sm font-black uppercase tracking-[0.12em] text-red-700">Admin error</p>
      <h1 className="mt-2 text-3xl font-black leading-tight">Something went wrong in the admin area.</h1>
      <p className="mt-4 max-w-2xl font-medium leading-7 text-black/70">
        The error has been sent to the dashboard error log for review.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 border-2 border-black bg-white px-4 py-3 text-sm font-black text-black transition hover:bg-studioBlue hover:text-white"
      >
        Try again
      </button>
    </section>
  );
}
