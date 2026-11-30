import { AlertTriangle, CheckCircle2, Languages, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ConfirmationModal } from "./components/ConfirmationModal.tsx";
import { Navbar } from "./components/Navbar.tsx";
import { PatientForm } from "./components/PatientForm.tsx";
import { Dashboard } from "./pages/Dashboard.tsx";
import { PatientRecords } from "./pages/PatientRecords.tsx";
import { SupervisorDashboard } from "./pages/SupervisorDashboard.tsx";
import { VoiceEntry } from "./pages/VoiceEntry.tsx";
import { checkServerHealth } from "./services/geminiService.ts";
import {
  addPatientRecord,
  deletePatientRecord,
  loadBpThreshold,
  loadRecords,
  resetToDemoRecords,
  saveBpThreshold,
  updatePatientRecord,
} from "./services/storageService.ts";
import type {
  AppPage,
  BloodPressureThreshold,
  PatientRecord,
  UILanguage,
} from "./types/patient.ts";
import { UI_COPY, UI_LANGUAGE_OPTIONS } from "./utils/i18n.ts";
import { assessBloodPressureRisk } from "./utils/riskAssessment.ts";

interface ToastNotice {
  id: number;
  title: string;
  message: string;
  tone: "success" | "alert";
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>("dashboard");
  const [uiLanguage, setUiLanguage] = useState<UILanguage>("en");
  const [recordsRiskFilter, setRecordsRiskFilter] = useState<"all" | "high" | "pending">("all");
  const [voiceStartManual, setVoiceStartManual] = useState(false);

  const [initialLoad] = useState(() => loadRecords());
  const [records, setRecords] = useState<PatientRecord[]>(initialLoad.records);
  const [storageError, setStorageError] = useState<string | null>(initialLoad.storageError);
  const [threshold, setThreshold] = useState<BloodPressureThreshold>(() => loadBpThreshold());
  const [geminiConfigured, setGeminiConfigured] = useState(false);

  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [dashboardSelectedRecord, setDashboardSelectedRecord] = useState<PatientRecord | null>(null);

  const copy = UI_COPY[uiLanguage];

