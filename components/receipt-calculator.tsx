"use client";

import { useMemo, useState } from "react";
import { Printer } from "lucide-react";
import { currency } from "@/lib/format";

type TuitionTerm = {
  termName: string;
  dueDateLabel: string;
  lessonRates: Record<string, number>;
  festivalFee: string | number;
  lateFee: string | number;
  bookFeePreset: string | number;
  paymentInstructions: string;
};

export function ReceiptCalculator({ terms }: { terms: TuitionTerm[] }) {
  const [termIndex, setTermIndex] = useState(0);
  const [lessonLength, setLessonLength] = useState("45");
  const [lessonCount, setLessonCount] = useState(16);
  const [festivalCount, setFestivalCount] = useState(1);
  const [lateFee, setLateFee] = useState(false);
  const [books, setBooks] = useState(Number(terms[0]?.bookFeePreset ?? 0));
  const [credit, setCredit] = useState(0);
  const [studentName, setStudentName] = useState("");
  const [notes, setNotes] = useState("");

  const term = terms[termIndex] ?? terms[0];
  const totals = useMemo(() => {
    const rate = Number(term?.lessonRates?.[lessonLength] ?? 0);
    const lessonTotal = rate * lessonCount;
    const festivalTotal = Number(term?.festivalFee ?? 0) * festivalCount;
    const late = lateFee ? Number(term?.lateFee ?? 0) : 0;
    const total = lessonTotal + festivalTotal + Number(books || 0) + late - Number(credit || 0);
    return { rate, lessonTotal, festivalTotal, late, total };
  }, [books, credit, festivalCount, lateFee, lessonCount, lessonLength, term]);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
      <form className="studio-card no-print grid gap-4 p-5">
        <label className="grid gap-2 text-sm font-semibold">
          Student name
          <input value={studentName} onChange={(event) => setStudentName(event.target.value)} className="studio-input" />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold">
            Term
            <select value={termIndex} onChange={(event) => setTermIndex(Number(event.target.value))} className="studio-input">
              {terms.map((item, index) => (
                <option key={item.termName} value={index}>
                  {item.termName}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Lesson length
            <select value={lessonLength} onChange={(event) => setLessonLength(event.target.value)} className="studio-input">
              <option value="30">30 minutes</option>
              <option value="45">45 minutes</option>
              <option value="60">60 minutes</option>
            </select>
          </label>
          <NumberField label="Number of lessons" value={lessonCount} setValue={setLessonCount} />
          <NumberField label="Festival/event fees" value={festivalCount} setValue={setFestivalCount} />
          <NumberField label="Books/materials" value={books} setValue={setBooks} />
          <NumberField label="Credit/adjustment" value={credit} setValue={setCredit} />
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={lateFee} onChange={(event) => setLateFee(event.target.checked)} />
          Include late fee
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          Notes
          <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={3} className="studio-input" />
        </label>
      </form>

      <section className="studio-card p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Tuition receipt</p>
            <h2 className="mt-2 text-2xl font-black">{studentName || "Student"}</h2>
            <p className="mt-1 text-sm font-medium text-black/62">
              {term?.termName} · Due {term?.dueDateLabel}
            </p>
          </div>
          <button type="button" onClick={() => window.print()} className="no-print border-2 border-studioBlue p-2 text-studioBlue" aria-label="Print receipt">
            <Printer size={20} />
          </button>
        </div>
        <dl className="mt-8 divide-y-2 divide-black/15 text-sm">
          <Line label={`${lessonCount} lessons × ${lessonLength} min @ ${currency.format(totals.rate)}`} value={totals.lessonTotal} />
          <Line label={`${festivalCount} festival/event fee(s)`} value={totals.festivalTotal} />
          <Line label="Books/materials" value={books} />
          <Line label="Late fee" value={totals.late} />
          <Line label="Credit/adjustment" value={-credit} />
        </dl>
        <div className="mt-6 flex items-center justify-between bg-studioBlue px-4 py-4 text-white">
          <span className="font-black">Total due</span>
          <span className="text-2xl font-black">{currency.format(totals.total)}</span>
        </div>
        <p className="mt-5 text-sm font-medium leading-6 text-black/70">{term?.paymentInstructions}</p>
        {notes ? <p className="mt-4 border-2 border-studioBlue p-3 text-sm font-medium text-black/70">{notes}</p> : null}
      </section>
    </div>
  );
}

function NumberField({
  label,
  value,
  setValue
}: {
  label: string;
  value: number;
  setValue: (value: number) => void;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold">
      {label}
      <input
        type="number"
        min="0"
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
        className="studio-input"
      />
    </label>
  );
}

function Line({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between gap-4 py-3">
      <dt className="font-medium text-black/68">{label}</dt>
      <dd className="font-black">{currency.format(value)}</dd>
    </div>
  );
}
