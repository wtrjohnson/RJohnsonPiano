"use client";

import { useActionState, useState } from "react";
import { submitLead, type LeadState } from "@/app/actions/lead";

const initialState: LeadState = { ok: false, message: "" };

export function LeadForm() {
  const [state, action, pending] = useActionState(submitLead, initialState);
  const [subject, setSubject] = useState("lessons");

  return (
    <form action={action} className="grid gap-5 py-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="First name" name="firstName" required />
        <Field label="Last name" name="lastName" required />
      </div>
      <Field label="Email" name="email" type="email" required />
      <label className="grid gap-2 text-sm font-semibold">
        Subject
        <select name="subject" className="studio-input" value={subject} onChange={(event) => setSubject(event.target.value)}>
          <option value="lessons">Lessons</option>
          <option value="availability">Availability</option>
          <option value="tuition">Tuition</option>
          <option value="policies">Studio policies</option>
          <option value="events">Studio events</option>
          <option value="blog">Medley Blog</option>
          <option value="other">Other</option>
        </select>
      </label>
      {subject === "other" ? <Field label="Other subject" name="otherSubject" required /> : null}
      <label className="grid gap-2 text-sm font-semibold">
        Message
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
