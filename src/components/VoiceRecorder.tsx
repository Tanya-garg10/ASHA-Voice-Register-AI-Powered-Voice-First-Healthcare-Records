import {
  AlertCircle,
  Eraser,
  FileEdit,
  Loader2,
  Mic,
  RotateCcw,
  Sparkles,
  Square,
  Wifi,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  type BrowserSpeechRecognition,
  createSpeechRecognizer,
  isSpeechRecognitionSupported,
  mapSpeechErrorMessage,
  SUPPORTED_LANGUAGES,
} from "../services/speechService.ts";
import type { UILanguage } from "../types/patient.ts";
import { UI_COPY } from "../utils/i18n.ts";

export interface ExamplePhrase {
  labelEn: string;
  labelLocalized: string;
  langCode: string;
  transcript: string;
}

const EXAMPLE_PHRASES: ExamplePhrase[] = [
  {
    labelEn: "Sunita Devi (Hindi/Hinglish · High BP)",
    labelLocalized: "सुनीता देवी (हिंदी/हिंग्लिश · उच्च बीपी)",
    langCode: "hi-IN",
    transcript:
      "Sunita Devi, umar 28 saal, gaon Rampur. Garbhavastha ka chhatha mahina hai. Blood pressure 150 by 95 hai. Agli jaanch paanch din baad.",
  },
  {
    labelEn: "Bhojpuri (Bihar · High BP + Swelling)",
    labelLocalized: "भोजपुरी (बिहार · उच्च बीपी आ सूजन)",
    langCode: "bho-IN",
    transcript:
      "फूलमती देवी, उमिर 26 बरिस, गाँव सोनपुर, पेट से सातवा महीना बा, बीपी 148 बटा 94 बा, सूजन और मुड़ी दर्द बा, आयरन के गोली दिहल गईल।",
  },
  {
    labelEn: "Maithili / Magahi (Bihar · TT + Iron)",
    labelLocalized: "मैथिली / मगही (बिहार · टीका आ आयरन)",
    langCode: "mai-IN",
    transcript:
      "लक्ष्मी देवी, उम्र 24 साल, गाँव मधुबनी, 6 मास गर्भ, बीपी 120 बटा 80, टीटी के सुई और कैल्शियम देल गेल, अगिला जांच 7 दिन बाद।",
  },
  {
    labelEn: "Marathi (Maharashtra · High BP + Headache)",
    labelLocalized: "मराठी (महाराष्ट्र · उच्च बीपी व डोकेदुखी)",
    langCode: "mr-IN",
    transcript:
      "मंगला पाटील, वय 25 वर्षे, गाव वाघोली, 6 महिने गरोदर, रक्तदाब 146/92, डोकेदुखी आहे, आयर्न गोळ्या दिल्या, पुढील तपासणी 5 दिवस नंतर.",
  },
  {
    labelEn: "Bengali (West Bengal · High BP + Iron)",
    labelLocalized: "বাংলা (পশ্চিমবঙ্গ · উচ্চ বিপি ও আয়রন)",
    langCode: "bn-IN",
    transcript:
      "অঞ্জলি দাস, বয়স ২৬ বছর, গ্রাম বাঁকুড়া, ৭ মাস গর্ভবতী, রক্তচাপ ১৫০/৯৪, মাথাব্যথা আছে, আয়রন ট্যাবলেট দেওয়া হয়েছে।",
  },
  {
    labelEn: "Rajasthani / Awadhi (North-Central · ANC)",
    labelLocalized: "राजस्थानी / अवधी (उच्च बीपी व कमजोरी)",
    langCode: "mwr-IN",
    transcript:
      "गीता बाई, उमर 27 बरस, गाँव देवगढ़, 8 माह गर्भ, बीपी 142/90, कमजोरी और बुखार है, फोलिक एसिड और सलाह दी।",
  },
  {
    labelEn: "Hindi Devanagari (High BP + TT Vaccine)",
    labelLocalized: "हिंदी देवनागरी (उच्च बीपी + टीका)",
    langCode: "hi-IN",
    transcript:
      "मीना कुमारी, उम्र 29 साल, गाँव चांदपुर, 8 माह गर्भ, रक्तचाप 145/95, सिर दर्द और सूजन है, टीटी का टीका लगाया।",
  },
  {
    labelEn: "Indian English (ANC Follow-up)",
    labelLocalized: "Indian English (ANC विज़िट व जांच)",
    langCode: "en-IN",
    transcript:
      "Kavita Sharma, age 26 years, village Anandpur, 5 months pregnant, BP 118/76, iron tablets and ANC checkup done, next visit 14 days later.",
  },
];

