"use client";

import Image from "next/image";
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

type CalculatorVariant = "school" | "festival" | "adult";

type FestivalReceiptItem = {
  festival: string;
  fee: number;
};

const receiptStudio = {
  name: "Piano Studio of Rene Johnson",
  address: "3800 18th St N, Arlington, VA 22202",
  email: "r@renej.us",
  phone: "(703) 362-4699",
  zelle: "r@renej.us or 703-362-4699"
};

const fallbackTerms: TuitionTerm[] = [
  {
    termName: "Fall Term",
    dueDateLabel: "August 15, 2026",
    lessonRates: { "30": 58, "45": 82, "60": 105 },
    festivalFee: "35",
    lateFee: "20",
    bookFeePreset: "0",
    paymentInstructions: "Payment is due by Zelle. Please include the student name and what the payment is for."
  }
];

const festivalOptions = ["Fall Festival", "Bach/Baroque Festival", "Sonata Festival", "Theory Mastery Day", "Composition Contest"];
const lessonDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const;
const termDateRanges: Record<string, { start: string; end: string }> = {
  "Fall Term": { start: "2026-08-31", end: "2026-12-17" },
  "Winter Term": { start: "2027-01-04", end: "2027-03-30" },
  "Spring Term": { start: "2027-04-01", end: "2027-06-17" },
  "Summer Term": { start: "2027-06-18", end: "2027-08-26" }
};

export function ReceiptCalculator({ terms, variant }: { terms: TuitionTerm[]; variant: CalculatorVariant }) {
  if (variant === "festival") return <FestivalReceiptCalculator terms={terms.length ? terms : fallbackTerms} />;
  return <LessonReceiptCalculator terms={terms.length ? terms : fallbackTerms} variant={variant} />;
}

function LessonReceiptCalculator({ terms, variant }: { terms: TuitionTerm[]; variant: Exclude<CalculatorVariant, "festival"> }) {
  const [termIndex, setTermIndex] = useState(0);
  const [lessonLength, setLessonLength] = useState(variant === "adult" ? "45" : "30");
  const [adultLessonCount, setAdultLessonCount] = useState(8);
  const [lessonDay, setLessonDay] = useState<(typeof lessonDays)[number]>("Monday");
  const [lateFee, setLateFee] = useState(false);
  const [crashCourse, setCrashCourse] = useState("0");
  const [studentName, setStudentName] = useState("");
  const [notes, setNotes] = useState("");

  const term = terms[termIndex] ?? terms[0];
  const lessonCount = variant === "school" ? countLessonsForTerm(term?.termName, lessonDay) : adultLessonCount;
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
      <form className="studio-card-right no-print grid gap-4 p-5">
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
          {variant === "school" ? (
            <label className="grid gap-2 text-sm font-semibold">
              Lesson day
              <select value={lessonDay} onChange={(event) => setLessonDay(event.target.value as (typeof lessonDays)[number])} className="studio-input">
                {lessonDays.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <NumberField label="Number of lessons" value={adultLessonCount} setValue={setAdultLessonCount} min={3} max={24} />
          )}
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
        eyebrow={term ? `${term.termName} · Due ${term.dueDateLabel}` : undefined}
        notes={notes}
        total={totals.total}
      >
        <Line label={`${lessonCount} lessons x ${lessonLength} min @ ${currency.format(totals.rate)}${variant === "school" ? ` · ${lessonDay}` : ""}`} value={totals.lessonTotal} />
        {variant === "school" ? <Line label="Piano Parent Crash Course" value={totals.crashCourseTotal} /> : null}
        <Line label="Late fee" value={totals.late} />
      </ReceiptShell>
    </div>
  );
}

