import type { BloodPressureThreshold, PatientRecord } from "../types/patient.ts";
import { assessBloodPressureRisk } from "./riskAssessment.ts";

function escapeCsvCell(value: string | number | boolean | null | undefined): string {
  const str = value === null || value === undefined ? "" : String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportRecordsToCsv(
  records: PatientRecord[],
  threshold: BloodPressureThreshold,
  filenamePrefix = "asha-voice-register"
): void {
  const headers = [
    "Record ID",
    "Patient Name",
    "Age",
    "Gender",
    "Village / Address",
    "Visit Date",
    "Pregnant",
    "Pregnancy Month",
    "Systolic BP",
    "Diastolic BP",
    "High-BP Prototype Flag",
    "Symptoms",
    "Vaccinations",
    "Medicines / Advice",
    "Follow-up Date",
    "Follow-up Note",
    "Review Status",
    "Notes",
    "Original Transcript",
    "Demo Data",
  ];

  const rows = records.map((r) => {
    const risk = assessBloodPressureRisk(r.bloodPressure, threshold);
    return [
      r.id,
      r.patientName,
      r.age ?? "",
      r.gender,
      r.village,
      r.visitDate,
      r.isPregnant === null ? "" : r.isPregnant ? "Yes" : "No",
      r.pregnancyMonths ?? "",
      r.bloodPressure.systolic ?? "",
      r.bloodPressure.diastolic ?? "",
      risk.isHighRisk ? "High-BP Flag" : "Within Threshold",
      r.symptoms.join("; "),
      r.vaccinations.join("; "),
      r.servicesProvided.join("; "),
      r.followUpDate,
      r.followUpLabel,
      r.reviewStatus,
      r.notes,
      r.originalTranscript,
      r.isDemo ? "Demo" : "Recorded",
    ].map(escapeCsvCell);
  });

  const csvContent = "\uFEFF" + [headers.map(escapeCsvCell).join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `${filenamePrefix}-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
