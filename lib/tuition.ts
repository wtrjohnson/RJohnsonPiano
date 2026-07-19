import { seedTuitionSettings, studioInfo } from "@/lib/seed-data";

type TuitionTerm = {
  termName: string;
  dueDateLabel: string;
  lessonRates: Record<string, number>;
  festivalFee: string | number;
  lateFee: string | number;
  bookFeePreset: string | number;
  paymentInstructions: string;
};

const requiredTermLabels = [
  ["Fall Term", "August 15, 2026"],
  ["Winter Term", "January 3, 2027"],
  ["Spring Term", "March 20, 2027"],
  ["Summer Term", "May 29, 2027"]
] as const;

export function normalizeTuitionTerms(terms: TuitionTerm[]) {
  const fallbackRates = terms[0]?.lessonRates ?? seedTuitionSettings[0].lessonRates;
  const fallbackFestivalFee = terms[0]?.festivalFee ?? seedTuitionSettings[0].festivalFee;
  const fallbackLateFee = terms[0]?.lateFee ?? "20";
  const fallbackBookFee = terms[0]?.bookFeePreset ?? "0";
  const fallbackPayment = terms[0]?.paymentInstructions ?? `Payment is due by bank transfer. Zelle is preferred; use ${studioInfo.zelle}.`;

  return requiredTermLabels.map(([termName, dueDateLabel]) => {
    const term = terms.find((item) => item.termName.toLowerCase().includes(termName.split(" ")[0].toLowerCase()));
    return {
      termName,
      dueDateLabel,
      lessonRates: term?.lessonRates ?? fallbackRates,
      festivalFee: term?.festivalFee ?? fallbackFestivalFee,
      lateFee: term?.lateFee ?? fallbackLateFee,
      bookFeePreset: term?.bookFeePreset ?? fallbackBookFee,
      paymentInstructions: term?.paymentInstructions ?? fallbackPayment
    };
  });
}
