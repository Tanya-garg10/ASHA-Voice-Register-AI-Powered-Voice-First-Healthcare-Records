import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Info,
  SlidersHorizontal,
  Stethoscope,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import { ConfirmationModal } from "../components/ConfirmationModal.tsx";
import { PatientForm } from "../components/PatientForm.tsx";
import { RiskBadge } from "../components/RiskBadge.tsx";
import { StatCard } from "../components/StatCard.tsx";
import type {
  BloodPressureThreshold,
  PatientRecord,
  UILanguage,
} from "../types/patient.ts";
import { exportRecordsToCsv } from "../utils/csvExport.ts";
import { UI_COPY } from "../utils/i18n.ts";
import {
  assessBloodPressureRisk,
  DEFAULT_BP_THRESHOLD,
  formatBloodPressure,
} from "../utils/riskAssessment.ts";
import { formatDisplayDate } from "../utils/validation.ts";

interface SupervisorDashboardProps {
  records: PatientRecord[];
  threshold: BloodPressureThreshold;
  uiLanguage: UILanguage;
  onUpdateThreshold: (next: BloodPressureThreshold) => void;
  onUpdateRecord: (record: PatientRecord) => void;
}

export function SupervisorDashboard({
  records,
  threshold,
  uiLanguage,
  onUpdateThreshold,
  onUpdateRecord,
}: SupervisorDashboardProps) {
  const copy = UI_COPY[uiLanguage];
  const [avatarError, setAvatarError] = useState(false);
  const [statusFilter, setStatusFilter] = useState<"all" | "high" | "pending">("all");
  const [villageFilter, setVillageFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRecord, setSelectedRecord] = useState<PatientRecord | null>(null);

  const [draftSys, setDraftSys] = useState(String(threshold.systolic));
  const [draftDia, setDraftDia] = useState(String(threshold.diastolic));

  const uniquePatients = new Set(
    records.map((r) => r.patientName.trim().toLowerCase()).filter(Boolean)
  ).size;
  const totalVisits = records.length;
  const pendingRecords = records.filter((r) => r.reviewStatus === "pending");
  const highRiskRecords = records.filter(
    (r) => assessBloodPressureRisk(r.bloodPressure, threshold).isHighRisk
  );

  const villages = useMemo(() => {
    const set = new Set(records.map((r) => r.village.trim()).filter((v) => v.length > 0));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [records]);

  const recentSubmissions = records.slice(0, 5);

  const filteredTableRecords = records.filter((record) => {
    const matchesSearch = record.patientName
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
    const matchesVillage =
      villageFilter === "all" ||
      record.village.trim().toLowerCase() === villageFilter.toLowerCase();
    const isHigh = assessBloodPressureRisk(record.bloodPressure, threshold).isHighRisk;
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "high" && isHigh) ||
      (statusFilter === "pending" && record.reviewStatus === "pending");
    return matchesSearch && matchesVillage && matchesStatus;
  });

  const handleApplyThreshold = () => {
    const sys = Number.parseInt(draftSys, 10);
    const dia = Number.parseInt(draftDia, 10);
    if (
      Number.isFinite(sys) &&
      Number.isFinite(dia) &&
      sys >= 100 &&
      sys <= 200 &&
      dia >= 60 &&
      dia <= 130 &&
      sys > dia
    ) {
      onUpdateThreshold({ systolic: sys, diastolic: dia });
    }
  };

  const handleToggleReviewed = (record: PatientRecord) => {
    const nextStatus = record.reviewStatus === "reviewed" ? "pending" : "reviewed";
    const updated: PatientRecord = { ...record, reviewStatus: nextStatus };
    onUpdateRecord(updated);
    if (selectedRecord?.id === record.id) {
      setSelectedRecord(updated);
    }
  };

  return (
    <div className="space-y-8">
      {/* PHC Supervisor Header */}
      <section className="rounded-3xl border border-emerald-950/10 bg-white p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            {!avatarError ? (
              <img
                src="/src/assets/images/phc_supervisor_avatar_1796021254264.jpg"
                alt={copy.supervisorTitle}
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
                className="h-14 w-14 shrink-0 rounded-2xl border border-emerald-950/10 object-cover sm:h-16 sm:w-16"
              />
            ) : (
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800 sm:h-16 sm:w-16">
                <Stethoscope className="h-7 w-7" aria-hidden="true" />
              </div>
            )}

            <div>
              <p className="text-xs font-semibold text-emerald-700">{copy.supervisorEyebrow}</p>
              <h1 className="mt-0.5 font-display text-2xl font-bold text-slate-900">
                {copy.supervisorTitle}
              </h1>
              <p className="mt-0.5 text-sm text-slate-600">{copy.supervisorSubtitle}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2 text-xs text-emerald-950">
              <span className="font-semibold">{copy.demoMarkedTitle}</span>
              <p className="text-emerald-800">{copy.demoMarkedSub}</p>
            </div>
            <button
              type="button"
              onClick={() =>
                exportRecordsToCsv(filteredTableRecords, threshold, "phc-supervisor-export")
              }
              disabled={filteredTableRecords.length === 0}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-45"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{copy.exportCsv}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Supervisor KPI Row */}
      <section aria-label={copy.supervisorTitle}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label={copy.totalPatientsRegistered}
            value={uniquePatients}
            helperText={copy.uniquePatientsSub}
            icon={Users}
          />
          <StatCard
            label={copy.totalVisits}
            value={totalVisits}
            helperText={copy.acrossSubmissionsSub}
            icon={FileText}
            tone="emerald"
          />
          <StatCard
            label={copy.recordsNeedingReview}
            value={pendingRecords.length}
            helperText={copy.pendingSignoffSub}
            icon={Clock}
            onClick={() => setStatusFilter("pending")}
          />
          <StatCard
            label={copy.highBpFlags}
            value={highRiskRecords.length}
            helperText={`${copy.bpShort} ≥ ${threshold.systolic}/${threshold.diastolic} mmHg`}
            icon={AlertTriangle}
            tone={highRiskRecords.length > 0 ? "alert" : "default"}
            onClick={() => setStatusFilter("high")}
          />
        </div>
      </section>

      {/* Configurable Threshold + Recent ASHA Submissions Split */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-emerald-950/10 bg-white p-5 lg:col-span-5">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-slate-900">
              {copy.bpRuleConfigTitle}
            </h2>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{copy.bpRuleConfigDesc}</p>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="thresh-sys" className="block text-xs font-semibold text-slate-600">
                {copy.systolicMmhg}
              </label>
              <input
                id="thresh-sys"
                type="number"
                min={100}
                max={200}
                value={draftSys}
                onChange={(e) => setDraftSys(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-200 px-3 py-2 font-mono text-sm tabular-nums text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="thresh-dia" className="block text-xs font-semibold text-slate-600">
                {copy.diastolicMmhg}
              </label>
              <input
                id="thresh-dia"
                type="number"
                min={60}
                max={130}
                value={draftDia}
                onChange={(e) => setDraftDia(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-200 px-3 py-2 font-mono text-sm tabular-nums text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleApplyThreshold}
              className="min-h-[42px] rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
            >
              {copy.applyRuleBtn}
            </button>
            <button
              type="button"
              onClick={() => {
                setDraftSys(String(DEFAULT_BP_THRESHOLD.systolic));
                setDraftDia(String(DEFAULT_BP_THRESHOLD.diastolic));
                onUpdateThreshold(DEFAULT_BP_THRESHOLD);
              }}
              className="min-h-[42px] rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              {copy.resetRuleBtn}
            </button>
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
            <span>{copy.prototypeDisclaimer}</span>
          </div>
        </div>

        {/* Recent ASHA Submissions */}
        <div className="rounded-2xl border border-emerald-950/10 bg-white p-5 lg:col-span-7">
          <h2 className="font-display text-base font-bold text-slate-900">
            {copy.recentSubmissions}
          </h2>
          <p className="mt-1 text-xs text-slate-500">{copy.recentSubmissionsSub}</p>

          <div className="mt-4 divide-y divide-slate-100">
            {recentSubmissions.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-500">{copy.noSubmissions}</p>
            ) : (
              recentSubmissions.map((item) => {
                const risk = assessBloodPressureRisk(item.bloodPressure, threshold);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedRecord(item)}
                    className="flex w-full min-h-[56px] items-center justify-between gap-4 py-3 text-left transition-colors hover:bg-slate-50/80 px-2 rounded-lg"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-slate-900 truncate">
                        {item.patientName}
                        {item.village ? ` · ${item.village}` : ""}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                        {formatDisplayDate(item.visitDate, uiLanguage)}
                        {" · "}
                        {item.reviewStatus === "pending"
                          ? copy.pendingReviewBadge
                          : copy.reviewedBadge}
                        {item.isDemo ? ` · ${copy.demoDataBadge}` : ""}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p
                        className={`font-mono text-sm font-semibold tabular-nums ${
                          risk.isHighRisk ? "text-red-700" : "text-slate-900"
                        }`}
                      >
                        {item.bloodPressure.systolic === null &&
                        item.bloodPressure.diastolic === null
                          ? copy.noneRecorded
                          : formatBloodPressure(item.bloodPressure)}
                      </p>
                      <RiskBadge
                        bloodPressure={item.bloodPressure}
                        threshold={threshold}
                        uiLanguage={uiLanguage}
                        compact
                      />
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* Supervisor Patient Records Table */}
      <section className="rounded-2xl border border-emerald-950/10 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              {copy.registerTableTitle}
            </h2>
            <p className="text-xs text-slate-500">{copy.registerTableSub}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={copy.searchPatientPlaceholder}
              aria-label={copy.searchPatientPlaceholder}
              className="min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none"
            />
            <select
              value={villageFilter}
              onChange={(e) => setVillageFilter(e.target.value)}
              aria-label={copy.allVillages}
              className="min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
            >
              <option value="all">{copy.allVillages}</option>
              {villages.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as "all" | "high" | "pending")}
              aria-label={copy.allSubmissionsOpt}
              className="min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
            >
              <option value="all">{copy.allSubmissionsOpt}</option>
              <option value="high">{copy.highBpOnlyOpt}</option>
              <option value="pending">{copy.needsReviewOnlyOpt}</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-600">
                <th className="px-5 py-3.5">{copy.colPatient}</th>
                <th className="px-4 py-3.5">{copy.colVillage}</th>
                <th className="px-4 py-3.5">{copy.colVisitDate}</th>
                <th className="px-4 py-3.5 text-right">{copy.colBp}</th>
                <th className="px-4 py-3.5">{copy.colFlag}</th>
                <th className="px-4 py-3.5">{copy.colReview}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTableRecords.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-sm text-slate-500">
                    {copy.noMatchingRecords}
                  </td>
                </tr>
              ) : (
                filteredTableRecords.map((record) => {
                  const risk = assessBloodPressureRisk(record.bloodPressure, threshold);
                  return (
                    <tr
                      key={record.id}
                      onClick={() => setSelectedRecord(record)}
                      className={`cursor-pointer transition-colors hover:bg-emerald-50/40 ${
                        risk.isHighRisk ? "bg-red-50/35" : ""
                      }`}
                    >
                      <td className="px-5 py-3.5 font-semibold text-slate-900">
                        <div>
                          {record.patientName}
                          {record.age !== null ? (
                            <span className="ml-1.5 font-normal text-xs text-slate-500">
                              ({record.age} {copy.yearsShort})
                            </span>
                          ) : null}
                        </div>
                        {record.isDemo && (
                          <div className="text-[11px] font-normal text-slate-500">
                            {copy.demoDataBadge}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-slate-700">{record.village || "—"}</td>
                      <td className="px-4 py-3.5 tabular-nums text-slate-700 whitespace-nowrap">
                        {formatDisplayDate(record.visitDate, uiLanguage)}
                      </td>
                      <td
                        className={`px-4 py-3.5 text-right font-mono font-semibold tabular-nums whitespace-nowrap ${
                          risk.isHighRisk ? "text-red-700" : "text-slate-900"
                        }`}
                      >
                        {record.bloodPressure.systolic !== null &&
                        record.bloodPressure.diastolic !== null
                          ? `${record.bloodPressure.systolic}/${record.bloodPressure.diastolic}`
                          : "—"}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <RiskBadge
                          bloodPressure={record.bloodPressure}
                          threshold={threshold}
                          uiLanguage={uiLanguage}
                          compact
                        />
                      </td>
                      <td
                        className="px-4 py-3.5 whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => handleToggleReviewed(record)}
                          className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg border px-2.5 text-xs font-semibold transition-colors ${
                            record.reviewStatus === "reviewed"
                              ? "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                              : "border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100"
                          }`}
                        >
                          {record.reviewStatus === "reviewed" ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{copy.reviewedBadge}</span>
                            </>
                          ) : (
                            <>
                              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{copy.markReviewedBtn}</span>
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Patient Detail Modal */}
      <ConfirmationModal
        isOpen={Boolean(selectedRecord)}
        title={selectedRecord?.patientName || copy.unnamedPatient}
        description={selectedRecord?.isDemo ? copy.demoRecordDesc : copy.savedRecordDesc}
        onClose={() => setSelectedRecord(null)}
        confirmLabel={
          selectedRecord?.reviewStatus === "reviewed" ? copy.markPendingBtn : copy.markReviewedBtn
        }
        cancelLabel={copy.closeBtn}
        onConfirm={() => selectedRecord && handleToggleReviewed(selectedRecord)}
      >
        {selectedRecord && (
          <PatientForm
            value={selectedRecord}
            onChange={() => {}}
            originalTranscript={selectedRecord.originalTranscript}
            threshold={threshold}
            uiLanguage={uiLanguage}
            readOnly
          />
        )}
      </ConfirmationModal>
    </div>
  );
}
