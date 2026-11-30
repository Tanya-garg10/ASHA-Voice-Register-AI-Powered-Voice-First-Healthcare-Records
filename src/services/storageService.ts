import type { BloodPressureThreshold, PatientRecord } from "../types/patient.ts";
import { DEFAULT_BP_THRESHOLD } from "../utils/riskAssessment.ts";
import { addDaysToISODate, getTodayISODate } from "../utils/validation.ts";

const RECORDS_STORAGE_KEY = "asha_voice_register_records_v1";
const THRESHOLD_STORAGE_KEY = "asha_voice_register_bp_threshold_v1";

function offsetDaysISO(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function createIllustrativeDemoRecords(): PatientRecord[] {
  const today = getTodayISODate();
  const yesterday = offsetDaysISO(-1);
  const twoDaysAgo = offsetDaysISO(-2);
  const fourDaysAgo = offsetDaysISO(-4);

  return [
    {
      id: "demo-visit-001",
      patientName: "Kamla Devi",
      age: 27,
      gender: "Female",
      village: "Rampur",
      visitDate: today,
      isPregnant: true,
      pregnancyMonths: 7,
      bloodPressure: { systolic: 152, diastolic: 98 },
      symptoms: ["Swelling", "Headache"],
      vaccinations: [],
      servicesProvided: ["Iron tablets", "Home counseling"],
      followUpDate: addDaysToISODate(today, 2),
      followUpLabel: "2 days later",
      notes: "Swelling in ankles noted during home visit.",
      originalTranscript:
        "Kamla Devi, umar 27 saal, gaon Rampur. Garbhavastha ka saatva mahina hai. BP 152 by 98 hai, sujan aur sir dard hai. Agli jaanch 2 din baad.",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      extractionSource: "local-parser",
      languageCode: "hi-IN",
      reviewStatus: "pending",
      isDemo: true,
    },
    {
      id: "demo-visit-002",
      patientName: "Meena Kumari",
      age: 24,
      gender: "Female",
      village: "Sitapur",
      visitDate: today,
      isPregnant: true,
      pregnancyMonths: 5,
      bloodPressure: { systolic: 118, diastolic: 76 },
      symptoms: [],
      vaccinations: ["TT injection"],
      servicesProvided: ["Iron tablets", "Calcium tablets", "ANC checkup"],
      followUpDate: addDaysToISODate(today, 14),
      followUpLabel: "2 weeks later",
      notes: "",
      originalTranscript:
        "Meena Kumari, umar 24 saal, gaon Sitapur, 5 months pregnant, BP 118/76, iron tablets, calcium and TT injection given.",
      createdAt: new Date(Date.now() - 3600 * 1000 * 2).toISOString(),
      updatedAt: new Date(Date.now() - 3600 * 1000 * 2).toISOString(),
      extractionSource: "local-parser",
      languageCode: "hi-IN",
      reviewStatus: "reviewed",
      isDemo: true,
    },
    {
      id: "demo-visit-003",
      patientName: "Savitri Yadav",
      age: 30,
      gender: "Female",
      village: "Rampur",
      visitDate: yesterday,
      isPregnant: true,
      pregnancyMonths: 8,
      bloodPressure: { systolic: 144, diastolic: 92 },
      symptoms: ["Dizziness"],
      vaccinations: ["Td booster"],
      servicesProvided: ["Folic acid", "Weight check"],
      followUpDate: addDaysToISODate(today, 1),
      followUpLabel: "Tomorrow",
      notes: "Reported mild dizziness in morning.",
      originalTranscript:
        "सावित्री यादव, उम्र 30 साल, गाँव रामपुर, 8 माह गर्भ, रक्तचाप 144 बटा 92, चक्कर आ रहे हैं।",
      createdAt: new Date(Date.now() - 86400 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 86400 * 1000).toISOString(),
      extractionSource: "local-parser",
      languageCode: "hi-IN",
      reviewStatus: "pending",
      isDemo: true,
    },
    {
      id: "demo-visit-004",
      patientName: "Pooja Verma",
      age: 22,
      gender: "Female",
      village: "Chandpur",
      visitDate: twoDaysAgo,
      isPregnant: true,
      pregnancyMonths: 4,
      bloodPressure: { systolic: 112, diastolic: 72 },
      symptoms: [],
      vaccinations: [],
      servicesProvided: ["Iron tablets", "Home counseling"],
      followUpDate: addDaysToISODate(today, 5),
      followUpLabel: "5 days later",
      notes: "",
      originalTranscript: "पूजा वर्मा, उम्र 22 साल, गाँव चांदपुर, 4 महीने गर्भवती, बीपी 112/72, आयरन की गोली और सलाह दी।",
      createdAt: new Date(Date.now() - 86400 * 1000 * 2).toISOString(),
      updatedAt: new Date(Date.now() - 86400 * 1000 * 2).toISOString(),
      extractionSource: "local-parser",
      languageCode: "hi-IN",
      reviewStatus: "reviewed",
      isDemo: true,
    },
    {
      id: "demo-visit-005",
      patientName: "Kamla Devi",
      age: 27,
      gender: "Female",
      village: "Rampur",
      visitDate: fourDaysAgo,
      isPregnant: true,
      pregnancyMonths: 7,
      bloodPressure: { systolic: 136, diastolic: 86 },
      symptoms: ["Weakness"],
      vaccinations: [],
      servicesProvided: ["Calcium tablets", "ANC checkup", "Weight check"],
      followUpDate: "",
      followUpLabel: "",
      notes: "Previous baseline ANC visit.",
      originalTranscript:
        "Kamla Devi, Rampur, 7 months pregnant, BP 136/86, calcium tablets and ANC checkup completed.",
      createdAt: new Date(Date.now() - 86400 * 1000 * 4).toISOString(),
      updatedAt: new Date(Date.now() - 86400 * 1000 * 4).toISOString(),
      extractionSource: "local-parser",
      languageCode: "hi-IN",
      reviewStatus: "reviewed",
      isDemo: true,
    },
  ];
}

function normalizeRecord(raw: Partial<PatientRecord>): PatientRecord {
  const today = getTodayISODate();
  return {
    id: raw.id || `visit-${Date.now()}`,
    patientName: raw.patientName ?? "",
    age: typeof raw.age === "number" ? raw.age : null,
    gender: raw.gender ?? "",
    village: raw.village ?? "",
    visitDate: raw.visitDate || today,
    isPregnant:
      typeof raw.isPregnant === "boolean"
        ? raw.isPregnant
        : typeof raw.pregnancyMonths === "number"
        ? true
        : null,
    pregnancyMonths: typeof raw.pregnancyMonths === "number" ? raw.pregnancyMonths : null,
    bloodPressure: {
      systolic: typeof raw.bloodPressure?.systolic === "number" ? raw.bloodPressure.systolic : null,
      diastolic:
        typeof raw.bloodPressure?.diastolic === "number" ? raw.bloodPressure.diastolic : null,
    },
    symptoms: Array.isArray(raw.symptoms) ? raw.symptoms : [],
    vaccinations: Array.isArray(raw.vaccinations) ? raw.vaccinations : [],
    servicesProvided: Array.isArray(raw.servicesProvided) ? raw.servicesProvided : [],
    followUpDate: raw.followUpDate ?? "",
    followUpLabel: raw.followUpLabel ?? "",
    notes: raw.notes ?? "",
    originalTranscript: raw.originalTranscript ?? "",
    createdAt: raw.createdAt || new Date().toISOString(),
    updatedAt: raw.updatedAt || new Date().toISOString(),
    extractionSource: raw.extractionSource ?? "local-parser",
    languageCode: raw.languageCode ?? "hi-IN",
    reviewStatus: raw.reviewStatus === "reviewed" ? "reviewed" : "pending",
    isDemo: Boolean(raw.isDemo),
  };
}

export function loadRecords(): { records: PatientRecord[]; storageError: string | null } {
  try {
    const raw = localStorage.getItem(RECORDS_STORAGE_KEY);
    if (!raw) {
      const seeded = createIllustrativeDemoRecords();
      localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(seeded));
      return { records: seeded, storageError: null };
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      const seeded = createIllustrativeDemoRecords();
      return { records: seeded, storageError: null };
    }
    return {
      records: parsed.map((item) => normalizeRecord(item as Partial<PatientRecord>)),
      storageError: null,
    };
  } catch {
    return {
      records: createIllustrativeDemoRecords(),
      storageError:
        "Browser LocalStorage is unavailable or restricted. Records may not persist across page refreshes.",
    };
  }
}