  useEffect(() => {
    checkServerHealth().then((health) => {
      setGeminiConfigured(health.geminiConfigured);
    });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 6500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (title: string, message: string, tone: ToastNotice["tone"] = "success") => {
    setToast({ id: Date.now(), title, message, tone });
  };

  const handleNavigate = (
    page: AppPage,
    options?: { riskFilter?: "all" | "high" | "pending"; startManual?: boolean }
  ) => {
    setRecordsRiskFilter(options?.riskFilter ?? "all");
    setVoiceStartManual(Boolean(options?.startManual));
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSaveConfirmedRecord = (
    input: Omit<PatientRecord, "id" | "createdAt" | "updatedAt" | "reviewStatus">
  ) => {
    const result = addPatientRecord(records, input);
    setRecords(result.records);
    setStorageError(result.storageError);

    const risk = assessBloodPressureRisk(input.bloodPressure, threshold);
    if (risk.isHighRisk) {
      showToast(
        copy.toastHighBpTitle,
        `${input.patientName} (${input.bloodPressure.systolic}/${input.bloodPressure.diastolic} mmHg)`,
        "alert"
      );
    } else {
      showToast(copy.toastSavedTitle, `${input.patientName}`, "success");
    }
    handleNavigate("records");
  };

  const handleUpdateRecord = (updated: PatientRecord) => {
    const result = updatePatientRecord(records, updated);
    setRecords(result.records);
    setStorageError(result.storageError);
    showToast(copy.toastUpdatedTitle, updated.patientName, "success");
  };

  const handleDeleteRecord = (recordId: string) => {
    const target = records.find((r) => r.id === recordId);
    const result = deletePatientRecord(records, recordId);
    setRecords(result.records);
    setStorageError(result.storageError);
    showToast(copy.toastDeletedTitle, target?.patientName || "", "success");
  };

  const handleResetDemoData = () => {
    const result = resetToDemoRecords();
    setRecords(result.records);
    setStorageError(result.storageError);
    showToast(copy.toastDemoRestoredTitle, "", "success");
  };

  const handleUpdateThreshold = (nextThreshold: BloodPressureThreshold) => {
    setThreshold(nextThreshold);
    saveBpThreshold(nextThreshold);
    showToast(
      copy.toastThresholdTitle,
      `≥ ${nextThreshold.systolic}/${nextThreshold.diastolic} mmHg`,
      "success"
    );
  };

  const highRiskCount = records.filter(
    (r) => assessBloodPressureRisk(r.bloodPressure, threshold).isHighRisk
  ).length;

  return (
    <div className="min-h-screen bg-[#F6FAF7] pb-20 md:pb-10">
      <Navbar
        currentPage={currentPage}
        onNavigate={(page) => handleNavigate(page)}
        highRiskCount={highRiskCount}
        uiLanguage={uiLanguage}
      />

      {/* Workspace Language & Tagline Utility Strip */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 pt-4 sm:px-6">
        <p className="text-xs text-slate-500">{copy.tagline}</p>

        <div className="flex items-center gap-2 shrink-0">
          <Languages className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
          <label htmlFor="ui-language-select" className="sr-only">
            Interface language
          </label>
          <select
            id="ui-language-select"
            value={uiLanguage}
            onChange={(e) => setUiLanguage(e.target.value as UILanguage)}
            aria-label="Interface language"
            className="min-h-[36px] rounded-lg border border-emerald-950/15 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 shadow-2xs focus:border-emerald-700 focus:outline-none"
          >
            {UI_LANGUAGE_OPTIONS.map((opt) => (
              <option key={opt.code} value={opt.code}>
                {opt.code === "en"
                  ? opt.nativeLabel
                  : `${opt.nativeLabel} (${opt.englishLabel})`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* LocalStorage Error Banner */}
      {storageError && (
        <div className="mx-auto max-w-6xl px-4 pt-3 sm:px-6">
          <div
            role="alert"
            className="flex items-start justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-950"
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
              <span>{storageError}</span>
            </div>
            <button
              type="button"
              onClick={() => setStorageError(null)}
              aria-label={copy.closeBtn}
              className="rounded p-1 hover:bg-black/5"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="mx-auto max-w-6xl px-4 pt-3 sm:px-6">
          <div
            role="status"
            className={`flex items-start justify-between gap-3 rounded-2xl border p-4 shadow-sm ${
              toast.tone === "alert"
                ? "border-red-200 bg-red-50 text-red-950"
                : "border-emerald-200 bg-emerald-50 text-emerald-950"
            }`}
          >
            <div className="flex items-start gap-3">
              {toast.tone === "alert" ? (
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
              ) : (
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
              )}
              <div>
                <p className="text-sm font-bold">{toast.title}</p>
                {toast.message && <p className="mt-0.5 text-xs opacity-90">{toast.message}</p>}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label={copy.closeBtn}
              className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg hover:bg-black/5"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-7">
        {currentPage === "dashboard" && (
          <Dashboard
            records={records}
            threshold={threshold}
            uiLanguage={uiLanguage}
            onNavigate={handleNavigate}
            onSelectRecord={setDashboardSelectedRecord}
          />
        )}

        {currentPage === "voice" && (
          <VoiceEntry
            key={voiceStartManual ? "manual-entry" : "voice-entry"}
            threshold={threshold}
            geminiConfigured={geminiConfigured}
            uiLanguage={uiLanguage}
            startManual={voiceStartManual}
            onSaveConfirmedRecord={handleSaveConfirmedRecord}
            onCancelToDashboard={() => handleNavigate("dashboard")}
          />
        )}

        {currentPage === "records" && (
          <PatientRecords
            key={recordsRiskFilter}
            records={records}
            threshold={threshold}
            uiLanguage={uiLanguage}
            initialRiskFilter={recordsRiskFilter}
            onUpdateRecord={handleUpdateRecord}
            onDeleteRecord={handleDeleteRecord}
            onResetDemoData={handleResetDemoData}
            onNewVisit={() => handleNavigate("voice", { startManual: false })}
          />
        )}

        {currentPage === "supervisor" && (
          <SupervisorDashboard
            records={records}
            threshold={threshold}
            uiLanguage={uiLanguage}
            onUpdateThreshold={handleUpdateThreshold}
            onUpdateRecord={handleUpdateRecord}
          />
        )}
      </main>

      <footer className="mx-auto max-w-6xl px-4 py-6 text-center text-xs text-slate-500 sm:px-6">
        {copy.footerText}
      </footer>

      {/* Quick Detail Modal from Dashboard Recent Visits / Follow-ups */}
      <ConfirmationModal
        isOpen={Boolean(dashboardSelectedRecord)}
        title={dashboardSelectedRecord?.patientName || copy.unnamedPatient}
        description={
          dashboardSelectedRecord?.isDemo ? copy.demoRecordDesc : copy.savedRecordDesc
        }
        onClose={() => setDashboardSelectedRecord(null)}
        confirmLabel={copy.openInRecordsBtn}
        cancelLabel={copy.closeBtn}
        onConfirm={() => {
          setDashboardSelectedRecord(null);
          handleNavigate("records");
        }}
      >
        {dashboardSelectedRecord && (
          <PatientForm
            value={dashboardSelectedRecord}
            onChange={() => {}}
            originalTranscript={dashboardSelectedRecord.originalTranscript}
            threshold={threshold}
            uiLanguage={uiLanguage}
            readOnly
          />
        )}
      </ConfirmationModal>
    </div>
  );
}
