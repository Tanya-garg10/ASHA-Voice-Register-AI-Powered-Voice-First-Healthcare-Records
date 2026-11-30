import { Plus, X } from "lucide-react";
import { useState } from "react";
import type {
  BloodPressureThreshold,
  ExtractedPatientData,
  GenderOption,
  UILanguage,
} from "../types/patient.ts";
import { translateClinicalTerm, UI_COPY } from "../utils/i18n.ts";
import { DEFAULT_BP_THRESHOLD } from "../utils/riskAssessment.ts";
import type { ValidationResult } from "../utils/validation.ts";
import { RiskAlertBanner } from "./RiskBadge.tsx";

const COMMON_SYMPTOMS = [
  "Headache",
  "Swelling",
  "Dizziness",
  "Fever",
  "Weakness",
  "Blurred vision",
  "Vomiting / Nausea",
];

const COMMON_VACCINATIONS = [
  "TT injection",
  "Td booster",
  "BCG vaccine",
  "OPV drops",
  "Pentavalent vaccine",
];

const COMMON_ASHA_SERVICES = [
  "Iron tablets",
  "Folic acid",
  "Calcium tablets",
  "ANC checkup",
  "Weight check",
  "ORS packet",
  "Home counseling",
];

interface PatientFormProps {
  value: ExtractedPatientData;
  onChange: (next: ExtractedPatientData) => void;
  validationErrors?: ValidationResult["errors"];
  originalTranscript?: string;
  threshold?: BloodPressureThreshold;
  uiLanguage?: UILanguage;
  readOnly?: boolean;
}

function MultiChipField({
  label,
  options,
  selected,
  placeholder,
  addBtnLabel,
  noneLabel,
  uiLanguage,
  readOnly,
  onToggle,
  onAddCustom,
}: {
  label: string;
  options: string[];
  selected: string[];
  placeholder: string;
  addBtnLabel: string;
  noneLabel: string;
  uiLanguage: UILanguage;
  readOnly: boolean;
  onToggle: (item: string) => void;
  onAddCustom: (item: string) => void;
}) {
  const [customVal, setCustomVal] = useState("");

  if (readOnly) {
    return (
      <div className="sm:col-span-2">
        <span className="block text-sm font-semibold text-slate-800">{label}</span>
        <p className="mt-1 text-sm text-slate-700">
          {selected.length > 0
            ? selected.map((s) => translateClinicalTerm(s, uiLanguage)).join(", ")
            : noneLabel}
        </p>
      </div>
    );
  }

  const customItems = selected.filter(
    (s) => !options.some((opt) => opt.toLowerCase() === s.toLowerCase())
  );

  return (
    <div className="sm:col-span-2">
      <span className="block text-sm font-semibold text-slate-800">{label}</span>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = selected.some((s) => s.toLowerCase() === opt.toLowerCase());
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onToggle(opt)}
              aria-pressed={active}
              className={`min-h-[40px] rounded-xl border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? "border-emerald-700 bg-emerald-700 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-emerald-600/40 hover:bg-emerald-50/50"
              }`}
            >
              {translateClinicalTerm(opt, uiLanguage)}
            </button>
          );
        })}
        {customItems.map((custom) => (
          <button
            key={custom}
            type="button"
            onClick={() => onToggle(custom)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-emerald-700 bg-emerald-700 px-3.5 py-1.5 text-sm font-medium text-white"
          >
            <span>{translateClinicalTerm(custom, uiLanguage)}</span>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ))}
      </div>

      <div className="mt-2.5 flex gap-2">
        <input
          type="text"
          value={customVal}
          onChange={(e) => setCustomVal(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              if (customVal.trim()) {
                onAddCustom(customVal.trim());
                setCustomVal("");
              }
            }
          }}
          placeholder={placeholder}
          className="min-h-[42px] flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => {
            if (customVal.trim()) {
              onAddCustom(customVal.trim());
              setCustomVal("");
            }
          }}
          disabled={!customVal.trim()}
          className="inline-flex min-h-[42px] items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 disabled:opacity-45"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>{addBtnLabel}</span>
        </button>
      </div>
    </div>
  );
}

