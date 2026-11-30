import { AlertTriangle, CheckCircle2, MinusCircle } from "lucide-react";
import type { BloodPressure, BloodPressureThreshold, UILanguage } from "../types/patient.ts";
import { UI_COPY } from "../utils/i18n.ts";
import {
  assessBloodPressureRisk,
  DEFAULT_BP_THRESHOLD,
  formatBloodPressure,
} from "../utils/riskAssessment.ts";

interface RiskBadgeProps {
  bloodPressure: BloodPressure;
  threshold?: BloodPressureThreshold;
  uiLanguage?: UILanguage;
  compact?: boolean;
}

export function RiskBadge({
  bloodPressure,
  threshold = DEFAULT_BP_THRESHOLD,
  uiLanguage = "en",
  compact = false,
}: RiskBadgeProps) {
  const copy = UI_COPY[uiLanguage];
  const assessment = assessBloodPressureRisk(bloodPressure, threshold);

  if (!assessment.hasReading) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
        <MinusCircle className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
        <span>{copy.noBpBadge}</span>
      </span>
    );
  }

  if (assessment.isHighRisk) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-semibold text-red-700 ${
          compact ? "text-xs" : "text-sm"
        }`}
      >
        <AlertTriangle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
        <span>{copy.highBpBadge}</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium text-emerald-700 ${
        compact ? "text-xs" : "text-sm"
      }`}
    >
      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
      <span>{copy.normalBpBadge}</span>
    </span>
  );
}

interface RiskAlertBannerProps {
  bloodPressure: BloodPressure;
  threshold?: BloodPressureThreshold;
  uiLanguage?: UILanguage;
}

export function RiskAlertBanner({
  bloodPressure,
  threshold = DEFAULT_BP_THRESHOLD,
  uiLanguage = "en",
}: RiskAlertBannerProps) {
  const copy = UI_COPY[uiLanguage];
  const assessment = assessBloodPressureRisk(bloodPressure, threshold);

  if (!assessment.isHighRisk) {
    return null;
  }

  return (
    <div
      role="alert"
      className="rounded-2xl border border-red-200 bg-red-50/90 p-4 sm:p-5 text-red-950"
    >
      <div className="flex items-start gap-3.5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-base font-bold text-red-900">
              {copy.highBpBannerTitle}
            </h3>
            <span className="font-mono text-sm font-semibold tabular-nums text-red-800">
              {formatBloodPressure(bloodPressure)}
            </span>
          </div>
          <p className="mt-1.5 text-sm font-semibold text-red-900">{copy.highBpAttentionMsg}</p>
          <p className="mt-1 text-sm text-red-900">{copy.highBpActionMsg}</p>
          <p className="mt-1.5 text-xs text-red-800 tabular-nums">
            {copy.prototypeThresholdPrefix}: ≥{threshold.systolic} / ≥{threshold.diastolic} mmHg
          </p>
          <p className="mt-2.5 border-t border-red-200/80 pt-2 text-xs text-red-800/90">
            {copy.prototypeDisclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