function FestivalReceiptCalculator({ terms }: { terms: TuitionTerm[] }) {
  const [selectedFestival, setSelectedFestival] = useState(festivalOptions[0]);
  const [studentName, setStudentName] = useState("");
  const [studentCount, setStudentCount] = useState(1);
  const [notes, setNotes] = useState("");
  const term = terms[0];
  const fee = Number(term?.festivalFee ?? 0);
  const items: FestivalReceiptItem[] = [{ festival: selectedFestival, fee: fee * studentCount }];
  const total = items.reduce((sum, item) => sum + item.fee, 0);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
      <form className="studio-card-right no-print grid gap-4 p-5">
        <label className="grid gap-2 text-sm font-semibold">
          Student name
          <input value={studentName} onChange={(event) => setStudentName(event.target.value)} className="studio-input" />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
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
          <label className="grid gap-2 text-sm font-semibold">
            Number of students
            <select value={studentCount} onChange={(event) => setStudentCount(Number(event.target.value))} className="studio-input">
              <option value={1}>1 student</option>
              <option value={2}>2 students</option>
            </select>
          </label>
        </div>
        <label className="grid gap-2 text-sm font-semibold">
          Notes
          <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={3} className="studio-input" />
        </label>
      </form>

      <ReceiptShell title="Festival payment receipt" studentName={studentName} eyebrow="Festival registration fees" notes={notes} total={total}>
        {items.map((item) => <Line key={item.festival} label={`${item.festival} x ${studentCount} ${studentCount === 1 ? "student" : "students"}`} value={item.fee} />)}
      </ReceiptShell>
    </div>
  );
}

function ReceiptShell({
  title,
  studentName,
  eyebrow,
  notes,
  total,
  children
}: {
  title: string;
  studentName: string;
  eyebrow?: string;
  notes: string;
  total: number;
  children: React.ReactNode;
}) {
  return (
    <section className="studio-card-right receipt-print-area p-6 print:p-0">
      <div className="flex items-start justify-between gap-6 border-b-2 border-black/12 pb-6">
        <div className="flex items-start gap-4">
          <Image src="/RJLogo.png" alt="Piano Studio of Rene Johnson logo" width={64} height={64} className="h-16 w-16 object-contain" />
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">{receiptStudio.name}</p>
            <p className="mt-2 text-sm font-semibold leading-6 text-black/66">{receiptStudio.address}</p>
            <p className="text-sm font-semibold leading-6 text-black/66">
              {receiptStudio.email} · {receiptStudio.phone}
            </p>
          </div>
        </div>
        <button type="button" onClick={() => window.print()} className="no-print border-2 border-studioBlue p-2 text-studioBlue" aria-label="Print receipt">
          <Printer size={20} />
        </button>
      </div>

      <div className="grid gap-6 border-b-2 border-black/12 py-6 sm:grid-cols-2">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.12em] text-black/48">Receipt for</p>
          <h2 className="mt-2 text-2xl font-black">{studentName || "Student"}</h2>
          {eyebrow ? <p className="mt-1 text-sm font-medium text-black/62">{eyebrow}</p> : null}
        </div>
        <div className="sm:text-right">
          <p className="text-sm font-black uppercase tracking-[0.12em] text-black/48">Payment receipt</p>
          <h3 className="mt-2 text-xl font-black">{title}</h3>
          <p className="mt-1 text-sm font-medium text-black/62">{new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date())}</p>
        </div>
      </div>

      <dl className="mt-8 divide-y-2 divide-black/15 text-sm">{children}</dl>
      <div className="mt-6 flex items-center justify-between bg-studioBlue px-4 py-4 text-white">
        <span className="font-black">Total due</span>
        <span className="text-2xl font-black">{currency.format(total)}</span>
      </div>
      <p className="mt-5 text-sm font-medium leading-6 text-black/70">
        Preferred payment method is Zelle: {receiptStudio.zelle}. Please include the student name and what the payment is for.
      </p>
      {notes ? <p className="mt-4 border-2 border-studioBlue p-3 text-sm font-medium text-black/70">{notes}</p> : null}
    </section>
  );
}

function NumberField({ label, value, setValue, min = 0, max }: { label: string; value: number; setValue: (value: number) => void; min?: number; max?: number }) {
  return (
    <label className="grid gap-2 text-sm font-semibold">
      {label}
      <input type="number" min={min} max={max} value={value} onChange={(event) => setValue(Number(event.target.value))} className="studio-input" />
    </label>
  );
}

function countLessonsForTerm(termName: string | undefined, lessonDay: (typeof lessonDays)[number]) {
  const range = termName ? termDateRanges[termName] : null;
  if (!range) return 0;

  const targetDay = lessonDays.indexOf(lessonDay) + 1;
  const start = new Date(`${range.start}T12:00:00`);
  const end = new Date(`${range.end}T12:00:00`);
  let count = 0;

  for (const date = new Date(start); date <= end; date.setDate(date.getDate() + 1)) {
    if (date.getDay() === targetDay) count += 1;
  }

  return count;
}

function Line({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between gap-4 py-3">
      <dt className="font-medium text-black/68">{label}</dt>
      <dd className="font-black">{currency.format(value)}</dd>
    </div>
  );
}
