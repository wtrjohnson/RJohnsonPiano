"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Printer } from "lucide-react";
import { currency } from "@/lib/format";
import { defaultTuitionPricingConfig, type FestivalPaymentOption, type SchoolTuitionPrice, type TuitionPricingConfig } from "@/lib/tuition-pricing";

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
  address: "3800 18th St N, Arlington, VA 22207",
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

export function ReceiptCalculator({
  terms,
  variant,
  pricingConfig = defaultTuitionPricingConfig
}: {
  terms: TuitionTerm[];
  variant: CalculatorVariant;
  pricingConfig?: TuitionPricingConfig;
}) {
  if (variant === "festival") return <FestivalReceiptCalculator options={activeFestivalOptions(pricingConfig)} />;
  return <LessonReceiptCalculator terms={terms.length ? terms : fallbackTerms} variant={variant} pricingConfig={pricingConfig} />;
}

function LessonReceiptCalculator({
  terms,
  variant,
  pricingConfig
}: {
  terms: TuitionTerm[];
  variant: Exclude<CalculatorVariant, "festival">;
  pricingConfig: TuitionPricingConfig;
}) {
  const schoolPrices = activeSchoolPrices(pricingConfig);
  const adultOptions = activeAdultOptions(pricingConfig);
  const schoolTerms = uniqueValues(schoolPrices.map((price) => price.termName));
  const [termIndex, setTermIndex] = useState(0);
  const [selectedSchoolTerm, setSelectedSchoolTerm] = useState(schoolTerms[0] ?? "Fall Term");
  const selectedTermRows = schoolPrices.filter((price) => price.termName === selectedSchoolTerm);
  const lessonLengths = uniqueValues(selectedTermRows.map((price) => price.lessonLength));
  const [lessonLength, setLessonLength] = useState(variant === "adult" ? adultOptions[0]?.lessonLength ?? "45" : lessonLengths[0] ?? "30");
  const selectedLengthRows = selectedTermRows.filter((price) => price.lessonLength === lessonLength);
  const lessonDays = uniqueValues(selectedLengthRows.map((price) => price.lessonDay));
  const [adultOptionIndex, setAdultOptionIndex] = useState(0);
  const adultOption = adultOptions[adultOptionIndex] ?? adultOptions[0];
  const [adultLessonCount, setAdultLessonCount] = useState(adultOption?.minLessons ?? 1);
  const [lessonDay, setLessonDay] = useState(lessonDays[0] ?? "Monday");
  const [lateFee, setLateFee] = useState(false);
  const [crashCourse, setCrashCourse] = useState("0");
  const [studentName, setStudentName] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (variant !== "school") return;
    if (lessonLengths.length && !lessonLengths.includes(lessonLength)) {
      setLessonLength(lessonLengths[0]);
    }
  }, [lessonLength, lessonLengths, variant]);

  useEffect(() => {
    if (variant !== "school") return;
    if (lessonDays.length && !lessonDays.includes(lessonDay)) {
      setLessonDay(lessonDays[0]);
    }
  }, [lessonDay, lessonDays, variant]);

  const legacyTerm = terms[termIndex] ?? terms[0];
  const term = variant === "school" ? schoolTermForReceipt(selectedSchoolTerm, schoolPrices) : legacyTerm;
  const schoolTuition = getSchoolTuition(schoolPrices, selectedSchoolTerm, lessonLength, lessonDay);
  const adultRate = adultOption?.rate ?? 0;
  const effectiveAdultLessonCount = adultOption?.isIntro ? 1 : adultLessonCount;
  const totals = useMemo(() => {
    const rate = variant === "adult" ? adultRate : 0;
    const lessonTotal = variant === "school" ? schoolTuition ?? 0 : rate * effectiveAdultLessonCount;
    const late = lateFee ? Number(term?.lateFee ?? 0) : 0;
    const crashCourseTotal = variant === "school" ? Number(crashCourse) : 0;
    const total = lessonTotal + late + crashCourseTotal;
    return { rate, lessonTotal, late, crashCourseTotal, total };
  }, [adultRate, crashCourse, effectiveAdultLessonCount, lateFee, schoolTuition, term, variant]);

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
            <select
              value={variant === "school" ? selectedSchoolTerm : String(termIndex)}
              onChange={(event) => (variant === "school" ? setSelectedSchoolTerm(event.target.value) : setTermIndex(Number(event.target.value)))}
              className="studio-input"
            >
              {(variant === "school" ? schoolTerms : terms.map((item, index) => String(index))).map((item, index) => (
                <option key={item} value={item}>
                  {variant === "school" ? item : terms[index]?.termName}
                </option>
              ))}
            </select>
          </label>
          {variant === "adult" ? (
            <label className="grid gap-2 text-sm font-semibold">
              Lesson option
              <select
                value={adultOptionIndex}
                onChange={(event) => {
                  const nextIndex = Number(event.target.value);
                  setAdultOptionIndex(nextIndex);
                  setLessonLength(adultOptions[nextIndex]?.lessonLength ?? "45");
                  setAdultLessonCount(adultOptions[nextIndex]?.minLessons ?? 1);
                }}
                className="studio-input"
              >
                {adultOptions.map((option, index) => (
                  <option key={option.label} value={index}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <label className="grid gap-2 text-sm font-semibold">
              Lesson length
              <select value={lessonLength} onChange={(event) => setLessonLength(event.target.value)} className="studio-input">
                {lessonLengths.map((length) => (
                  <option key={length} value={length}>
                    {length} minutes
                  </option>
                ))}
              </select>
            </label>
          )}
          {variant === "school" ? (
            <label className="grid gap-2 text-sm font-semibold">
              Lesson day
              <select value={lessonDay} onChange={(event) => setLessonDay(event.target.value)} className="studio-input">
                {lessonDays.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            adultOption?.isIntro ? (
              <p className="rounded-tr-[24px] border-2 border-studioBlue bg-white px-4 py-3 text-sm font-semibold leading-6 text-black/70">
                Single introductory lesson
              </p>
            ) : (
              <NumberField label="Number of lessons" value={adultLessonCount} setValue={setAdultLessonCount} min={adultOption?.minLessons ?? 1} max={adultOption?.maxLessons ?? 15} />
            )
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

      {variant === "school" && schoolTuition === null ? (
        <p className="no-print border-2 border-yellow-700 bg-yellow-50 p-3 text-sm font-semibold leading-6 text-yellow-900">
          Pricing is currently entered for Fall Term 30- and 45-minute school-age lessons on Monday through Thursday.
        </p>
      ) : null}

      <ReceiptShell
        title={variant === "adult" ? "Adult tuition receipt" : "School-age tuition receipt"}
        studentName={studentName}
        eyebrow={term ? `${term.termName} · Due ${term.dueDateLabel}` : undefined}
        notes={notes}
        total={totals.total}
      >
        {variant === "school" ? (
          <Line label={`${selectedSchoolTerm} · ${lessonDay} · ${lessonLength} minutes`} value={totals.lessonTotal} />
        ) : (
          <Line
            label={
              adultOption?.isIntro
                ? `${adultOption.label} @ ${currency.format(totals.rate)}`
                : `${effectiveAdultLessonCount} lessons x ${lessonLength} min @ ${currency.format(totals.rate)}`
            }
            value={totals.lessonTotal}
          />
        )}
        {variant === "school" ? <Line label="Piano Parent Crash Course" value={totals.crashCourseTotal} /> : null}
        <Line label="Late fee" value={totals.late} />
      </ReceiptShell>
    </div>
  );
}

function FestivalReceiptCalculator({ options }: { options: FestivalPaymentOption[] }) {
  const [selectedFestival, setSelectedFestival] = useState(options[0]?.name ?? "");
  const [studentName, setStudentName] = useState("");
  const [studentCount, setStudentCount] = useState(1);
  const [notes, setNotes] = useState("");
  const fee = options.find((option) => option.name === selectedFestival)?.fee ?? 0;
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
              {options.map((festival) => (
                <option key={festival.name} value={festival.name}>
                  {festival.name}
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

function activeSchoolPrices(config: TuitionPricingConfig) {
  return config.schoolPrices
    .filter((price) => price.isActive)
    .map((price) => ({
      ...price,
      termName: price.termName.trim(),
      dueDateLabel: price.dueDateLabel.trim(),
      lessonDay: price.lessonDay.trim(),
      lessonLength: price.lessonLength.trim()
    }));
}

function activeFestivalOptions(config: TuitionPricingConfig) {
  return [...config.festivalOptions].filter((option) => option.isActive).sort((a, b) => a.sortOrder - b.sortOrder);
}

function activeAdultOptions(config: TuitionPricingConfig) {
  return [...config.adultOptions].filter((option) => option.isActive).sort((a, b) => a.sortOrder - b.sortOrder);
}

function getSchoolTuition(rows: SchoolTuitionPrice[], termName: string, lessonLength: string, lessonDay: string) {
  const normalizedTerm = termName.trim();
  const normalizedLength = lessonLength.trim();
  const normalizedDay = lessonDay.trim();
  return rows.find((price) => price.termName === normalizedTerm && price.lessonLength === normalizedLength && price.lessonDay === normalizedDay)?.price ?? null;
}

function schoolTermForReceipt(termName: string, rows: SchoolTuitionPrice[]): TuitionTerm {
  const row = rows.find((price) => price.termName === termName);
  return {
    termName,
    dueDateLabel: row?.dueDateLabel ?? "",
    lessonRates: {},
    festivalFee: "0",
    lateFee: "20",
    bookFeePreset: "0",
    paymentInstructions: "Payment is due by Zelle. Please include the student name and what the payment is for."
  };
}

function uniqueValues(values: string[]) {
  return Array.from(new Set(values.filter(Boolean)));
}

function Line({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between gap-4 py-3">
      <dt className="font-medium text-black/68">{label}</dt>
      <dd className="font-black">{currency.format(value)}</dd>
    </div>
  );
}
