import type { BloodPressure, BloodPressureThreshold } from "../types/patient.ts";

export const DEFAULT_BP_THRESHOLD: BloodPressureThreshold = {
  systolic: 140,
  diastolic: 90,
};

export const HIGH_BP_ALERT_MESSAGE =
  "Attention: This reading requires timely review by a qualified healthcare professional.";

export const HIGH_BP_SUGGESTED_ACTION =
  "Suggested action: Contact your PHC Supervisor or Medical Officer promptly using your approved local PHC workflow.";

export const PROTOTYPE_RULE_DISCLAIMER =
  "Illustrative prototype flag only — not a medical diagnosis or clinically validated referral protocol. Do not use this prototype to prescribe medication or make autonomous treatment decisions.";

export interface RiskAssessment {
  isHighRisk: boolean;
  hasReading: boolean;
  reason: string | null;
  label: string;
}

export function assessBloodPressureRisk(
  bp: BloodPressure,
  threshold: BloodPressureThreshold = DEFAULT_BP_THRESHOLD
): RiskAssessment {
  const sys = bp.systolic;
  const dia = bp.diastolic;

  if (sys === null && dia === null) {
    return {
      isHighRisk: false,
      hasReading: false,
      reason: null,
      label: "No BP Recorded",
    };
  }

  const sysElevated = sys !== null && sys >= threshold.systolic;
  const diaElevated = dia !== null && dia >= threshold.diastolic;

  if (sysElevated || diaElevated) {
    const triggers: string[] = [];
    if (sysElevated && sys !== null) {
      triggers.push(`Systolic ${sys} ≥ ${threshold.systolic} mmHg`);
    }
    if (diaElevated && dia !== null) {
      triggers.push(`Diastolic ${dia} ≥ ${threshold.diastolic} mmHg`);
    }
    return {
      isHighRisk: true,
      hasReading: true,
      reason: triggers.join(" and "),
      label: "High-BP Flag",
    };
  }

  return {
    isHighRisk: false,
    hasReading: true,
    reason: null,
    label: "Within Threshold",
  };
}

export function formatBloodPressure(bp: BloodPressure): string {
  if (bp.systolic === null && bp.diastolic === null) {
    return "Not recorded";
  }
  const sys = bp.systolic !== null ? String(bp.systolic) : "--";
  const dia = bp.diastolic !== null ? String(bp.diastolic) : "--";
  return `${sys}/${dia} mmHg`;
}
