import type { ExtractedPatientData, ExtractionResult, GenderOption } from "../types/patient.ts";
import { getTodayISODate } from "../utils/validation.ts";
import { parseTranscriptLocally } from "./parserService.ts";

export interface HealthStatus {
  geminiConfigured: boolean;
}

export async function checkServerHealth(): Promise<HealthStatus> {
  try {
    const res = await fetch("/api/health");
    if (!res.ok) return { geminiConfigured: false };
    const data = (await res.json()) as { geminiConfigured?: boolean };
    return { geminiConfigured: Boolean(data.geminiConfigured) };
  } catch {
    return { geminiConfigured: false };
  }
}

function sanitizeStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return Array.from(
    new Set(
      val
        .filter((s): s is string => typeof s === "string" && s.trim().length > 0)
        .map((s) => s.trim())
    )
  );
}

function normalizeGender(val: unknown): GenderOption {
  if (val === "Female" || val === "Male" || val === "Other") return val;
  if (typeof val === "string") {
    const low = val.trim().toLowerCase();
    if (low === "female" || low === "f") return "Female";
    if (low === "male" || low === "m") return "Male";
    if (low === "other") return "Other";
  }
  return "";
}

function sanitizeExtractedData(
  raw: Partial<ExtractedPatientData>,
  fallbackDate: string
): ExtractedPatientData {
  const sys =
    typeof raw.bloodPressure?.systolic === "number" &&
    Number.isFinite(raw.bloodPressure.systolic)
      ? Math.round(raw.bloodPressure.systolic)
      : null;

  const dia =
    typeof raw.bloodPressure?.diastolic === "number" &&
    Number.isFinite(raw.bloodPressure.diastolic)
      ? Math.round(raw.bloodPressure.diastolic)
      : null;

  const age =
    typeof raw.age === "number" && Number.isFinite(raw.age) && raw.age >= 0 && raw.age <= 120
      ? Math.round(raw.age)
      : null;

  const months =
    typeof raw.pregnancyMonths === "number" &&
    Number.isFinite(raw.pregnancyMonths) &&
    raw.pregnancyMonths >= 1 &&
    raw.pregnancyMonths <= 10
      ? Math.round(raw.pregnancyMonths)
      : null;

  const isPregnant =
    typeof raw.isPregnant === "boolean" ? raw.isPregnant : months !== null ? true : null;

  const visitDate =
    typeof raw.visitDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.visitDate)
      ? raw.visitDate
      : fallbackDate;

  const followUpDate =
    typeof raw.followUpDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.followUpDate)
      ? raw.followUpDate
      : "";

  return {
    patientName: typeof raw.patientName === "string" ? raw.patientName.trim() : "",
    age,
    gender: normalizeGender(raw.gender),
    village: typeof raw.village === "string" ? raw.village.trim() : "",
    visitDate,
    isPregnant,
    pregnancyMonths: months,
    bloodPressure: { systolic: sys, diastolic: dia },
    symptoms: sanitizeStringArray(raw.symptoms),
    vaccinations: sanitizeStringArray(raw.vaccinations),
    servicesProvided: sanitizeStringArray(raw.servicesProvided),
    followUpDate,
    followUpLabel: typeof raw.followUpLabel === "string" ? raw.followUpLabel.trim() : "",
    notes: typeof raw.notes === "string" ? raw.notes.trim() : "",
  };
}

export function createEmptyPatientData(): ExtractedPatientData {
  return {
    patientName: "",
    age: null,
    gender: "",
    village: "",
    visitDate: getTodayISODate(),
    isPregnant: null,
    pregnancyMonths: null,
    bloodPressure: { systolic: null, diastolic: null },
    symptoms: [],
    vaccinations: [],
    servicesProvided: [],
    followUpDate: "",
    followUpLabel: "",
    notes: "",
  };
}

export async function extractPatientVisitInfo(
  transcript: string,
  languageCode: string = "hi-IN"
): Promise<ExtractionResult> {
  const today = getTodayISODate();
  const trimmed = transcript.trim();

  if (!trimmed) {
    return {
      data: createEmptyPatientData(),
      source: "manual",
    };
  }

  try {
    const response = await fetch("/api/extract", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        transcript: trimmed,
        visitDate: today,
        language: languageCode,
      }),
    });

    const payload = (await response.json()) as {
      available?: boolean;
      data?: Partial<ExtractedPatientData> | null;
      reason?: string;
      error?: string;
    };

    if (response.ok && payload.available && payload.data) {
      return {
        data: sanitizeExtractedData(payload.data, today),
        source: "gemini",
        notice: "Structured fields extracted with Gemini AI. Please verify before saving.",
      };
    }

    const fallback = parseTranscriptLocally(trimmed, today);
    return {
      data: fallback,
      source: "local-parser",
      notice:
        payload.reason ||
        payload.error ||
        "Gemini AI unavailable. Extracted with the local rule-based Hindi/English parser.",
    };
  } catch {
    const fallback = parseTranscriptLocally(trimmed, today);
    return {
      data: fallback,
      source: "local-parser",
      notice:
        "Server extraction unreachable. Extracted using the local rule-based parser.",
    };
  }
}