interface VoiceRecorderProps {
  transcript: string;
  onTranscriptChange: (value: string) => void;
  languageCode: string;
  onLanguageChange: (code: string) => void;
  uiLanguage: UILanguage;
  isExtracting: boolean;
  onExtract: () => void;
  onManualFormEntry: () => void;
}

export function VoiceRecorder({
  transcript,
  onTranscriptChange,
  languageCode,
  onLanguageChange,
  uiLanguage,
  isExtracting,
  onExtract,
  onManualFormEntry,
}: VoiceRecorderProps) {
  const copy = UI_COPY[uiLanguage];
  const speechSupported = isSpeechRecognitionSupported();
  const [isRecording, setIsRecording] = useState(false);
  const [interimText, setInterimText] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusKind, setStatusKind] = useState<
    "ready" | "unsupported" | "listening" | "stopped" | "captured" | "sample" | "cleared" | "custom"
  >(speechSupported ? "ready" : "unsupported");
  const [customStatus, setCustomStatus] = useState("");
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const recognizerRef = useRef<BrowserSpeechRecognition | null>(null);
  const transcriptRef = useRef(transcript);

  useEffect(() => {
    transcriptRef.current = transcript;
  }, [transcript]);

  useEffect(() => {
    if (!isRecording) {
      setElapsedSeconds(0);
      return;
    }
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRecording]);

  useEffect(() => {
    return () => {
      try {
        recognizerRef.current?.abort();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, []);

  const selectedLanguage =
    SUPPORTED_LANGUAGES.find((item) => item.code === languageCode) ?? SUPPORTED_LANGUAGES[0];

  const getStatusLabel = () => {
    switch (statusKind) {
      case "ready":
        return `${copy.readyHindiStatus} (${selectedLanguage.nativeLabel})`;
      case "unsupported":
        return copy.manualModeStatus;
      case "listening":
        return `${copy.listeningStatus} (${selectedLanguage.nativeLabel})…`;
      case "stopped":
        return copy.stoppedStatus;
      case "captured":
        return copy.capturedStatus;
      case "sample":
        return copy.sampleLoadedStatus;
      case "cleared":
        return copy.clearedStatus;
      case "custom":
        return customStatus;
    }
  };

  const stopRecording = () => {
    try {
      recognizerRef.current?.stop();
    } catch {
      // Ignore stop error
    }
    setIsRecording(false);
    setInterimText("");
    setStatusKind("stopped");
  };

  const startRecording = () => {
    if (!speechSupported) {
      setErrorMessage(copy.unsupportedFallbackBanner);
      setStatusKind("unsupported");
      return;
    }

    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      setErrorMessage(mapSpeechErrorMessage("network", uiLanguage));
      setStatusKind("custom");
      setCustomStatus(
        uiLanguage === "en"
          ? "Offline — internet required"
          : uiLanguage === "mr"
          ? "ऑफलाइन — इंटरनेट आवश्यक"
          : uiLanguage === "bn"
          ? "অফলাইন — ইন্টারনেট প্রয়োজন"
          : "ऑफ़लाइन — इंटरनेट आवश्यक"
      );
      return;
    }

    setErrorMessage(null);
    setInterimText("");

    const recognizer = createSpeechRecognizer(languageCode);
    if (!recognizer) {
      setErrorMessage(copy.unsupportedFallbackBanner);
      return;
    }

    recognizerRef.current = recognizer;

    recognizer.onstart = () => {
      setIsRecording(true);
      setErrorMessage(null);
      setStatusKind("listening");
    };

    recognizer.onresult = (event) => {
      let finalAdditions = "";
      let liveInterim = "";

      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        const piece = result[0]?.transcript ?? "";
        if (result.isFinal) {
          finalAdditions += `${piece} `;
        } else {
          liveInterim += piece;
        }
      }

      if (finalAdditions.trim()) {
        const prefix = transcriptRef.current.trim();
        const combined = prefix ? `${prefix} ${finalAdditions.trim()}` : finalAdditions.trim();
        onTranscriptChange(combined);
      }
      setInterimText(liveInterim.trim());
    };

    recognizer.onerror = (event) => {
      setIsRecording(false);
      setInterimText("");
      if (event.error !== "aborted") {
        setErrorMessage(mapSpeechErrorMessage(event.error, uiLanguage));
        setStatusKind("custom");
        setCustomStatus(event.error);
      } else {
        setStatusKind("stopped");
      }
    };

    recognizer.onend = () => {
      setIsRecording(false);
      setInterimText("");
      setStatusKind((prev) => (prev === "custom" ? prev : "captured"));
    };

    try {
      recognizer.start();
    } catch {
      setIsRecording(false);
      setErrorMessage(mapSpeechErrorMessage("audio-capture", uiLanguage));
    }
  };

  const handleToggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const handleRetry = () => {
    stopRecording();
    onTranscriptChange("");
    setInterimText("");
    setErrorMessage(null);
    if (speechSupported) {
      window.setTimeout(() => startRecording(), 120);
    }
  };

  const handleClear = () => {
    stopRecording();
    onTranscriptChange("");
    setInterimText("");
    setErrorMessage(null);
    setStatusKind("cleared");
  };

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  };

  const primaryLangs = SUPPORTED_LANGUAGES.filter((l) => l.group === "primary");
  const biharLangs = SUPPORTED_LANGUAGES.filter((l) => l.group === "bihar");
  const hindiBeltLangs = SUPPORTED_LANGUAGES.filter((l) => l.group === "hindiBelt");
  const otherLangs = SUPPORTED_LANGUAGES.filter((l) => l.group === "regional");

  return (
    <div className="space-y-6">
      {/* Speech Recognition & Grouped Regional Language Selector */}
      <div className="flex flex-col gap-3 rounded-2xl border border-emerald-950/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-700">
            <Wifi className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
            <span>
              {copy.statusPrefix} {getStatusLabel()}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {uiLanguage === "en"
              ? selectedLanguage.descriptionEn
              : selectedLanguage.descriptionHi}
          </p>
        </div>

        <div className="shrink-0">
          <label htmlFor="voice-language-select" className="sr-only">
            {copy.speechLangLabel}
          </label>
          <select
            id="voice-language-select"
            value={languageCode}
            onChange={(e) => onLanguageChange(e.target.value)}
            disabled={isRecording}
            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none sm:w-72"
          >
            <optgroup label={copy.groupPrimary}>
              {primaryLangs.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeLabel} — {lang.label}
                </option>
              ))}
            </optgroup>
            <optgroup label={copy.groupBihar}>
              {biharLangs.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeLabel} — {lang.label}
                </option>
              ))}
            </optgroup>
            <optgroup label={copy.groupHindiBelt}>
              {hindiBeltLangs.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeLabel} — {lang.label}
                </option>
              ))}
            </optgroup>
            <optgroup label={copy.groupRegional}>
              {otherLangs.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeLabel} — {lang.label}
                </option>
              ))}
            </optgroup>
          </select>
        </div>
      </div>

      {/* Main Microphone Capture Surface */}
      <div className="rounded-3xl border border-emerald-950/10 bg-gradient-to-b from-emerald-50/70 via-white to-white p-6 sm:p-8">
        <div className="flex flex-col items-center text-center">
          <div className="relative flex items-center justify-center">
            {isRecording && (
              <>
                <span
                  aria-hidden="true"
                  className="absolute h-32 w-32 animate-ping rounded-full bg-red-500/20"
                />
                <span
                  aria-hidden="true"
                  className="absolute h-28 w-28 rounded-full bg-red-500/15"
                />
              </>
            )}
            <button
              type="button"
              onClick={handleToggleRecording}
              aria-label={isRecording ? copy.stopAudioBtn : copy.startVoiceRecording}
              className={`relative z-10 flex h-24 w-24 items-center justify-center rounded-full shadow-lg transition-all active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 ${
                isRecording
                  ? "bg-red-600 text-white shadow-red-600/25 hover:bg-red-700"
                  : "bg-emerald-700 text-white shadow-emerald-700/25 hover:bg-emerald-800"
              }`}
            >
              {isRecording ? (
                <Square className="h-8 w-8 fill-current" aria-hidden="true" />
              ) : (
                <Mic className="h-10 w-10" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="mt-5 space-y-1">
            {isRecording ? (
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-red-700">
                <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse" aria-hidden="true" />
                <span>
                  {copy.listeningStatus} ({selectedLanguage.nativeLabel})
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{formatTimer(elapsedSeconds)}</span>
              </p>
            ) : (
              <p className="font-display text-base font-semibold text-slate-900">
                {speechSupported
                  ? `${copy.tapMicPrompt} (${selectedLanguage.nativeLabel})`
                  : copy.speechUnsupportedTitle}
              </p>
            )}
            <p className="text-xs text-slate-500">{copy.speechHelpText}</p>
          </div>
        </div>

        {/* Helpful Permission / Support Warning */}
        {(!speechSupported || errorMessage) && (
          <div
            role="status"
            className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
            <div>
              <p className="font-semibold">{errorMessage || copy.unsupportedFallbackBanner}</p>
              <p className="mt-1 text-xs text-amber-800">{copy.unsupportedFallbackHint}</p>
            </div>
          </div>
        )}

        {/* Live Transcript & Manual Fallback Textbox */}
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between gap-2">
            <label htmlFor="visit-transcript" className="text-sm font-semibold text-slate-800">
              {copy.transcriptLabel}
            </label>
            <span className="text-xs text-slate-500 tabular-nums">
              {transcript.trim().length} {copy.charsLabel}
            </span>
          </div>

          <textarea
            id="visit-transcript"
            rows={4}
            value={interimText ? `${transcript} ${interimText}`.trim() : transcript}
            onChange={(e) => {
              setInterimText("");
              onTranscriptChange(e.target.value);
            }}
            placeholder={copy.transcriptPlaceholder}
            className="w-full rounded-2xl border border-slate-200 bg-white p-4 text-base leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleClear}
                disabled={!transcript && !interimText}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-45"
              >
                <Eraser className="h-4 w-4" aria-hidden="true" />
                <span>{copy.clearBtn}</span>
              </button>

              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{copy.retryBtn}</span>
              </button>

              <button
                type="button"
                onClick={onManualFormEntry}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-2 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
              >
                <FileEdit className="h-4 w-4" aria-hidden="true" />
                <span>{copy.manualFormBtn}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                if (isRecording) stopRecording();
                onExtract();
              }}
              disabled={!transcript.trim() || isExtracting}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {isExtracting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>{copy.extractingBtn}</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.extractBtn}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Sample Phrases (Hindi, Bhojpuri, Maithili) */}
      <div className="rounded-2xl border border-emerald-950/10 bg-white p-5">
        <h3 className="font-display text-sm font-semibold text-slate-900">
          {copy.samplePhrasesTitle}
        </h3>
        <p className="mt-1 text-xs text-slate-500">{copy.samplePhrasesSubtitle}</p>
        <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
          {EXAMPLE_PHRASES.map((item) => (
            <button
              key={item.labelEn}
              type="button"
              onClick={() => {
                if (isRecording) stopRecording();
                setErrorMessage(null);
                onLanguageChange(item.langCode);
                onTranscriptChange(item.transcript);
                setStatusKind("sample");
              }}
              className="flex min-h-[44px] flex-col items-start rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-left transition-colors hover:border-emerald-600/40 hover:bg-emerald-50/50 focus-visible:outline-2 focus-visible:outline-emerald-700"
            >
              <span className="text-xs font-semibold text-emerald-800">
                {uiLanguage === "en" ? item.labelEn : item.labelLocalized}
              </span>
              <span className="mt-1 text-sm text-slate-700 line-clamp-2">{item.transcript}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
