export interface BloodPressure {
  systolic: number | null;
  diastolic: number | null;
}

export interface BloodPressureThreshold {
  systolic: number;
  diastolic: number;
}

export type GenderOption = "" | "Female" | "Male" | "Other";
export type ReviewStatus = "pending" | "reviewed";
export type UILanguage = "en" | "hi" | "bho" | "mr" | "bn";

export interface ExtractedPatientData {
  patientName: string;
  age: number | null;
  gender: GenderOption;
  village: string;
  visitDate: string;
  isPregnant: boolean | null;
  pregnancyMonths: number | null;
  bloodPressure: BloodPressure;
  symptoms: string[];
  vaccinations: string[];
  servicesProvided: string[];
  followUpDate: string;
  followUpLabel: string;
  notes: string;
}

export type ExtractionSource = "gemini" | "local-parser" | "manual";

export interface ExtractionResult {
  data: ExtractedPatientData;
  source: ExtractionSource;
  notice?: string;
}

export interface PatientRecord extends ExtractedPatientData {
  id: string;
  originalTranscript: string;
  createdAt: string;
  updatedAt: string;
  extractionSource: ExtractionSource;
  languageCode: string;
  reviewStatus: ReviewStatus;
  isDemo?: boolean;
}

export type AppPage = "dashboard" | "voice" | "records" | "supervisor";

export type LanguageGroup = "primary" | "bihar" | "hindiBelt" | "regional";

export interface SpeechLanguageOption {
  code: string;
  label: string;
  nativeLabel: string;
  group: LanguageGroup;
  status: "validated" | "browser-dependent" | "regional-beta";
  descriptionEn: string;
  descriptionHi: string;
  ttsLang: string;
  recognitionLang?: string;
}
