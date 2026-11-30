import { Eye, Pencil, Trash2 } from "lucide-react";
import type { BloodPressureThreshold, PatientRecord, UILanguage } from "../types/patient.ts";
import { translateClinicalTerm, UI_COPY } from "../utils/i18n.ts";
import {
  assessBloodPressureRisk,
  DEFAULT_BP_THRESHOLD,
  formatBloodPressure,
} from "../utils/riskAssessment.ts";
import { formatDisplayDate } from "../utils/validation.ts";
import { RiskBadge } from "./RiskBadge.tsx";

interface PatientCardProps {
  record: PatientRecord;
  threshold?: BloodPressureThreshold;
  uiLanguage?: UILanguage;
  onView: (record: PatientRecord) => void;
  onEdit?: (record: PatientRecord) => void;
  onDelete?: (record: PatientRecord) => void;
}

export function PatientCard({
  record,
  threshold = DEFAULT_BP_THRESHOLD,
  uiLanguage = "en",
  onView,
  onEdit,
  onDelete,
}: PatientCardProps) {
  const copy = UI_COPY[uiLanguage];
  const risk = assessBloodPressureRisk(record.bloodPressure, threshold);

  return (
    <article
      className={`rounded-2xl border bg-white p-4 sm:p-5 transition-shadow hover:shadow-sm ${
        risk.isHighRisk ? "border-red-200" : "border-emerald-950/10"
      }`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="font-display text-base font-bold text-slate-900">
              {record.patientName || copy.unnamedPatient}
            </h3>
            <RiskBadge
              bloodPressure={record.bloodPressure}
              threshold={threshold}
              uiLanguage={uiLanguage}
              compact
            />
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
            <span className="tabular-nums">{formatDisplayDate(record.visitDate, uiLanguage)}</span>
            {record.age !== null && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {record.age} {copy.yearsShort}
                </span>
              </>
            )}
            {record.village && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  {copy.villagePrefix}: {record.village}
                </span>
              </>
            )}
            {record.pregnancyMonths !== null && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {record.pregnancyMonths} {copy.pregnantShort}
                </span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span
              className={
                record.reviewStatus === "pending"
                  ? "font-medium text-amber-700"
                  : "text-slate-500"
              }
            >
              {record.reviewStatus === "pending"
                ? copy.pendingReviewBadge
                : copy.reviewedBadge}
            </span>
            {record.isDemo && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-slate-500">{copy.demoDataBadge}</span>
              </>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm">
            <div>
              <span className="text-slate-500">{copy.bpShort}: </span>
              <span
                className={`font-mono font-semibold tabular-nums ${
                  risk.isHighRisk ? "text-red-700" : "text-slate-900"
                }`}
              >
                {record.bloodPressure.systolic === null &&
                record.bloodPressure.diastolic === null
                  ? copy.noneRecorded
                  : formatBloodPressure(record.bloodPressure)}
              </span>
            </div>

            {record.symptoms.length > 0 && (
              <div>
                <span className="text-slate-500">{copy.symptomsShort}: </span>
                <span className="text-slate-800">
                  {record.symptoms.map((s) => translateClinicalTerm(s, uiLanguage)).join(", ")}
                </span>
              </div>
            )}

            {(record.servicesProvided.length > 0 || record.vaccinations.length > 0) && (
              <div className="min-w-0">
                <span className="text-slate-500">{copy.careShort}: </span>
                <span className="text-slate-800">
                  {[...record.vaccinations, ...record.servicesProvided]
                    .map((s) => translateClinicalTerm(s, uiLanguage))
                    .join(", ")}
                </span>
              </div>
            )}

            {record.followUpDate && (
              <div>
                <span className="text-slate-500">{copy.followUpShort}: </span>
                <span className="tabular-nums font-medium text-emerald-800">
                  {formatDisplayDate(record.followUpDate, uiLanguage)}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 self-end sm:self-start">
          <button
            type="button"
            onClick={() => onView(record)}
            aria-label={`${copy.viewBtn} ${record.patientName}`}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            <span>{copy.viewBtn}</span>
          </button>

          {onEdit && (
            <button
              type="button"
              onClick={() => onEdit(record)}
              aria-label={`${copy.editRecordBtn} ${record.patientName}`}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white px-3 text-slate-700 transition-colors hover:bg-slate-50"
            >
              <Pencil className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(record)}
              aria-label={`${copy.deleteRecordBtn} ${record.patientName}`}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-red-200 bg-white px-3 text-red-700 transition-colors hover:bg-red-50"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
