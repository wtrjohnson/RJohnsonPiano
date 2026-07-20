"use client";

import { useActionState, useState } from "react";
import { submitLead, type LeadState } from "@/app/actions/lead";

const initialState: LeadState = { ok: false, message: "" };

export function LeadForm() {
  const [state, action, pending] = useActionState(submitLead, initialState);
  const [subject, setSubject] = useState("lessons");

  return (
    <form action={action} className="grid gap-5 py-8">
      <input name="website" type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="First name" name="firstName" required />
        <Field label="Last name" name="lastName" required />
      </div>
      <Field label="Email" name="email" type="email" required />
      <label className="grid gap-2 text-sm font-semibold">
        Subject
        <select name="subject" className="studio-input" value={subject} onChange={(event) => setSubject(event.target.value)}>
          <option value="lessons">Piano Lessons</option>
          <option value="other">Other</option>
        </select>
      </label>
      {subject === "other" ? <Field label="Other subject" name="otherSubject" required /> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold">
          Who are lessons for?
          <select name="studentType" className="studio-input">
            <option value="">Select one</option>
            <option value="Child">Child</option>
            <option value="Adult">Adult</option>
          </select>
        </label>
        <Field label="Child age or adult student" name="childAge" placeholder="Example: age 9, or adult beginner" />
      </div>
      <Field label="How did you hear about Rene?" name="referralSource" />
      <label className="grid gap-2 text-sm font-semibold">
        Do you have a piano or weighted-key keyboard?
        <select name="hasPiano" className="studio-input">
          <option value="">Select one</option>
          <option value="Yes, acoustic piano">Yes, acoustic piano</option>
          <option value="Yes, weighted-key keyboard">Yes, weighted-key keyboard</option>
          <option value="Not yet">Not yet</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-semibold">
        Piano or music experience
        <textarea name="experience" rows={4} className="studio-input" placeholder="Share any previous lessons, instruments, theory, or music background." />
      </label>
      <label className="grid gap-2 text-sm font-semibold">
        What are you hoping to accomplish?
        <textarea name="goals" rows={4} className="studio-input" />
      </label>
      <label className="grid gap-2 text-sm font-semibold">
        Other questions or scheduling notes
        <textarea name="message" rows={7} required className="studio-input" />
      </label>
      {state.message ? (
        <p className={`border-2 px-3 py-2 text-sm font-semibold ${state.ok ? "border-studioBlue text-studioBlue" : "border-red-700 text-red-700"}`}>
          {state.message}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="studio-button w-fit px-5 py-3 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="studio-input"
      />
    </label>
  );
}
