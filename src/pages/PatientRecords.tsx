import { Calendar, Download, History, MapPin, Plus, RotateCcw, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { ConfirmationModal } from "../components/ConfirmationModal.tsx";
import { PatientCard } from "../components/PatientCard.tsx";
import { PatientForm } from "../components/PatientForm.tsx";
import type {
  BloodPressureThreshold,
  ExtractedPatientData,
  PatientRecord,
  UILanguage,
} from "../types/patient.ts";
import { exportRecordsToCsv } from "../utils/csvExport.ts";
import { UI_COPY } from "../utils/i18n.ts";
import { assessBloodPressureRisk, formatBloodPressure } from "../utils/riskAssessment.ts";
import {
  formatDisplayDate,
  getTodayISODate,
  validatePatientData,
  type ValidationResult,
} from "../utils/validation.ts";

interface PatientRecordsProps {
  records: PatientRecord[];
  threshold: BloodPressureThreshold;
  uiLanguage: UILanguage;
  initialRiskFilter?: "all" | "high" | "pending";
  onUpdateRecord: (record: PatientRecord) => void;
  onDeleteRecord: (recordId: string) => void;
  onResetDemoData: () => void;
  onNewVisit: () => void;
}

export function PatientRecords({
  records,
  threshold,
  uiLanguage,
  initialRiskFilter = "all",
  onUpdateRecord,
  onDeleteRecord,
  onResetDemoData,
  onNewVisit,
}: PatientRecordsProps) {
  const copy = UI_COPY[uiLanguage];
  const [searchQuery, setSearchQuery] = useState("");
  const [villageFilter, setVillageFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [riskFilter, setRiskFilter] = useState<"all" | "high" | "normal" | "pending">(
    initialRiskFilter
  );

  const [viewingRecord, setViewingRecord] = useState<PatientRecord | null>(null);
  const [editingRecord, setEditingRecord] = useState<PatientRecord | null>(null);
  const [editDraft, setEditDraft] = useState<ExtractedPatientData | null>(null);
  const [editErrors, setEditErrors] = useState<ValidationResult["errors"]>({});

  const [deletingRecord, setDeletingRecord] = useState<PatientRecord | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const today = getTodayISODate();

  const villages = useMemo(() => {
    const set = new Set(records.map((r) => r.village.trim()).filter((v) => v.length > 0));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [records]);

  const filteredRecords = records.filter((record) => {
    const matchesSearch = record.patientName
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
    const matchesVillage =
      villageFilter === "all" ||
      record.village.trim().toLowerCase() === villageFilter.toLowerCase();
    const matchesDate = !dateFilter || record.visitDate === dateFilter;
    const isHigh = assessBloodPressureRisk(record.bloodPressure, threshold).isHighRisk;
    const matchesRisk =
      riskFilter === "all" ||
      (riskFilter === "high" && isHigh) ||
      (riskFilter === "normal" && !isHigh) ||
      (riskFilter === "pending" && record.reviewStatus === "pending");

    return matchesSearch && matchesVillage && matchesDate && matchesRisk;
  });

  const patientHistory = useMemo(() => {
    if (!viewingRecord) return [];
    const targetName = viewingRecord.patientName.trim().toLowerCase();
    return records
      .filter((r) => r.patientName.trim().toLowerCase() === targetName)
      .sort((a, b) => b.visitDate.localeCompare(a.visitDate));
  }, [records, viewingRecord]);

  const startEditing = (record: PatientRecord) => {
    setViewingRecord(null);
    setEditingRecord(record);
    setEditErrors({});
    setEditDraft({
      patientName: record.patientName,
      age: record.age,
      gender: record.gender,
      village: record.village,
      visitDate: record.visitDate,
      isPregnant: record.isPregnant,
      pregnancyMonths: record.pregnancyMonths,
      bloodPressure: { ...record.bloodPressure },
      symptoms: [...record.symptoms],
      vaccinations: [...record.vaccinations],
      servicesProvided: [...record.servicesProvided],
      followUpDate: record.followUpDate,
      followUpLabel: record.followUpLabel,
      notes: record.notes,
    });
  };

  const handleSaveEdit = () => {
    if (!editingRecord || !editDraft) return;
    const validation = validatePatientData(editDraft, uiLanguage);
    if (!validation.isValid) {
      setEditErrors(validation.errors);
      return;
    }

    onUpdateRecord({
      ...editingRecord,
      ...editDraft,
      patientName: editDraft.patientName.trim(),
      village: editDraft.village.trim(),
      notes: editDraft.notes.trim(),
    });
    setEditingRecord(null);
    setEditDraft(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">{copy.recordsTitle}</h1>
          <p className="mt-1 text-sm text-slate-600">{copy.recordsSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => exportRecordsToCsv(filteredRecords, threshold)}
            disabled={filteredRecords.length === 0}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-45"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.exportCsv}</span>
          </button>
          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.resetDemoBtn}</span>
          </button>
          <button
            type="button"
            onClick={onNewVisit}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{copy.newVisitBtn}</span>
          </button>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="rounded-2xl border border-emerald-950/10 bg-white p-4">
        <div className="grid gap-3 md:grid-cols-12 md:items-center">
          {/* Patient Name Search */}
          <div className="relative md:col-span-4">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={copy.searchPatientPlaceholder}
              aria-label={copy.searchPatientPlaceholder}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none"
            />
          </div>

          {/* Village Filter */}
          <div className="relative md:col-span-3">
            <MapPin
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <select
              value={villageFilter}
              onChange={(e) => setVillageFilter(e.target.value)}
              aria-label={copy.allVillages}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
            >
              <option value="all">{copy.allVillages}</option>
              {villages.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          {/* Date Filter */}
          <div className="flex items-center gap-2 md:col-span-3">
            <div className="relative flex-1">
              <Calendar
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                aria-label={copy.visitDateLabel}
                className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-2 text-sm tabular-nums text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => setDateFilter(dateFilter === today ? "" : today)}
              className={`min-h-[44px] rounded-xl border px-3 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                dateFilter === today
                  ? "border-emerald-700 bg-emerald-700 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {copy.todayBtn}
            </button>
          </div>

          {/* Risk / Review Status Filter */}
          <div className="md:col-span-2">
            <select
              value={riskFilter}
              onChange={(e) =>
                setRiskFilter(e.target.value as "all" | "high" | "normal" | "pending")
              }
              aria-label={copy.allStatuses}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
            >
              <option value="all">{copy.allStatuses}</option>
              <option value="high">{copy.highBpBadge}</option>
              <option value="normal">{copy.normalBpBadge}</option>
              <option value="pending">{copy.pendingReviewBadge}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span className="tabular-nums">
          {copy.showingCountPrefix} {filteredRecords.length} {copy.ofLabel} {records.length}{" "}
          {copy.recordsWord}
        </span>
        {(searchQuery || villageFilter !== "all" || dateFilter || riskFilter !== "all") && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setVillageFilter("all");
              setDateFilter("");
              setRiskFilter("all");
            }}
            className="font-semibold text-emerald-700 hover:underline"
          >
            {copy.clearFilters}
          </button>
        )}
      </div>

      {filteredRecords.length === 0 ? (
        <div className="rounded-2xl border border-emerald-950/10 bg-white p-8 text-center">
          <p className="font-display text-base font-semibold text-slate-900">
            {copy.noMatchingRecords}
          </p>
          <p className="mt-1 text-sm text-slate-500">{copy.noMatchingSub}</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {filteredRecords.map((record) => (
            <PatientCard
              key={record.id}
              record={record}
              threshold={threshold}
              uiLanguage={uiLanguage}
              onView={setViewingRecord}
              onEdit={startEditing}
              onDelete={setDeletingRecord}
            />
          ))}
        </div>
      )}

      {/* View Detail Modal with Patient Visit History */}
      <ConfirmationModal
        isOpen={Boolean(viewingRecord)}
        title={viewingRecord?.patientName || copy.unnamedPatient}
        description={viewingRecord?.isDemo ? copy.demoRecordDesc : copy.savedRecordDesc}
        onClose={() => setViewingRecord(null)}
        confirmLabel={copy.editRecordBtn}
        cancelLabel={copy.closeBtn}
        onConfirm={() => viewingRecord && startEditing(viewingRecord)}
      >
        {viewingRecord && (
          <div className="space-y-6">
            <PatientForm
              value={viewingRecord}
              onChange={() => {}}
              originalTranscript={viewingRecord.originalTranscript}
              threshold={threshold}
              uiLanguage={uiLanguage}
              readOnly
            />

            {/* Patient Visit History */}
            <div className="border-t border-slate-100 pt-4">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <History className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                <span>
                  {copy.visitHistoryTitle} ({patientHistory.length})
                </span>
              </div>
              <div className="mt-2.5 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-slate-50/70">
                {patientHistory.map((visit) => {
                  const isCurrent = visit.id === viewingRecord.id;
                  return (
                    <button
                      key={visit.id}
                      type="button"
                      onClick={() => setViewingRecord(visit)}
                      className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left text-xs transition-colors hover:bg-white ${
                        isCurrent ? "bg-white font-semibold" : ""
                      }`}
                    >
                      <div>
                        <span className="tabular-nums text-slate-900">
                          {formatDisplayDate(visit.visitDate, uiLanguage)}
                        </span>
                        {visit.village && (
                          <span className="text-slate-500"> · {visit.village}</span>
                        )}
                        {isCurrent && (
                          <span className="ml-2 text-emerald-700">{copy.currentlyViewing}</span>
                        )}
                      </div>
                      <span className="font-mono tabular-nums text-slate-800">
                        {formatBloodPressure(visit.bloodPressure)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </ConfirmationModal>

      {/* Edit Record Modal */}
      <ConfirmationModal
        isOpen={Boolean(editingRecord && editDraft)}
        title={`${copy.editRecordTitle}: ${editingRecord?.patientName ?? ""}`}
        onClose={() => {
          setEditingRecord(null);
          setEditDraft(null);
        }}
        confirmLabel={copy.saveChangesBtn}
        cancelLabel={copy.cancelBtn}
        onConfirm={handleSaveEdit}
      >
        {editingRecord && editDraft && (
          <PatientForm
            value={editDraft}
            onChange={(next) => {
              setEditDraft(next);
              setEditErrors({});
            }}
            validationErrors={editErrors}
            originalTranscript={editingRecord.originalTranscript}
            threshold={threshold}
            uiLanguage={uiLanguage}
          />
        )}
      </ConfirmationModal>

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={Boolean(deletingRecord)}
        title={copy.deleteConfirmTitle}
        description={`${copy.deleteConfirmDesc} (${deletingRecord?.patientName || copy.unnamedPatient})`}
        confirmLabel={copy.deleteRecordBtn}
        cancelLabel={copy.keepRecordBtn}
        destructive
        onClose={() => setDeletingRecord(null)}
        onConfirm={() => {
          if (deletingRecord) {
            onDeleteRecord(deletingRecord.id);
            setDeletingRecord(null);
          }
        }}
      />

      {/* Reset Demo Confirmation Modal */}
      <ConfirmationModal
        isOpen={confirmResetOpen}
        title={copy.resetConfirmTitle}
        description={copy.resetConfirmDesc}
        confirmLabel={copy.restoreDemoBtn}
        cancelLabel={copy.cancelBtn}
        onClose={() => setConfirmResetOpen(false)}
        onConfirm={() => {
          onResetDemoData();
          setConfirmResetOpen(false);
        }}
      />
    </div>
  );
}
