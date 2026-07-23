"use client";

import { Plus } from "lucide-react";
import { useMemo, useState, type Dispatch, type SetStateAction } from "react";
import { FormSaveStatus } from "@/components/admin/form-save-status";
import { UndoableDeleteButton } from "@/components/admin/undoable-delete-button";
import type { AdultTuitionOption, FestivalPaymentOption, SchoolTuitionPrice, TuitionPricingConfig } from "@/lib/tuition-pricing";

type Props = {
  config: TuitionPricingConfig;
  action: (formData: FormData) => Promise<void>;
  canSave: boolean;
};

export function TuitionPricingEditor({ config, action, canSave }: Props) {
  const [schoolPrices, setSchoolPrices] = useState<SchoolTuitionPrice[]>(config.schoolPrices);
  const [festivalOptions, setFestivalOptions] = useState<FestivalPaymentOption[]>(config.festivalOptions);
  const [adultOptions, setAdultOptions] = useState<AdultTuitionOption[]>(config.adultOptions);
  const value = useMemo(() => JSON.stringify({ schoolPrices, festivalOptions, adultOptions }), [adultOptions, festivalOptions, schoolPrices]);

  return (
    <form action={action} className="grid min-w-0 gap-10 py-8">
      <input type="hidden" name="config" value={value} />
      <PricingSection
        title="School-age tuition prices"
        description="Each active row becomes a calculator option. Add rows for future terms, days, lesson lengths, and prices."
        onAdd={() =>
          setSchoolPrices((current) => [
            ...current,
            {
              termName: "Fall Term",
              dueDateLabel: "August 15, 2026",
              termStartDate: "2026-08-31",
              termEndDate: "2026-12-17",
              lessonDay: "Monday",
              lessonLength: "30",
              price: 0,
              isActive: true
            }
          ])
        }
      >
        <div className="grid min-w-0 gap-3">
          {schoolPrices.map((row, index) => (
            <div key={index} className="grid min-w-0 gap-3 border-2 border-black/12 p-3 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_110px_110px_100px_auto]">
              <Input label="Term" value={row.termName} onChange={(termName) => updateRow(setSchoolPrices, index, { termName })} />
              <Input label="Due" value={row.dueDateLabel} onChange={(dueDateLabel) => updateRow(setSchoolPrices, index, { dueDateLabel })} />
              <Input label="Start" type="date" value={row.termStartDate} onChange={(termStartDate) => updateRow(setSchoolPrices, index, { termStartDate })} />
              <Input label="End" type="date" value={row.termEndDate} onChange={(termEndDate) => updateRow(setSchoolPrices, index, { termEndDate })} />
              <Input label="Day" value={row.lessonDay} onChange={(lessonDay) => updateRow(setSchoolPrices, index, { lessonDay })} />
              <Input label="Minutes" value={row.lessonLength} onChange={(lessonLength) => updateRow(setSchoolPrices, index, { lessonLength })} />
              <Input label="Price" type="number" value={String(row.price)} onChange={(price) => updateRow(setSchoolPrices, index, { price: Number(price) })} />
              <RowActions
                checked={row.isActive}
                onToggle={(isActive) => updateRow(setSchoolPrices, index, { isActive })}
                onRemove={() => removeRow(setSchoolPrices, index)}
              />
            </div>
          ))}
        </div>
      </PricingSection>

      <PricingSection
        title="Festival payment options"
        description="Each active festival appears in the Festival Payments calculator."
        onAdd={() => setFestivalOptions((current) => [...current, { name: "New festival", fee: 0, sortOrder: current.length + 1, isActive: true }])}
      >
        <div className="grid min-w-0 gap-3">
          {festivalOptions.map((row, index) => (
            <div key={index} className="grid min-w-0 gap-3 border-2 border-black/12 p-3 md:grid-cols-[minmax(0,1fr)_120px_120px_auto]">
              <Input label="Name" value={row.name} onChange={(name) => updateRow(setFestivalOptions, index, { name })} />
              <Input label="Fee" type="number" value={String(row.fee)} onChange={(fee) => updateRow(setFestivalOptions, index, { fee: Number(fee) })} />
              <Input label="Order" type="number" value={String(row.sortOrder)} onChange={(sortOrder) => updateRow(setFestivalOptions, index, { sortOrder: Number(sortOrder) })} />
              <RowActions
                checked={row.isActive}
                onToggle={(isActive) => updateRow(setFestivalOptions, index, { isActive })}
                onRemove={() => removeRow(setFestivalOptions, index)}
              />
            </div>
          ))}
        </div>
      </PricingSection>

      <PricingSection
        title="Adult tuition options"
        description="Set the lesson length, rate per lesson, and allowed number of lessons."
        onAdd={() =>
          setAdultOptions((current) => [
            ...current,
            { label: "New adult option", lessonLength: "45", rate: 0, minLessons: 1, maxLessons: 15, isIntro: false, sortOrder: current.length + 1, isActive: true }
          ])
        }
      >
        <div className="grid min-w-0 gap-3">
          {adultOptions.map((row, index) => (
            <div key={index} className="grid min-w-0 gap-3 border-2 border-black/12 p-3 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_100px_110px_110px_110px_110px_auto]">
              <Input label="Label" value={row.label} onChange={(label) => updateRow(setAdultOptions, index, { label })} />
              <Input label="Minutes" value={row.lessonLength} onChange={(lessonLength) => updateRow(setAdultOptions, index, { lessonLength })} />
              <Input label="Rate" type="number" value={String(row.rate)} onChange={(rate) => updateRow(setAdultOptions, index, { rate: Number(rate) })} />
              <Input label="Min" type="number" value={String(row.minLessons)} onChange={(minLessons) => updateRow(setAdultOptions, index, { minLessons: Number(minLessons) })} />
              <Input label="Max" type="number" value={String(row.maxLessons)} onChange={(maxLessons) => updateRow(setAdultOptions, index, { maxLessons: Number(maxLessons) })} />
              <label className="flex items-end gap-2 pb-3 text-sm font-semibold">
                <input type="checkbox" checked={row.isIntro} onChange={(event) => updateRow(setAdultOptions, index, { isIntro: event.target.checked })} />
                Intro
              </label>
              <RowActions
                checked={row.isActive}
                onToggle={(isActive) => updateRow(setAdultOptions, index, { isActive })}
                onRemove={() => removeRow(setAdultOptions, index)}
              />
            </div>
          ))}
        </div>
      </PricingSection>

      <button disabled={!canSave} className="studio-button w-fit rounded-tr-[30px] px-4 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-50">
        Save tuition pricing
      </button>
      <FormSaveStatus canSave={canSave} saveLabel="Save pricing" />
    </form>
  );
}

