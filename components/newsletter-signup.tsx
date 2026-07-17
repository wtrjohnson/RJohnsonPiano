"use client";

import { useActionState, useId } from "react";
import { Send } from "lucide-react";
import { submitNewsletterSignup, type NewsletterState } from "@/app/actions/newsletter";

const initialState: NewsletterState = { ok: false, message: "" };

export function NewsletterSignup() {
  const [state, action, pending] = useActionState(submitNewsletterSignup, initialState);
  const id = useId();
  const nameId = `${id}-newsletter-name`;
  const emailId = `${id}-newsletter-email`;

  return (
    <form action={action} className="grid gap-3">
      <label className="sr-only" htmlFor={nameId}>
        Name
      </label>
      <input
        id={nameId}
        name="name"
        type="text"
        placeholder="Name"
        className="border-2 border-white bg-white px-3 py-3 text-sm font-semibold text-black outline-none placeholder:text-black/45 focus:border-black"
      />
      <label className="sr-only" htmlFor={emailId}>
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
        <input
          id={emailId}
          name="email"
          type="email"
          required
          placeholder="Email address"
          className="min-w-0 flex-1 border-2 border-white bg-white px-3 py-3 text-sm font-semibold text-black outline-none placeholder:text-black/45 focus:border-black"
        />
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center gap-2 rounded-tr-[30px] bg-white px-4 py-3 text-sm font-black text-studioBlue transition hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send size={16} />
          {pending ? "Sending" : "Sign Up"}
        </button>
      </div>
      {state.message ? (
        <p className={`border-2 px-3 py-2 text-sm font-semibold ${state.ok ? "border-white text-white" : "border-white text-white"}`}>
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
