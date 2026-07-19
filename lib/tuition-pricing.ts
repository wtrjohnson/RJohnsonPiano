export type SchoolTuitionPrice = {
  termName: string;
  dueDateLabel: string;
  termStartDate: string;
  termEndDate: string;
  lessonDay: string;
  lessonLength: string;
  price: number;
  isActive: boolean;
};

export type FestivalPaymentOption = {
  name: string;
  fee: number;
  sortOrder: number;
  isActive: boolean;
};

export type AdultTuitionOption = {
  label: string;
  lessonLength: string;
  rate: number;
  minLessons: number;
  maxLessons: number;
  isIntro: boolean;
  sortOrder: number;
  isActive: boolean;
};

export type TuitionPricingConfig = {
  schoolPrices: SchoolTuitionPrice[];
  festivalOptions: FestivalPaymentOption[];
  adultOptions: AdultTuitionOption[];
};

export const defaultTuitionPricingConfig: TuitionPricingConfig = {
  schoolPrices: [
    schoolPrice("Monday", "30", 930),
    schoolPrice("Tuesday", "30", 1053),
    schoolPrice("Wednesday", "30", 991),
    schoolPrice("Thursday", "30", 991),
    schoolPrice("Monday", "45", 1492),
    schoolPrice("Tuesday", "45", 1701),
    schoolPrice("Wednesday", "45", 1596),
    schoolPrice("Thursday", "45", 1596)
  ],
  festivalOptions: [
    { name: "Sonata Festival", fee: 30, sortOrder: 1, isActive: true },
    { name: "Fall Festival", fee: 30, sortOrder: 2, isActive: true },
    { name: "Theory Mastery Day", fee: 30, sortOrder: 3, isActive: true },
    { name: "Bach/Baroque", fee: 35, sortOrder: 4, isActive: true },
    { name: "Composition Competition", fee: 30, sortOrder: 5, isActive: true },
    { name: "Solo recital", fee: 50, sortOrder: 6, isActive: true }
  ],
  adultOptions: [
    { label: "30-minute introductory lesson", lessonLength: "30", rate: 65, minLessons: 1, maxLessons: 1, isIntro: true, sortOrder: 1, isActive: true },
    { label: "45-minute lessons", lessonLength: "45", rate: 102, minLessons: 3, maxLessons: 15, isIntro: false, sortOrder: 2, isActive: true },
    { label: "60-minute lessons", lessonLength: "60", rate: 125, minLessons: 1, maxLessons: 15, isIntro: false, sortOrder: 3, isActive: true }
  ]
};

function schoolPrice(lessonDay: string, lessonLength: string, price: number): SchoolTuitionPrice {
  return {
    termName: "Fall Term",
    dueDateLabel: "August 15, 2026",
    termStartDate: "2026-08-31",
    termEndDate: "2026-12-17",
    lessonDay,
    lessonLength,
    price,
    isActive: true
  };
}

export function parseTuitionPricingConfig(value: string | null | undefined): TuitionPricingConfig {
  if (!value) return defaultTuitionPricingConfig;
  try {
    return normalizeTuitionPricingConfig(JSON.parse(value));
  } catch {
    return defaultTuitionPricingConfig;
  }
}

export function normalizeTuitionPricingConfig(value: unknown): TuitionPricingConfig {
  const config = value as Partial<TuitionPricingConfig>;
  return {
    schoolPrices: Array.isArray(config.schoolPrices) ? config.schoolPrices.map(normalizeSchoolPrice).filter(isPresent) : defaultTuitionPricingConfig.schoolPrices,
    festivalOptions: Array.isArray(config.festivalOptions) ? config.festivalOptions.map(normalizeFestivalOption).filter(isPresent) : defaultTuitionPricingConfig.festivalOptions,
    adultOptions: Array.isArray(config.adultOptions) ? config.adultOptions.map(normalizeAdultOption).filter(isPresent) : defaultTuitionPricingConfig.adultOptions
  };
}

function isPresent<T>(value: T | null): value is T {
  return value !== null;
}

function normalizeSchoolPrice(value: unknown): SchoolTuitionPrice | null {
  const row = value as Partial<SchoolTuitionPrice>;
  if (!row.termName || !row.lessonDay || !row.lessonLength) return null;
  return {
    termName: String(row.termName),
    dueDateLabel: String(row.dueDateLabel ?? ""),
    termStartDate: String(row.termStartDate ?? ""),
    termEndDate: String(row.termEndDate ?? ""),
    lessonDay: String(row.lessonDay),
    lessonLength: String(row.lessonLength),
    price: Number(row.price ?? 0),
    isActive: row.isActive !== false
  };
}

function normalizeFestivalOption(value: unknown): FestivalPaymentOption | null {
  const row = value as Partial<FestivalPaymentOption>;
  if (!row.name) return null;
  return {
    name: String(row.name),
    fee: Number(row.fee ?? 0),
    sortOrder: Number(row.sortOrder ?? 0),
    isActive: row.isActive !== false
  };
}

function normalizeAdultOption(value: unknown): AdultTuitionOption | null {
  const row = value as Partial<AdultTuitionOption>;
  if (!row.label || !row.lessonLength) return null;
  return {
    label: String(row.label),
    lessonLength: String(row.lessonLength),
    rate: Number(row.rate ?? 0),
    minLessons: Number(row.minLessons ?? 1),
    maxLessons: Number(row.maxLessons ?? 1),
    isIntro: row.isIntro === true,
    sortOrder: Number(row.sortOrder ?? 0),
    isActive: row.isActive !== false
  };
}