function PricingSection({ title, description, onAdd, children }: { title: string; description: string; onAdd: () => void; children: React.ReactNode }) {
  return (
    <section className="min-w-0 border-t-2 border-black/12 pt-6">
      <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-2xl font-black">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm font-semibold leading-6 text-black/58">{description}</p>
        </div>
        <button type="button" onClick={onAdd} className="inline-flex w-fit items-center gap-2 border-2 border-studioBlue px-3 py-2 text-sm font-black text-studioBlue transition hover:bg-studioBlue hover:text-white">
          <Plus size={16} />
          Add row
        </button>
      </div>
      <div className="mt-5 min-w-0">{children}</div>
    </section>
  );
}

function Input({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (value: string) => void; type?: string }) {
  return (
    <label className="grid min-w-0 gap-1 text-xs font-black uppercase tracking-[0.08em] text-black/50">
      {label}
      <input value={value} onChange={(event) => onChange(event.target.value)} type={type} className="min-w-0 border-2 border-black bg-white px-3 py-2 text-sm font-semibold normal-case tracking-normal text-black outline-none focus:border-studioBlue" />
    </label>
  );
}

function RowActions({ checked, onToggle, onRemove }: { checked: boolean; onToggle: (checked: boolean) => void; onRemove: () => void }) {
  return (
    <div className="flex min-w-0 items-end gap-3">
      <label className="flex items-center gap-2 pb-3 text-sm font-semibold">
        <input type="checkbox" checked={checked} onChange={(event) => onToggle(event.target.checked)} />
        Active
      </label>
      <UndoableDeleteButton
        onConfirm={onRemove}
        label=""
        ariaLabel="Remove row"
        pendingMessage="Row will be removed."
        className="mb-1 border-2 border-red-700 p-2 text-red-700 transition hover:bg-red-700 hover:text-white"
      />
    </div>
  );
}

function updateRow<T>(setRows: Dispatch<SetStateAction<T[]>>, index: number, patch: Partial<T>) {
  setRows((current) => current.map((row, rowIndex) => (rowIndex === index ? { ...row, ...patch } : row)));
}

function removeRow<T>(setRows: Dispatch<SetStateAction<T[]>>, index: number) {
  setRows((current) => current.filter((_, rowIndex) => rowIndex !== index));
}