export function PatientForm({
  value,
  onChange,
  validationErrors = {},
  originalTranscript,
  threshold = DEFAULT_BP_THRESHOLD,
  uiLanguage = "en",
  readOnly = false,
}: PatientFormProps) {
  const copy = UI_COPY[uiLanguage];

  const toggleListField = (
    field: "symptoms" | "vaccinations" | "servicesProvided",
    item: string
  ) => {
    if (readOnly) return;
    const current = value[field];
    const exists = current.some((s) => s.toLowerCase() === item.toLowerCase());
    const next = exists
      ? current.filter((s) => s.toLowerCase() !== item.toLowerCase())
      : [...current, item];
    onChange({ ...value, [field]: next });
  };

  const addListField = (
    field: "symptoms" | "vaccinations" | "servicesProvided",
    item: string
  ) => {
    if (readOnly) return;
    const current = value[field];
    if (!current.some((s) => s.toLowerCase() === item.toLowerCase())) {
      onChange({ ...value, [field]: [...current, item] });
    }
  };

  return (
    <div className="space-y-5">
      <RiskAlertBanner
        bloodPressure={value.bloodPressure}
        threshold={threshold}
        uiLanguage={uiLanguage}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Patient Name */}
        <div className="sm:col-span-2">
          <label htmlFor="patient-name" className="block text-sm font-semibold text-slate-800">
            {copy.patientNameLabel} <span className="text-red-600">*</span>
          </label>
          <input
            id="patient-name"
            type="text"
            readOnly={readOnly}
            value={value.patientName}
            onChange={(e) => onChange({ ...value, patientName: e.target.value })}
            placeholder={copy.patientNamePlaceholder}
            className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-white px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              validationErrors.patientName
                ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                : "border-slate-200 focus:border-emerald-600 focus:ring-emerald-600/15"
            } ${readOnly ? "bg-slate-50 text-slate-700" : ""}`}
          />
          {validationErrors.patientName && (
            <p className="mt-1 text-xs font-medium text-red-700">{validationErrors.patientName}</p>
          )}
        </div>

        {/* Age */}
        <div>
          <label htmlFor="patient-age" className="block text-sm font-semibold text-slate-800">
            {copy.ageLabel}
          </label>
          <input
            id="patient-age"
            type="number"
            min={0}
            max={120}
            readOnly={readOnly}
            value={value.age ?? ""}
            onChange={(e) => {
              const raw = e.target.value.trim();
              onChange({
                ...value,
                age: raw === "" ? null : Number.parseInt(raw, 10),
              });
            }}
            placeholder={copy.notSpecified}
            className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-white px-4 py-2.5 text-base tabular-nums text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              validationErrors.age
                ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                : "border-slate-200 focus:border-emerald-600 focus:ring-emerald-600/15"
            } ${readOnly ? "bg-slate-50 text-slate-700" : ""}`}
          />
          {validationErrors.age && (
            <p className="mt-1 text-xs font-medium text-red-700">{validationErrors.age}</p>
          )}
        </div>

        {/* Gender */}
        <div>
          <label htmlFor="patient-gender" className="block text-sm font-semibold text-slate-800">
            {copy.genderLabel}
          </label>
          <select
            id="patient-gender"
            disabled={readOnly}
            value={value.gender}
            onChange={(e) => onChange({ ...value, gender: e.target.value as GenderOption })}
            className={`mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-base text-slate-900 focus:border-emerald-600 focus:outline-none ${
              readOnly ? "bg-slate-50 text-slate-700" : ""
            }`}
          >
            <option value="">{copy.notSpecified}</option>
            <option value="Female">{copy.genderFemale}</option>
            <option value="Male">{copy.genderMale}</option>
            <option value="Other">{copy.genderOther}</option>
          </select>
        </div>

        {/* Village / Address */}
        <div>
          <label htmlFor="patient-village" className="block text-sm font-semibold text-slate-800">
            {copy.villageLabel}
          </label>
          <input
            id="patient-village"
            type="text"
            readOnly={readOnly}
            value={value.village}
            onChange={(e) => onChange({ ...value, village: e.target.value })}
            placeholder={copy.villagePlaceholder}
            className={`mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none ${
              readOnly ? "bg-slate-50 text-slate-700" : ""
            }`}
          />
        </div>

        {/* Visit Date */}
        <div>
          <label htmlFor="visit-date" className="block text-sm font-semibold text-slate-800">
            {copy.visitDateLabel} <span className="text-red-600">*</span>
          </label>
          <input
            id="visit-date"
            type="date"
            readOnly={readOnly}
            value={value.visitDate}
            onChange={(e) => onChange({ ...value, visitDate: e.target.value })}
            className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-white px-4 py-2.5 text-base tabular-nums text-slate-900 focus:outline-none focus:ring-2 ${
              validationErrors.visitDate
                ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                : "border-slate-200 focus:border-emerald-600 focus:ring-emerald-600/15"
            } ${readOnly ? "bg-slate-50 text-slate-700" : ""}`}
          />
          {validationErrors.visitDate && (
            <p className="mt-1 text-xs font-medium text-red-700">{validationErrors.visitDate}</p>
          )}
        </div>

        {/* Pregnancy Status */}
        <div>
          <label htmlFor="pregnancy-status" className="block text-sm font-semibold text-slate-800">
            {copy.pregnancyStatusLabel}
          </label>
          <select
            id="pregnancy-status"
            disabled={readOnly}
            value={
              value.isPregnant === null ? "unknown" : value.isPregnant ? "yes" : "no"
            }
            onChange={(e) => {
              const v = e.target.value;
              if (v === "yes") {
                onChange({ ...value, isPregnant: true });
              } else if (v === "no") {
                onChange({ ...value, isPregnant: false, pregnancyMonths: null });
              } else {
                onChange({ ...value, isPregnant: null, pregnancyMonths: null });
              }
            }}
            className={`mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-base text-slate-900 focus:border-emerald-600 focus:outline-none ${
              readOnly ? "bg-slate-50 text-slate-700" : ""
            }`}
          >
            <option value="unknown">{copy.notSpecified}</option>
            <option value="yes">{copy.pregnantYes}</option>
            <option value="no">{copy.pregnantNo}</option>
          </select>
        </div>

        {/* Pregnancy Duration */}
        <div>
          <label htmlFor="pregnancy-months" className="block text-sm font-semibold text-slate-800">
            {copy.pregnancyMonthLabel}
          </label>
          <input
            id="pregnancy-months"
            type="number"
            min={1}
            max={10}
            readOnly={readOnly}
            disabled={value.isPregnant === false}
            value={value.pregnancyMonths ?? ""}
            onChange={(e) => {
              const raw = e.target.value.trim();
              const parsed = raw === "" ? null : Number.parseInt(raw, 10);
              onChange({
                ...value,
                isPregnant: parsed !== null ? true : value.isPregnant,
                pregnancyMonths: parsed,
              });
            }}
            placeholder={copy.pregnancyMonthPlaceholder}
            className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-white px-4 py-2.5 text-base tabular-nums text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              validationErrors.pregnancyMonths
                ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                : "border-slate-200 focus:border-emerald-600 focus:ring-emerald-600/15"
            } ${readOnly ? "bg-slate-50 text-slate-700" : ""}`}
          />
          {validationErrors.pregnancyMonths && (
            <p className="mt-1 text-xs font-medium text-red-700">
              {validationErrors.pregnancyMonths}
            </p>
          )}
        </div>

        {/* Blood Pressure */}
        <div className="sm:col-span-2">
          <span className="block text-sm font-semibold text-slate-800">{copy.bpLabel}</span>
          <div className="mt-1.5 grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="bp-systolic" className="block text-xs text-slate-500">
                {copy.bpSystolicLabel}
              </label>
              <input
                id="bp-systolic"
                type="number"
                min={60}
                max={260}
                readOnly={readOnly}
                value={value.bloodPressure.systolic ?? ""}
                onChange={(e) => {
                  const raw = e.target.value.trim();
                  onChange({
                    ...value,
                    bloodPressure: {
                      ...value.bloodPressure,
                      systolic: raw === "" ? null : Number.parseInt(raw, 10),
                    },
                  });
                }}
                placeholder="120"
                className={`mt-1 min-h-[46px] w-full rounded-xl border bg-white px-4 py-2.5 font-mono text-base tabular-nums text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  validationErrors.bloodPressure
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                    : "border-slate-200 focus:border-emerald-600 focus:ring-emerald-600/15"
                } ${readOnly ? "bg-slate-50 text-slate-700" : ""}`}
              />
            </div>

            <div>
              <label htmlFor="bp-diastolic" className="block text-xs text-slate-500">
                {copy.bpDiastolicLabel}
              </label>
              <input
                id="bp-diastolic"
                type="number"
                min={30}
                max={160}
                readOnly={readOnly}
                value={value.bloodPressure.diastolic ?? ""}
                onChange={(e) => {
                  const raw = e.target.value.trim();
                  onChange({
                    ...value,
                    bloodPressure: {
                      ...value.bloodPressure,
                      diastolic: raw === "" ? null : Number.parseInt(raw, 10),
                    },
                  });
                }}
                placeholder="80"
                className={`mt-1 min-h-[46px] w-full rounded-xl border bg-white px-4 py-2.5 font-mono text-base tabular-nums text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  validationErrors.bloodPressure
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                    : "border-slate-200 focus:border-emerald-600 focus:ring-emerald-600/15"
                } ${readOnly ? "bg-slate-50 text-slate-700" : ""}`}
              />
            </div>
          </div>
          {validationErrors.bloodPressure && (
            <p className="mt-1 text-xs font-medium text-red-700">
              {validationErrors.bloodPressure}
            </p>
          )}
        </div>

        {/* Symptoms */}
        <MultiChipField
          label={copy.symptomsLabel}
          options={COMMON_SYMPTOMS}
          selected={value.symptoms}
          placeholder={copy.addSymptomPlaceholder}
          addBtnLabel={copy.addBtn}
          noneLabel={copy.noneRecorded}
          uiLanguage={uiLanguage}
          readOnly={readOnly}
          onToggle={(item) => toggleListField("symptoms", item)}
          onAddCustom={(item) => addListField("symptoms", item)}
        />

        {/* Vaccination Details */}
        <MultiChipField
          label={copy.vaccinationsLabel}
          options={COMMON_VACCINATIONS}
          selected={value.vaccinations}
          placeholder={copy.addVaccinePlaceholder}
          addBtnLabel={copy.addBtn}
          noneLabel={copy.noneRecorded}
          uiLanguage={uiLanguage}
          readOnly={readOnly}
          onToggle={(item) => toggleListField("vaccinations", item)}
          onAddCustom={(item) => addListField("vaccinations", item)}
        />

        {/* Medicines / Advice */}
        <MultiChipField
          label={copy.servicesLabel}
          options={COMMON_ASHA_SERVICES}
          selected={value.servicesProvided}
          placeholder={copy.addServicePlaceholder}
          addBtnLabel={copy.addBtn}
          noneLabel={copy.noneRecorded}
          uiLanguage={uiLanguage}
          readOnly={readOnly}
          onToggle={(item) => toggleListField("servicesProvided", item)}
          onAddCustom={(item) => addListField("servicesProvided", item)}
        />

        {/* Follow-up Date & Note */}
        <div>
          <label htmlFor="followup-date" className="block text-sm font-semibold text-slate-800">
            {copy.followUpDateLabel}
          </label>
          <input
            id="followup-date"
            type="date"
            readOnly={readOnly}
            value={value.followUpDate}
            onChange={(e) => onChange({ ...value, followUpDate: e.target.value })}
            className={`mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-base tabular-nums text-slate-900 focus:border-emerald-600 focus:outline-none ${
              readOnly ? "bg-slate-50 text-slate-700" : ""
            }`}
          />
          {validationErrors.followUpDate && (
            <p className="mt-1 text-xs font-medium text-red-700">
              {validationErrors.followUpDate}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="followup-label" className="block text-sm font-semibold text-slate-800">
            {copy.followUpNoteLabel}
          </label>
          <input
            id="followup-label"
            type="text"
            readOnly={readOnly}
            value={value.followUpLabel}
            onChange={(e) => onChange({ ...value, followUpLabel: e.target.value })}
            placeholder={copy.followUpNotePlaceholder}
            className={`mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none ${
              readOnly ? "bg-slate-50 text-slate-700" : ""
            }`}
          />
        </div>

        {/* Additional Notes */}
        <div className="sm:col-span-2">
          <label htmlFor="visit-notes" className="block text-sm font-semibold text-slate-800">
            {copy.additionalNotesLabel}
          </label>
          <textarea
            id="visit-notes"
            rows={2}
            readOnly={readOnly}
            value={value.notes}
            onChange={(e) => onChange({ ...value, notes: e.target.value })}
            placeholder={copy.additionalNotesPlaceholder}
            className={`mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none ${
              readOnly ? "bg-slate-50 text-slate-700" : ""
            }`}
          />
        </div>
      </div>

      {/* Original Voice Transcript */}
      {originalTranscript && (
        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5">
          <p className="text-xs font-semibold text-slate-500">{copy.originalTranscriptLabel}</p>
          <p className="mt-1 text-sm text-slate-700">{originalTranscript}</p>
        </div>
      )}
    </div>
  );
}
