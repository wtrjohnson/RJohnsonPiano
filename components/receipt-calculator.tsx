"use client";

import { useMemo, useState } from "react";
import { Printer, X } from "lucide-react";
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

type CalculatorVariant = "school" | "festival" | "adult";

const fallbackTerms: TuitionTerm[] = [
  {
    termName: "Fall Term",
    dueDateLabel: "August 15",
    lessonRates: { "30": 58, "45": 82, "60": 105 },
    festivalFee: "35",
    lateFee: "20",
    bookFeePreset: "0",
    paymentInstructions: "Payment is due by Zelle. Please include the student name and what the payment is for."
  }
];

const festivalOptions = ["Fall Festival", "Bach/Baroque Festival", "Sonata Festival", "Piano Ensemble Festival", "Piano Concerto", "Theory Mastery Day"];

export function ReceiptCalculator({ terms, variant }: { terms: TuitionTerm[]; variant: CalculatorVariant }) {
  if (variant === "festival") return <FestivalReceiptCalculator terms={terms.length ? terms : fallbackTerms} />;
  return <LessonReceiptCalculator terms={terms.length ? terms : fallbackTerms} variant={variant} />;
}

function LessonReceiptCalculator({ terms, variant }: { terms: TuitionTerm[]; variant: Exclude<CalculatorVariant, "festival"> }) {
  const [termIndex, setTermIndex] = useState(0);
  const [lessonLength, setLessonLength] = useState(variant === "adult" ? "45" : "30");
  const [lessonCount, setLessonCount] = useState(16);
  const [lateFee, setLateFee] = useState(false);
  const [crashCourse, setCrashCourse] = useState("0");
  const [studentName, setStudentName] = useState("");
  const [notes, setNotes] = useState("");

  const term = terms[termIndex] ?? terms[0];
  const totals = useMemo(() => {
    const rate = Number(term?.lessonRates?.[lessonLength] ?? 0);
    const lessonTotal = rate * lessonCount;
    const late = lateFee ? Number(term?.lateFee ?? 0) : 0;
    const crashCourseTotal = variant === "school" ? Number(crashCourse) : 0;
    const total = lessonTotal + late + crashCourseTotal;
    return { rate, lessonTotal, late, crashCourseTotal, total };
  }, [crashCourse, lateFee, lessonCount, lessonLength, term, variant]);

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
          {variant === "school" ? (
            <label className="grid gap-2 text-sm font-semibold">
              Piano Parent Crash Course
              <select value={crashCourse} onChange={(event) => setCrashCourse(event.target.value)} className="studio-input">
                <option value="0">Not included</option>
                <option value="100">Whole program - $100</option>
                <option value="40">One class - $40</option>
                <option value="80">Two classes - $80</option>
              </select>
            </label>
          ) : null}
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

      <ReceiptShell
        title={variant === "adult" ? "Adult tuition receipt" : "School-age tuition receipt"}
        studentName={studentName}
        term={term}
        notes={notes}
        total={totals.total}
      >
        <Line label={`${lessonCount} lessons x ${lessonLength} min @ ${currency.format(totals.rate)}`} value={totals.lessonTotal} />
        {variant === "school" ? <Line label="Piano Parent Crash Course" value={totals.crashCourseTotal} /> : null}
        <Line label="Late fee" value={totals.late} />
      </ReceiptShell>
    </div>
  );
}

function FestivalReceiptCalculator({ terms }: { terms: TuitionTerm[] }) {
  const [termIndex, setTermIndex] = useState(0);
  const [selectedFestival, setSelectedFestival] = useState(festivalOptions[0]);
  const [studentName, setStudentName] = useState("");
  const [items, setItems] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const term = terms[termIndex] ?? terms[0];
  const fee = Number(term?.festivalFee ?? 0);
  const total = items.length * fee;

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
            Festival
            <select value={selectedFestival} onChange={(event) => setSelectedFestival(event.target.value)} className="studio-input">
              {festivalOptions.map((festival) => (
                <option key={festival} value={festival}>
                  {festival}
                </option>
              ))}
            </select>
          </label>
        </div>
        <button
          type="button"
          onClick={() => setItems((current) => [...current, selectedFestival])}
          className="studio-button w-fit rounded-tr-[30px] px-4 py-3 text-sm"
        >
          Add to receipt
        </button>
        {items.length ? (
          <div className="grid gap-2">
            {items.map((item, index) => (
              <div key={`${item}-${index}`} className="flex items-center justify-between gap-3 border-2 border-black/15 px-3 py-2 text-sm font-semibold">
                <span>{item}</span>
                <button type="button" onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} aria-label={`Remove ${item}`}>
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        ) : null}
        <label className="grid gap-2 text-sm font-semibold">
          Notes
          <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={3} className="studio-input" />
        </label>
      </form>

      <ReceiptShell title="Festival payment receipt" studentName={studentName} term={term} notes={notes} total={total}>
        {items.length ? items.map((item, index) => <Line key={`${item}-${index}`} label={item} value={fee} />) : <Line label="No festivals selected" value={0} />}
      </ReceiptShell>
    </div>
  );
}

function ReceiptShell({
  title,
  studentName,
  term,
  notes,
  total,
  children
}: {
  title: string;
  studentName: string;
  term: TuitionTerm;
  notes: string;
  total: number;
  children: React.ReactNode;
}) {
  return (
    <section className="studio-card p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">{title}</p>
          <h2 className="mt-2 text-2xl font-black">{studentName || "Student"}</h2>
          <p className="mt-1 text-sm font-medium text-black/62">
            {term?.termName} · Due {term?.dueDateLabel}
          </p>
        </div>
        <button type="button" onClick={() => window.print()} className="no-print border-2 border-studioBlue p-2 text-studioBlue" aria-label="Print receipt">
          <Printer size={20} />
        </button>
      </div>
      <dl className="mt-8 divide-y-2 divide-black/15 text-sm">{children}</dl>
      <div className="mt-6 flex items-center justify-between bg-studioBlue px-4 py-4 text-white">
        <span className="font-black">Total due</span>
        <span className="text-2xl font-black">{currency.format(total)}</span>
      </div>
      <p className="mt-5 text-sm font-medium leading-6 text-black/70">{term?.paymentInstructions}</p>
      {notes ? <p className="mt-4 border-2 border-studioBlue p-3 text-sm font-medium text-black/70">{notes}</p> : null}
    </section>
  );
}

function NumberField({ label, value, setValue }: { label: string; value: number; setValue: (value: number) => void }) {
  return (
    <label className="grid gap-2 text-sm font-semibold">
      {label}
      <input type="number" min="0" value={value} onChange={(event) => setValue(Number(event.target.value))} className="studio-input" />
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
