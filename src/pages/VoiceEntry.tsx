import {
  ArrowLeft,
  Check,
  Edit3,
  Info,
  Mic,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useState } from "react";
import { PatientForm } from "../components/PatientForm.tsx";
import { RiskAlertBanner } from "../components/RiskBadge.tsx";
import { VoiceRecorder } from "../components/VoiceRecorder.tsx";
import {
  createEmptyPatientData,
  extractPatientVisitInfo,
} from "../services/geminiService.ts";
import {
  buildHindiConfirmationScript,
  hasHindiSynthesisVoice,
  isSpeechSynthesisSupported,
  speakHindiSummary,
  stopSpeaking,
} from "../services/speechService.ts";
import type {
  BloodPressureThreshold,
  ExtractedPatientData,
  ExtractionSource,
  PatientRecord,
  UILanguage,
} from "../types/patient.ts";
import {
  translateClinicalTerm,
  translateFollowUpLabel,
  translateGender,
  UI_COPY,
} from "../utils/i18n.ts";
import { formatBloodPressure } from "../utils/riskAssessment.ts";
import {
  formatDisplayDate,
  validatePatientData,
  type ValidationResult,
} from "../utils/validation.ts";

interface VoiceEntryProps {
  threshold: BloodPressureThreshold;
  geminiConfigured: boolean;
  uiLanguage: UILanguage;
  startManual?: boolean;
  onSaveConfirmedRecord: (
    record: Omit<PatientRecord, "id" | "createdAt" | "updatedAt" | "reviewStatus">
  ) => void;
  onCancelToDashboard: () => void;
}

type VoiceStep = "capture" | "confirm" | "edit";