export function saveAllRecords(records: PatientRecord[]): string | null {
  try {
    localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(records));
    return null;
  } catch {
    return "Could not write to browser LocalStorage (storage may be full or blocked).";
  }
}

export function addPatientRecord(
  currentRecords: PatientRecord[],
  recordInput: Omit<PatientRecord, "id" | "createdAt" | "updatedAt" | "reviewStatus">
): { records: PatientRecord[]; storageError: string | null } {
  const now = new Date().toISOString();
  const newRecord: PatientRecord = {
    ...recordInput,
    id: `visit-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: now,
    updatedAt: now,
    reviewStatus: "pending",
    isDemo: false,
  };
  const updated = [newRecord, ...currentRecords];
  const storageError = saveAllRecords(updated);
  return { records: updated, storageError };
}

export function updatePatientRecord(
  currentRecords: PatientRecord[],
  updatedRecord: PatientRecord
): { records: PatientRecord[]; storageError: string | null } {
  const next = currentRecords.map((item) =>
    item.id === updatedRecord.id
      ? { ...updatedRecord, updatedAt: new Date().toISOString() }
      : item
  );
  const storageError = saveAllRecords(next);
  return { records: next, storageError };
}

export function deletePatientRecord(
  currentRecords: PatientRecord[],
  recordId: string
): { records: PatientRecord[]; storageError: string | null } {
  const next = currentRecords.filter((item) => item.id !== recordId);
  const storageError = saveAllRecords(next);
  return { records: next, storageError };
}

export function resetToDemoRecords(): { records: PatientRecord[]; storageError: string | null } {
  const seeded = createIllustrativeDemoRecords();
  const storageError = saveAllRecords(seeded);
  return { records: seeded, storageError };
}

export function loadBpThreshold(): BloodPressureThreshold {
  try {
    const raw = localStorage.getItem(THRESHOLD_STORAGE_KEY);
    if (!raw) return DEFAULT_BP_THRESHOLD;
    const parsed = JSON.parse(raw) as Partial<BloodPressureThreshold>;
    if (
      typeof parsed.systolic === "number" &&
      typeof parsed.diastolic === "number" &&
      parsed.systolic >= 100 &&
      parsed.systolic <= 200 &&
      parsed.diastolic >= 60 &&
      parsed.diastolic <= 130
    ) {
      return { systolic: parsed.systolic, diastolic: parsed.diastolic };
    }
    return DEFAULT_BP_THRESHOLD;
  } catch {
    return DEFAULT_BP_THRESHOLD;
  }
}

export function saveBpThreshold(threshold: BloodPressureThreshold): void {
  try {
    localStorage.setItem(THRESHOLD_STORAGE_KEY, JSON.stringify(threshold));
  } catch {
    // Ignore storage write errors
  }
}