export function VoiceEntry({
  threshold,
  geminiConfigured,
  uiLanguage,
  startManual = false,
  onSaveConfirmedRecord,
  onCancelToDashboard,
}: VoiceEntryProps) {
  const copy = UI_COPY[uiLanguage];

  const [step, setStep] = useState<VoiceStep>(startManual ? "edit" : "capture");
  const [transcript, setTranscript] = useState("");
  const [languageCode, setLanguageCode] = useState("hi-IN");
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractionSource, setExtractionSource] = useState<ExtractionSource>(
    startManual ? "manual" : "local-parser"
  );
  const [extractionNotice, setExtractionNotice] = useState<string | null>(null);

  const [formData, setFormData] = useState<ExtractedPatientData>(() =>
    createEmptyPatientData()
  );

  const [validationErrors, setValidationErrors] = useState<ValidationResult["errors"]>({});
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [ttsMessage, setTtsMessage] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const handleExtract = async () => {
    if (!transcript.trim()) return;
    setIsExtracting(true);
    setValidationErrors({});
    setTtsMessage(null);

    try {
      const result = await extractPatientVisitInfo(transcript, languageCode);
      setFormData(result.data);
      setExtractionSource(result.source);
      setExtractionNotice(
        result.source === "gemini"
          ? uiLanguage === "en"
            ? result.notice ?? null
            : uiLanguage === "mr"
            ? "Gemini AI द्वारे तपशील काढले गेले. कृपया जतन करण्यापूर्वी तपासा."
            : uiLanguage === "bn"
            ? "Gemini AI দ্বারা তথ্য বের করা হয়েছে। অনুগ্রহ করে সেভ করার আগে যাচাই করুন।"
            : "Gemini AI द्वारा विवरण निकाले गए। कृपया सेव करने से पहले जांच लें।"
          : uiLanguage === "en"
          ? result.notice ?? null
          : uiLanguage === "mr"
          ? "स्थानिक नियम-आधारित पार्सरद्वारे तपशील काढले गेले. कृपया जतन करण्यापूर्वी तपासा."
          : uiLanguage === "bn"
          ? "স্থানীয় নিয়ম-ভিত্তিক পার্সার দ্বারা তথ্য বের করা হয়েছে। সেভ করার আগে যাচাই করুন।"
          : "स्थानीय नियम-आधारित पार्सर द्वारा विवरण निकाले गए। कृपया सेव करने से पहले जांच लें।"
      );
      setStep("confirm");

      const script = buildHindiConfirmationScript(result.data, uiLanguage);
      if (isSpeechSynthesisSupported()) {
        speakHindiSummary(
          script,
          {
            onStart: () => setIsSpeaking(true),
            onEnd: () => setIsSpeaking(false),
            onError: (reason) => {
              setIsSpeaking(false);
              setTtsMessage(reason);
            },
          },
          uiLanguage
        );
      }
    } finally {
      setIsExtracting(false);
    }
  };

  const handleOpenManualForm = () => {
    stopSpeaking();
    setExtractionSource("manual");
    setExtractionNotice(
      uiLanguage === "en"
        ? "Manual form entry mode — fill available patient fields directly."
        : uiLanguage === "mr"
        ? "मॅन्युअल फॉर्म मोड — उपलब्ध तपशील थेट भरा."
        : uiLanguage === "bn"
        ? "ম্যানুয়াল ফর্ম মোড — রোগীর তথ্য সরাসরি পূরণ করুন।"
        : "मैन्युअल फॉर्म मोड — उपलब्ध विवरण सीधे भरें।"
    );
    setFormData(createEmptyPatientData());
    setValidationErrors({});
    setStep("edit");
  };

  const handleSpeakConfirmation = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }

    const script = buildHindiConfirmationScript(formData, uiLanguage);
    setTtsMessage(null);
    if (!hasHindiSynthesisVoice(uiLanguage) && isSpeechSynthesisSupported()) {
      setTtsMessage(copy.noHindiVoiceWarning);
    }
    speakHindiSummary(
      script,
      {
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
        onError: (reason) => {
          setIsSpeaking(false);
          setTtsMessage(reason);
        },
      },
      uiLanguage
    );
  };

  const handleConfirmAndSave = () => {
    const check = validatePatientData(formData, uiLanguage);
    if (!check.isValid) {
      setValidationErrors(check.errors);
      setStep("edit");
      return;
    }

    stopSpeaking();
    onSaveConfirmedRecord({
      ...formData,
      patientName: formData.patientName.trim(),
      village: formData.village.trim(),
      notes: formData.notes.trim(),
      originalTranscript: transcript.trim(),
      extractionSource,
      languageCode,
    });
  };

  const hindiReadbackPreview = buildHindiConfirmationScript(formData, uiLanguage);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {step === "capture"
              ? copy.voiceEntryTitle
              : step === "confirm"
              ? copy.confirmTitle
              : copy.editTitle}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {step === "capture" ? copy.voiceEntrySubtitle : copy.reviewSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            if (step === "capture") {
              onCancelToDashboard();
            } else {
              setStep("capture");
            }
          }}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{step === "capture" ? copy.backToDashboard : copy.backToVoice}</span>
        </button>
      </div>

      {/* Extraction Engine Transparency Note */}
      {step === "capture" && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-950/10 bg-white px-4 py-3 text-xs text-slate-600">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
          <span>{geminiConfigured ? copy.geminiEnabledInfo : copy.localParserInfo}</span>
        </div>
      )}

      {step === "capture" && (
        <VoiceRecorder
          transcript={transcript}
          onTranscriptChange={setTranscript}
          languageCode={languageCode}
          onLanguageChange={setLanguageCode}
          uiLanguage={uiLanguage}
          isExtracting={isExtracting}
          onExtract={handleExtract}
          onManualFormEntry={handleOpenManualForm}
        />
      )}

      {(step === "confirm" || step === "edit") && (
        <div className="space-y-6">
          {extractionNotice && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs text-emerald-950">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              <span>{extractionNotice}</span>
            </div>
          )}

          {/* Hindi Speech Synthesis Read-Back Card */}
          <div className="rounded-2xl border border-emerald-950/10 bg-white p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-sm font-bold text-slate-900">
                  {copy.voiceConfirmationHeading}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">{copy.voiceConfirmationHint}</p>
              </div>
              <button
                type="button"
                onClick={handleSpeakConfirmation}
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isSpeaking
                    ? "bg-red-600 text-white hover:bg-red-700"
                    : "bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
                }`}
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.stopAudioBtn}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.readAloudBtn}</span>
                  </>
                )}
              </button>
            </div>
            <p className="mt-3 rounded-xl bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-800">
              {hindiReadbackPreview}
            </p>
            {ttsMessage && <p className="mt-2 text-xs font-medium text-amber-700">{ttsMessage}</p>}
          </div>

          {step === "confirm" ? (
            <div className="space-y-5">
              <RiskAlertBanner
                bloodPressure={formData.bloodPressure}
                threshold={threshold}
                uiLanguage={uiLanguage}
              />

              <div className="rounded-3xl border border-emerald-950/10 bg-white p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <h2 className="font-display text-base font-bold text-slate-900">
                    {copy.extractedDetailsHeading}
                  </h2>
                  <span className="text-xs font-medium text-slate-500">
                    {extractionSource === "gemini"
                      ? copy.sourceGemini
                      : extractionSource === "manual"
                      ? copy.sourceManual
                      : copy.sourceLocal}
                  </span>
                </div>

                <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-medium text-slate-500">{copy.patientNameLabel}</dt>
                    <dd className="mt-1 text-base font-bold text-slate-900">
                      {formData.patientName || (
                        <span className="text-amber-700">{copy.missingPleaseEdit}</span>
                      )}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-medium text-slate-500">{copy.ageGenderLabel}</dt>
                    <dd className="mt-1 text-base font-semibold tabular-nums text-slate-900">
                      {formData.age !== null
                        ? `${formData.age} ${copy.yearsShort}`
                        : copy.notSpecified}
                      {formData.gender ? ` · ${translateGender(formData.gender, uiLanguage)}` : ""}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-medium text-slate-500">{copy.villageLabel}</dt>
                    <dd className="mt-1 text-base font-semibold text-slate-900">
                      {formData.village || copy.notSpecified}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-medium text-slate-500">{copy.visitDateLabel}</dt>
                    <dd className="mt-1 text-base font-semibold tabular-nums text-slate-900">
                      {formatDisplayDate(formData.visitDate, uiLanguage)}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      {copy.pregnancyStatusLabel}
                    </dt>
                    <dd className="mt-1 text-base font-semibold tabular-nums text-slate-900">
                      {formData.isPregnant === true
                        ? formData.pregnancyMonths !== null
                          ? `${copy.pregnantYes} · ${formData.pregnancyMonths} ${copy.pregnantShort}`
                          : copy.pregnantMonthUnspecified
                        : formData.isPregnant === false
                        ? copy.pregnantNo
                        : copy.notSpecified}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-medium text-slate-500">{copy.bpLabel}</dt>
                    <dd className="mt-1 font-mono text-base font-semibold tabular-nums text-slate-900">
                      {formData.bloodPressure.systolic === null &&
                      formData.bloodPressure.diastolic === null
                        ? copy.noneRecorded
                        : formatBloodPressure(formData.bloodPressure)}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-medium text-slate-500">{copy.symptomsLabel}</dt>
                    <dd className="mt-1 text-sm text-slate-900">
                      {formData.symptoms.length > 0
                        ? formData.symptoms
                            .map((s) => translateClinicalTerm(s, uiLanguage))
                            .join(", ")
                        : copy.noneStated}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-medium text-slate-500">{copy.vaccinationsLabel}</dt>
                    <dd className="mt-1 text-sm text-slate-900">
                      {formData.vaccinations.length > 0
                        ? formData.vaccinations
                            .map((s) => translateClinicalTerm(s, uiLanguage))
                            .join(", ")
                        : copy.noneStated}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-medium text-slate-500">{copy.servicesLabel}</dt>
                    <dd className="mt-1 text-sm text-slate-900">
                      {formData.servicesProvided.length > 0
                        ? formData.servicesProvided
                            .map((s) => translateClinicalTerm(s, uiLanguage))
                            .join(", ")
                        : copy.noneStated}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-medium text-slate-500">{copy.followUpDateLabel}</dt>
                    <dd className="mt-1 text-sm font-semibold tabular-nums text-slate-900">
                      {formData.followUpDate
                        ? `${formatDisplayDate(formData.followUpDate, uiLanguage)}${
                            formData.followUpLabel
                              ? ` (${translateFollowUpLabel(formData.followUpLabel, uiLanguage)})`
                              : ""
                          }`
                        : copy.notSpecified}
                    </dd>
                  </div>

                  {formData.notes && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-slate-500">
                        {copy.additionalNotesLabel}
                      </dt>
                      <dd className="mt-1 text-sm text-slate-800">{formData.notes}</dd>
                    </div>
                  )}

                  {transcript && (
                    <div className="sm:col-span-2 rounded-xl bg-slate-50 p-3.5">
                      <dt className="text-xs font-semibold text-slate-500">
                        {copy.originalTranscriptLabel}
                      </dt>
                      <dd className="mt-1 text-sm text-slate-700">{transcript}</dd>
                    </div>
                  )}
                </dl>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-emerald-950/10 bg-white p-5 sm:p-6">
              <PatientForm
                value={formData}
                onChange={(next) => {
                  setFormData(next);
                  setValidationErrors({});
                }}
                validationErrors={validationErrors}
                originalTranscript={transcript}
                threshold={threshold}
                uiLanguage={uiLanguage}
              />
            </div>
          )}

          {/* Confirmation Actions */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            {step === "confirm" ? (
              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setStep("edit");
                }}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-3 text-base font-bold text-slate-800 transition-colors hover:bg-slate-50"
              >
                <Edit3 className="h-4 w-4" aria-hidden="true" />
                <span>{copy.editDetailsBtn}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setStep("capture");
                }}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 transition-colors hover:bg-slate-50"
              >
                <Mic className="h-4 w-4" aria-hidden="true" />
                <span>{copy.backToVoice}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleConfirmAndSave}
              className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-7 py-3 text-base font-bold text-white shadow-sm transition-all hover:bg-emerald-800 active:scale-[0.98]"
            >
              <Check className="h-5 w-5" aria-hidden="true" />
              <span>{copy.saveRecordBtn}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
