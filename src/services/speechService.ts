import type {
  ExtractedPatientData,
  SpeechLanguageOption,
  UILanguage,
} from "../types/patient.ts";
import { translateFollowUpLabel } from "../utils/i18n.ts";
import { assessBloodPressureRisk } from "../utils/riskAssessment.ts";

export const SUPPORTED_LANGUAGES: SpeechLanguageOption[] = [
  // Primary Languages
  {
    code: "hi-IN",
    label: "Hindi (India)",
    nativeLabel: "हिन्दी",
    group: "primary",
    status: "validated",
    ttsLang: "hi-IN",
    recognitionLang: "hi-IN",
    descriptionEn:
      "Primary Web Speech API language (hi-IN). Requires an active internet connection in supported browsers.",
    descriptionHi:
      "मुख्य Web Speech API भाषा (hi-IN)। समर्थित ब्राउज़र में इंटरनेट कनेक्शन आवश्यक है।",
  },
  {
    code: "en-IN",
    label: "Indian English / Hinglish",
    nativeLabel: "English (India)",
    group: "primary",
    status: "validated",
    ttsLang: "en-IN",
    recognitionLang: "en-IN",
    descriptionEn:
      "Indian English Web Speech API (en-IN) — works cleanly for mixed Hinglish or English clinical terms.",
    descriptionHi:
      "भारतीय अंग्रेज़ी Web Speech API (en-IN) — हिंग्लिश और अंग्रेज़ी शब्दों के लिए उपयोगी।",
  },

  // Bihar & Jharkhand Regional Languages
  {
    code: "bho-IN",
    label: "Bhojpuri (Bihar / UP)",
    nativeLabel: "भोजपुरी",
    group: "bihar",
    status: "regional-beta",
    ttsLang: "hi-IN",
    recognitionLang: "hi-IN",
    descriptionEn:
      "Bihar/Purvanchal dialect (uses hi-IN speech fallback + Bhojpuri keyword parser; not clinically validated).",
    descriptionHi:
      "बिहार/पूर्वांचल की बोली (hi-IN स्पीच फ़ॉलबैक और भोजपुरी पार्सर के साथ; क्लिनिकल सत्यापन बाकी)।",
  },
  {
    code: "mai-IN",
    label: "Maithili (Bihar)",
    nativeLabel: "मैथिली",
    group: "bihar",
    status: "regional-beta",
    ttsLang: "hi-IN",
    recognitionLang: "hi-IN",
    descriptionEn:
      "Bihar Mithila regional language (uses hi-IN speech fallback + Maithili keyword parser; not clinically validated).",
    descriptionHi:
      "बिहार की क्षेत्रीय भाषा (hi-IN स्पीच फ़ॉलबैक और मैथिली पार्सर के साथ; क्लिनिकल सत्यापन बाकी)।",
  },
  {
    code: "mag-IN",
    label: "Magahi (Bihar)",
    nativeLabel: "मगही",
    group: "bihar",
    status: "regional-beta",
    ttsLang: "hi-IN",
    recognitionLang: "hi-IN",
    descriptionEn:
      "Magadh regional dialect (uses hi-IN speech fallback + Magahi keyword parser; not clinically validated).",
    descriptionHi:
      "मगध क्षेत्र की बोली (hi-IN स्पीच फ़ॉलबैक और मगही पार्सर के साथ; क्लिनिकल सत्यापन बाकी)।",
  },
  {
    code: "anp-IN",
    label: "Angika (Bihar / Jharkhand)",
    nativeLabel: "अंगिका",
    group: "bihar",
    status: "regional-beta",
    ttsLang: "hi-IN",
    recognitionLang: "hi-IN",
    descriptionEn:
      "Anga region dialect (uses hi-IN speech fallback + Angika/Hindi parser; not clinically validated).",
    descriptionHi:
      "अंग क्षेत्र की बोली (hi-IN स्पीच फ़ॉलबैक और अंगिका/हिंदी पार्सर के साथ; क्लिनिकल सत्यापन बाकी)।",
  },
  {
    code: "baj-IN",
    label: "Bajjika (North Bihar)",
    nativeLabel: "बज्जिका",
    group: "bihar",
    status: "regional-beta",
    ttsLang: "hi-IN",
    recognitionLang: "hi-IN",
    descriptionEn:
      "North Bihar dialect (uses hi-IN speech fallback + Bihar dialect parser; not clinically validated).",
    descriptionHi:
      "उत्तर बिहार की बोली (hi-IN स्पीच फ़ॉलबैक और क्षेत्रीय पार्सर के साथ; क्लिनिकल सत्यापन बाकी)।",
  },
  {
    code: "sat-IN",
    label: "Santali (Jharkhand / Bihar)",
    nativeLabel: "संताली (ᱥᱟᱱᱛᱟᱲᱤ)",
    group: "bihar",
    status: "regional-beta",
    ttsLang: "hi-IN",
    recognitionLang: "hi-IN",
    descriptionEn:
      "Scheduled regional language (uses hi-IN speech fallback; Gemini/manual text recommended for Santali script).",
    descriptionHi:
      "झारखंड/बिहार की भाषा (hi-IN स्पीच फ़ॉलबैक; संताली टेक्स्ट या Gemini AI के साथ उपयोगी)।",
  },

  // North & Central Regional Dialects
  {
    code: "awa-IN",
    label: "Awadhi (Uttar Pradesh)",
    nativeLabel: "अवधी",
    group: "hindiBelt",
    status: "regional-beta",
    ttsLang: "hi-IN",
    recognitionLang: "hi-IN",
    descriptionEn:
      "Awadh regional dialect (uses hi-IN speech fallback + Hindi-belt dialect parser; not clinically validated).",
    descriptionHi:
      "अवध क्षेत्र की बोली (hi-IN स्पीच फ़ॉलबैक और क्षेत्रीय पार्सर के साथ; क्लिनिकल सत्यापन बाकी)।",
  },
  {
    code: "hne-IN",
    label: "Chhattisgarhi (Chhattisgarh)",
    nativeLabel: "छत्तीसगढ़ी",
    group: "hindiBelt",
    status: "regional-beta",
    ttsLang: "hi-IN",
    recognitionLang: "hi-IN",
    descriptionEn:
      "Chhattisgarh regional language (uses hi-IN speech fallback + regional dialect parser; not clinically validated).",
    descriptionHi:
      "छत्तीसगढ़ की क्षेत्रीय भाषा (hi-IN स्पीच फ़ॉलबैक और क्षेत्रीय पार्सर के साथ)।",
  },
  {
    code: "bgc-IN",
    label: "Haryanvi (Haryana)",
    nativeLabel: "हरियाणवी",
    group: "hindiBelt",
    status: "regional-beta",
    ttsLang: "hi-IN",
    recognitionLang: "hi-IN",
    descriptionEn:
      "Haryana regional dialect (uses hi-IN speech fallback + Hindi-belt parser; not clinically validated).",
    descriptionHi:
      "हरियाणा की क्षेत्रीय बोली (hi-IN स्पीच फ़ॉलबैक और क्षेत्रीय पार्सर के साथ)।",
  },
  {
    code: "mwr-IN",
    label: "Marwari / Rajasthani",
    nativeLabel: "मारवाड़ी / राजस्थानी",
    group: "hindiBelt",
    status: "regional-beta",
    ttsLang: "hi-IN",
    recognitionLang: "hi-IN",
    descriptionEn:
      "Rajasthan regional dialect (uses hi-IN speech fallback + Rajasthani keyword parser; not clinically validated).",
    descriptionHi:
      "राजस्थान की क्षेत्रीय बोली (hi-IN स्पीच फ़ॉलबैक और राजस्थानी शब्द पार्सर के साथ)।",
  },
  {
    code: "bra-IN",
    label: "Braj Bhasha (UP / Rajasthan)",
    nativeLabel: "ब्रज भाषा",
    group: "hindiBelt",
    status: "regional-beta",
    ttsLang: "hi-IN",
    recognitionLang: "hi-IN",
    descriptionEn:
      "Braj regional dialect (uses hi-IN speech fallback + Hindi-belt parser; not clinically validated).",
    descriptionHi:
      "ब्रज क्षेत्र की बोली (hi-IN स्पीच फ़ॉलबैक और क्षेत्रीय पार्सर के साथ)।",
  },
  {
    code: "bns-IN",
    label: "Bundeli (MP / UP)",
    nativeLabel: "बुंदेली",
    group: "hindiBelt",
    status: "regional-beta",
    ttsLang: "hi-IN",
    recognitionLang: "hi-IN",
    descriptionEn:
      "Bundelkhand regional dialect (uses hi-IN speech fallback + Hindi-belt parser; not clinically validated).",
    descriptionHi:
      "बुंदेलखंड की बोली (hi-IN स्पीच फ़ॉलबैक और क्षेत्रीय पार्सर के साथ)।",
  },
  {
    code: "kfy-IN",
    label: "Kumaoni / Garhwali (Uttarakhand)",
    nativeLabel: "कुमाऊँनी / गढ़वाली",
    group: "hindiBelt",
    status: "regional-beta",
    ttsLang: "hi-IN",
    recognitionLang: "hi-IN",
    descriptionEn:
      "Uttarakhand regional dialects (uses hi-IN speech fallback + Hindi-belt parser; not clinically validated).",
    descriptionHi:
      "उत्तराखंड की क्षेत्रीय बोलियाँ (hi-IN स्पीच फ़ॉलबैक और क्षेत्रीय पार्सर के साथ)।",
  },

  // Pan-India Scheduled & Regional Languages
  {
    code: "bn-IN",
    label: "Bengali (West Bengal / Tripura)",
    nativeLabel: "বাংলা",
    group: "regional",
    status: "browser-dependent",
    ttsLang: "bn-IN",
    recognitionLang: "bn-IN",
    descriptionEn:
      "Uses browser bn-IN speech recognition where supported, with Bengali local parser & Gemini extraction.",
    descriptionHi:
      "समर्थित ब्राउज़र में bn-IN स्पीच रिकॉग्निशन और बांग्ला स्थानीय/AI पार्सर के साथ काम करता है।",
  },
  {
    code: "mr-IN",
    label: "Marathi (Maharashtra)",
    nativeLabel: "मराठी",
    group: "regional",
    status: "browser-dependent",
    ttsLang: "mr-IN",
    recognitionLang: "mr-IN",
    descriptionEn:
      "Uses browser mr-IN speech recognition where supported, with Marathi local parser & Gemini extraction.",
    descriptionHi:
      "समर्थित ब्राउज़र में mr-IN स्पीच रिकॉग्निशन और मराठी स्थानीय/AI पार्सर के साथ काम करता है।",
  },
  {
    code: "gu-IN",
    label: "Gujarati (Gujarat)",
    nativeLabel: "ગુજરાતી",
    group: "regional",
    status: "browser-dependent",
    ttsLang: "gu-IN",
    recognitionLang: "gu-IN",
    descriptionEn:
      "Uses browser gu-IN speech recognition where supported, with Gujarati numeral/keyword & Gemini extraction.",
    descriptionHi:
      "समर्थित ब्राउज़र में gu-IN स्पीच रिकॉग्निशन और गुजराती/AI पार्सर के साथ काम करता है।",
  },
  {
    code: "ta-IN",
    label: "Tamil (Tamil Nadu)",
    nativeLabel: "தமிழ்",
    group: "regional",
    status: "browser-dependent",
    ttsLang: "ta-IN",
    recognitionLang: "ta-IN",
    descriptionEn:
      "Uses browser ta-IN speech recognition where supported; works with manual text and Gemini extraction.",
    descriptionHi:
      "समर्थित ब्राउज़र में ta-IN स्पीच रिकॉग्निशन उपयोग करता है; मैन्युअल टेक्स्ट और AI के साथ काम करता है।",
  },
  {
    code: "te-IN",
    label: "Telugu (AP / Telangana)",
    nativeLabel: "తెలుగు",
    group: "regional",
    status: "browser-dependent",
    ttsLang: "te-IN",
    recognitionLang: "te-IN",
    descriptionEn:
      "Uses browser te-IN speech recognition where supported; works with manual text and Gemini extraction.",
    descriptionHi:
      "समर्थित ब्राउज़र में te-IN स्पीच रिकॉग्निशन उपयोग करता है; मैन्युअल टेक्स्ट और AI के साथ काम करता है।",
  },
  {
    code: "kn-IN",
    label: "Kannada (Karnataka)",
    nativeLabel: "ಕನ್ನಡ",
    group: "regional",
    status: "browser-dependent",
    ttsLang: "kn-IN",
    recognitionLang: "kn-IN",
    descriptionEn:
      "Uses browser kn-IN speech recognition where supported; works with manual text and Gemini extraction.",
    descriptionHi:
      "समर्थित ब्राउज़र में kn-IN स्पीच रिकॉग्निशन उपयोग करता है; मैन्युअल टेक्स्ट और AI के साथ काम करता है।",
  },
  {
    code: "ml-IN",
    label: "Malayalam (Kerala)",
    nativeLabel: "മലയാളം",
    group: "regional",
    status: "browser-dependent",
    ttsLang: "ml-IN",
    recognitionLang: "ml-IN",
    descriptionEn:
      "Uses browser ml-IN speech recognition where supported; works with manual text and Gemini extraction.",
    descriptionHi:
      "समर्थित ब्राउज़र में ml-IN स्पीच रिकॉग्निशन उपयोग करता है; मैन्युअल टेक्स्ट और AI के साथ काम करता है।",
  },
  {
    code: "or-IN",
    label: "Odia (Odisha)",
    nativeLabel: "ଓଡ଼ିଆ",
    group: "regional",
    status: "regional-beta",
    ttsLang: "hi-IN",
    recognitionLang: "hi-IN",
    descriptionEn:
      "Odia regional entry (uses hi-IN speech fallback where or-IN is unavailable; works with Gemini/manual entry).",
    descriptionHi:
      "ओड़िया क्षेत्रीय भाषा (जहाँ or-IN उपलब्ध न हो वहाँ फ़ॉलबैक और मैन्युअल/AI सपोर्ट)।",
  },
  {
    code: "pa-IN",
    label: "Punjabi (Punjab)",
    nativeLabel: "ਪੰਜਾਬੀ",
    group: "regional",
    status: "browser-dependent",
    ttsLang: "pa-IN",
    recognitionLang: "pa-IN",
    descriptionEn:
      "Uses browser pa-IN speech recognition where supported; works with manual text and Gemini extraction.",
    descriptionHi:
      "समर्थित ब्राउज़र में pa-IN स्पीच रिकॉग्निशन उपयोग करता है; मैन्युअल टेक्स्ट और AI के साथ काम करता है।",
  },
  {
    code: "as-IN",
    label: "Assamese (Assam)",
    nativeLabel: "অসমীয়া",
    group: "regional",
    status: "regional-beta",
    ttsLang: "bn-IN",
    recognitionLang: "hi-IN",
    descriptionEn:
      "Assam regional language (uses hi-IN speech fallback + Bengali/Assamese digit normalization & Gemini extraction).",
    descriptionHi:
      "असम की भाषा (स्पीच फ़ॉलबैक, अंक पहचान और Gemini AI के साथ उपयोगी)।",
  },
  {
    code: "ur-IN",
    label: "Urdu (India)",
    nativeLabel: "اردو",
    group: "regional",
    status: "browser-dependent",
    ttsLang: "ur-IN",
    recognitionLang: "ur-IN",
    descriptionEn:
      "Uses browser ur-IN speech recognition where supported, with Urdu clinical keywords & Gemini extraction.",
    descriptionHi:
      "समर्थित ब्राउज़र में ur-IN स्पीच रिकॉग्निशन और उर्दू शब्द/AI पार्सर के साथ काम करता है।",
  },
  {
    code: "ne-IN",
    label: "Nepali (Sikkim / Darjeeling)",
    nativeLabel: "नेपाली",
    group: "regional",
    status: "browser-dependent",
    ttsLang: "ne-NP",
    recognitionLang: "ne-NP",
    descriptionEn:
      "Uses browser Nepali speech recognition (ne-NP) with Devanagari clinical extraction.",
    descriptionHi:
      "ब्राउज़र नेपाली स्पीच रिकॉग्निशन (ne-NP) और देवनागरी पार्सर के साथ काम करता है।",
  },
  {
    code: "kok-IN",
    label: "Konkani (Goa / Konkan)",
    nativeLabel: "कोंकणी",
    group: "regional",
    status: "regional-beta",
    ttsLang: "mr-IN",
    recognitionLang: "hi-IN",
    descriptionEn:
      "Konkani regional support (uses hi-IN speech fallback + Devanagari/Marathi keywords & Gemini extraction).",
    descriptionHi:
      "कोंकणी क्षेत्रीय भाषा (स्पीच फ़ॉलबैक, देवनागरी शब्द और AI पार्सर के साथ)।",
  },
  {
    code: "mni-IN",
    label: "Manipuri / Meitei (Manipur)",
    nativeLabel: "মৈতৈলোন্ / मणिपुरी",
    group: "regional",
    status: "regional-beta",
    ttsLang: "bn-IN",
    recognitionLang: "hi-IN",
    descriptionEn:
      "Northeast regional support (uses hi-IN speech fallback; manual text or Gemini AI extraction recommended).",
    descriptionHi:
      "मणिपुर की क्षेत्रीय भाषा (स्पीच फ़ॉलबैक और मैन्युअल/AI निष्कर्षण के साथ)।",
  },
  {
    code: "doi-IN",
    label: "Dogri (Jammu & Kashmir)",
    nativeLabel: "डोगरी",
    group: "regional",
    status: "regional-beta",
    ttsLang: "hi-IN",
    recognitionLang: "hi-IN",
    descriptionEn:
      "Jammu regional support (uses hi-IN speech fallback + Devanagari clinical extraction).",
    descriptionHi:
      "जम्मू की क्षेत्रीय भाषा (hi-IN स्पीच फ़ॉलबैक और देवनागरी पार्सर के साथ)।",
  },
];

export interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: ((event: { error: string; message?: string }) => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
}

export interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<{
    isFinal: boolean;
    0: { transcript: string; confidence: number };
  }>;
}

type SpeechRecognitionConstructor = new () => BrowserSpeechRecognition;

function getSpeechRecognitionConstructor(): SpeechRecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionConstructor() !== null;
}

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function hasHindiSynthesisVoice(uiLanguage: UILanguage = "en"): boolean {
  if (!isSpeechSynthesisSupported()) return false;
  const targetPrefix = uiLanguage === "mr" ? "mr" : uiLanguage === "bn" ? "bn" : "hi";
  const voices = window.speechSynthesis.getVoices();
  return voices.some(
    (v) =>
      v.lang.toLowerCase().startsWith(targetPrefix) ||
      v.lang.toLowerCase().startsWith("hi")
  );
}

export function createSpeechRecognizer(languageCode: string): BrowserSpeechRecognition | null {
  const Constructor = getSpeechRecognitionConstructor();
  if (!Constructor) return null;

  const entry = SUPPORTED_LANGUAGES.find((item) => item.code === languageCode);
  const recognizer = new Constructor();
  recognizer.lang = entry?.recognitionLang ?? "hi-IN";
  recognizer.continuous = false;
  recognizer.interimResults = true;
  recognizer.maxAlternatives = 1;
  return recognizer;
}

export function mapSpeechErrorMessage(
  errorCode: string,
  uiLanguage: UILanguage = "en"
): string {
  if (uiLanguage === "hi" || uiLanguage === "bho") {
    switch (errorCode) {
      case "not-allowed":
      case "service-not-allowed":
        return "माइक्रोफ़ोन की अनुमति नहीं मिली। कृपया ब्राउज़र सेटिंग में माइक चालू करें, या नीचे मैन्युअल रूप से लिखें।";
      case "no-speech":
        return "कोई आवाज़ सुनाई नहीं दी। कृपया फिर से माइक दबाएं और स्पष्ट बोलें, या नीचे लिखें।";
      case "audio-capture":
        return "इस डिवाइस पर कोई माइक्रोफ़ोन नहीं मिला। कृपया माइक जोड़ें या नीचे मैन्युअल एंट्री करें।";
      case "network":
        return "स्पीच रिकॉग्निशन सेवा उपलब्ध नहीं है या इंटरनेट बंद है। Web Speech API के लिए इंटरनेट ज़रूरी है—कृपया नीचे लिखें।";
      case "aborted":
        return "वॉइस रिकॉर्डिंग रोक दी गई।";
      default:
        return "आवाज़ पहचानने में समस्या आई। आप दोबारा बोल सकते हैं या नीचे टेक्स्ट लिख सकते हैं।";
    }
  }

  if (uiLanguage === "mr") {
    switch (errorCode) {
      case "not-allowed":
      case "service-not-allowed":
        return "मायक्रोफोनची परवानगी नाकारली आहे. कृपया ब्राउझर सेटिंग्जमध्ये माइक सुरू करा किंवा खाली टाइप करा.";
      case "no-speech":
        return "कोणताही आवाज ऐकू आला नाही. कृपया पुन्हा माइक दाबून स्पष्ट बोला किंवा खाली टाइप करा.";
      case "audio-capture":
        return "या डिव्हाइसवर मायक्रोफोन सापडला नाही. कृपया खाली मॅन्युअल नोंद वापरा.";
      case "network":
        return "स्पीच सेवा उपलब्ध नाही किंवा इंटरनेट बंद आहे. Web Speech API साठी इंटरनेट आवश्यक आहे—कृपया खाली लिहा.";
      case "aborted":
        return "व्हॉइस रेकॉर्डिंग थांबवले.";
      default:
        return "आवाज ओळखण्यात अडचण आली. तुम्ही पुन्हा बोलू शकता किंवा खाली मजकूर लिहू शकता.";
    }
  }

  if (uiLanguage === "bn") {
    switch (errorCode) {
      case "not-allowed":
      case "service-not-allowed":
        return "মাইক্রোফোনের অনুমতি দেওয়া হয়নি। অনুগ্রহ করে ব্রাউজার সেটিংসে মাইক চালু করুন অথবা নিচে টাইপ করুন।";
      case "no-speech":
        return "কোনো কথা শোনা যায়নি। অনুগ্রহ করে আবার মাইক চেপে পরিষ্কারভাবে বলুন অথবা নিচে লিখুন।";
      case "audio-capture":
        return "এই ডিভাইসে কোনো মাইক্রোফোন পাওয়া যায়নি। নিচে ম্যানুয়াল এন্ট্রি ব্যবহার করুন।";
      case "network":
        return "স্পিচ পরিষেবা উপলব্ধ নয় বা ইন্টারনেট সংযোগ নেই। Web Speech API-এর জন্য ইন্টারনেট প্রয়োজন—নিচে লিখুন।";
      case "aborted":
        return "ভয়েস রেকর্ডিং থামানো হয়েছে।";
      default:
        return "কথা চিনতে সমস্যা হয়েছে। আপনি আবার চেষ্টা করতে পারেন বা নিচে টাইপ করতে পারেন।";
    }
  }

  switch (errorCode) {
    case "not-allowed":
    case "service-not-allowed":
      return "Microphone permission was denied. Please allow microphone access in your browser settings, or enter the visit details manually below.";
    case "no-speech":
      return "No speech was detected. Please tap the microphone again and speak clearly, or type the details manually below.";
    case "audio-capture":
      return "No microphone was found on this device. Please connect a microphone or use manual entry below.";
    case "network":
      return "Speech recognition service is unavailable or offline. Web Speech API requires an active internet connection—please use manual entry below.";
    case "aborted":
      return "Voice recording stopped.";
    default:
      return "Speech recognition encountered an issue. You can retry recording or type the transcript manually below.";
  }
}

export function buildHindiConfirmationScript(
  data: ExtractedPatientData,
  uiLanguage: UILanguage = "en"
): string {
  if (uiLanguage === "mr") {
    const parts: string[] = [];
    parts.push(data.patientName ? `रुग्णाचे नाव ${data.patientName} आहे.` : "रुग्णाचे नाव अद्याप नोंदवलेले नाही.");
    if (data.age !== null) parts.push(`वय ${data.age} वर्षे आहे.`);
    if (data.village) parts.push(`गाव ${data.village} आहे.`);
    if (data.isPregnant && data.pregnancyMonths !== null) {
      parts.push(`गरोदरपणाचा ${data.pregnancyMonths} वा महिना आहे.`);
    } else if (data.isPregnant) {
      parts.push("गरोदरपण नोंदवले आहे.");
    }
    if (data.bloodPressure.systolic !== null && data.bloodPressure.diastolic !== null) {
      parts.push(`रक्तदाब ${data.bloodPressure.systolic} छेद ${data.bloodPressure.diastolic} आहे.`);
    } else {
      parts.push("रक्तदाब नोंदवलेला नाही.");
    }
    if (data.followUpLabel) {
      parts.push(`पुढील तपासणी ${translateFollowUpLabel(data.followUpLabel, "mr")}.`);
    }
    if (assessBloodPressureRisk(data.bloodPressure).isHighRisk) {
      parts.push("लक्ष द्या: हा उच्च रक्तदाब असू शकतो. कृपया पीएचसी पर्यवेक्षकांकडून वेळेत तपासणी करून घ्या.");
    }
    parts.push("ही माहिती बरोबर आहे का?");
    return parts.join(" ");
  }

  if (uiLanguage === "bn") {
    const parts: string[] = [];
    parts.push(data.patientName ? `রোগীর নাম ${data.patientName}।` : "রোগীর নাম এখনও লেখা হয়নি।");
    if (data.age !== null) parts.push(`বয়স ${data.age} বছর।`);
    if (data.village) parts.push(`গ্রাম ${data.village}।`);
    if (data.isPregnant && data.pregnancyMonths !== null) {
      parts.push(`গর্ভাবস্থার ${data.pregnancyMonths} মাস চলছে।`);
    } else if (data.isPregnant) {
      parts.push("গর্ভাবস্থা নথিভুক্ত হয়েছে।");
    }
    if (data.bloodPressure.systolic !== null && data.bloodPressure.diastolic !== null) {
      parts.push(`রক্তচাপ ${data.bloodPressure.systolic} বাই ${data.bloodPressure.diastolic}।`);
    } else {
      parts.push("রক্তচাপ নথিভুক্ত হয়নি।");
    }
    if (data.followUpLabel) {
      parts.push(`পরবর্তী পরীক্ষা ${translateFollowUpLabel(data.followUpLabel, "bn")}।`);
    }
    if (assessBloodPressureRisk(data.bloodPressure).isHighRisk) {
      parts.push("সতর্কতা: এটি উচ্চ রক্তচাপ হতে পারে। অনুগ্রহ করে পিএইচসি সুপারভাইজারের সাথে সময়মতো যাচাই করুন।");
    }
    parts.push("এই তথ্য কি ঠিক আছে?");
    return parts.join(" ");
  }

  if (uiLanguage === "hi" || uiLanguage === "bho") {
    const parts: string[] = [];
    if (data.patientName) {
      parts.push(`मरीज़ का नाम ${data.patientName} है।`);
    } else {
      parts.push("मरीज़ का नाम अभी दर्ज नहीं है।");
    }

    if (data.age !== null) {
      parts.push(`उम्र ${data.age} साल है।`);
    }

    if (data.village) {
      parts.push(`गाँव ${data.village} है।`);
    }

    if (data.isPregnant && data.pregnancyMonths !== null) {
      parts.push(`गर्भावस्था का ${data.pregnancyMonths} महीना है।`);
    } else if (data.isPregnant) {
      parts.push("गर्भावस्था दर्ज की गई है।");
    }

    if (data.bloodPressure.systolic !== null && data.bloodPressure.diastolic !== null) {
      parts.push(
        `ब्लड प्रेशर ${data.bloodPressure.systolic} बटा ${data.bloodPressure.diastolic} है।`
      );
    } else {
      parts.push("ब्लड प्रेशर दर्ज नहीं है।");
    }

    if (data.followUpLabel) {
      parts.push(`अगली जांच ${translateFollowUpLabel(data.followUpLabel, uiLanguage)}।`);
    }

    const risk = assessBloodPressureRisk(data.bloodPressure);
    if (risk.isHighRisk) {
      parts.push(
        "ध्यान दें: यह उच्च ब्लड प्रेशर रीडिंग हो सकती है। कृपया पीएचसी सुपरवाइज़र से समय पर जांच कराएं।"
      );
    }

    parts.push(uiLanguage === "bho" ? "का ई जानकारी सही बा?" : "क्या यह जानकारी सही है?");
    return parts.join(" ");
  }

  const parts: string[] = [];

  if (data.patientName) {
    parts.push(`Patient ka naam ${data.patientName} hai.`);
  } else {
    parts.push("Patient ka naam abhi darj nahi hai.");
  }

  if (data.age !== null) {
    parts.push(`Umar ${data.age} saal hai.`);
  }

  if (data.village) {
    parts.push(`Gaon ${data.village} hai.`);
  }

  if (data.isPregnant && data.pregnancyMonths !== null) {
    parts.push(`Garbhavastha ka ${data.pregnancyMonths} mahina hai.`);
  } else if (data.isPregnant) {
    parts.push("Garbhavastha darj ki gayi hai.");
  }

  if (data.bloodPressure.systolic !== null && data.bloodPressure.diastolic !== null) {
    parts.push(
      `Blood pressure ${data.bloodPressure.systolic} by ${data.bloodPressure.diastolic} hai.`
    );
  } else {
    parts.push("Blood pressure darj nahi hai.");
  }

  if (data.followUpLabel) {
    parts.push(`Agli jaanch ${data.followUpLabel}.`);
  }

  const risk = assessBloodPressureRisk(data.bloodPressure);
  if (risk.isHighRisk) {
    parts.push(
      "Dhyan dein: yeh uchh blood pressure reading ho sakti hai. Kripya PHC supervisor se samay par jaanch karwayein."
    );
  }

  parts.push("Kya ye jaankari sahi hai?");
  return parts.join(" ");
}

export function speakHindiSummary(
  text: string,
  callbacks?: {
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (reason: string) => void;
  },
  uiLanguage: UILanguage = "en"
): boolean {
  const unsupportedMsg =
    uiLanguage === "mr"
      ? "या ब्राउझरमध्ये ऑडिओ वाचन उपलब्ध नाही. कृपया वरील लिखित पुष्टी पहा."
      : uiLanguage === "bn"
      ? "এই ব্রাউজারে অডিও পড়া সমর্থিত নয়। অনুগ্রহ করে উপরের লিখিত বিবরণ দেখুন।"
      : uiLanguage === "hi" || uiLanguage === "bho"
      ? "इस ब्राउज़र में ऑडियो रीड-बैक समर्थित नहीं है। कृपया ऊपर लिखित पुष्टि देखें।"
      : "Audio read-back is not supported in this browser. Please review the written confirmation above.";

  if (!isSpeechSynthesisSupported()) {
    callbacks?.onError?.(unsupportedMsg);
    return false;
  }

  const targetLang = uiLanguage === "mr" ? "mr-IN" : uiLanguage === "bn" ? "bn-IN" : "hi-IN";
  const prefix = targetLang.slice(0, 2);

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = targetLang;
    utterance.rate = 0.92;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const preferredVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ??
      voices.find((v) => v.lang.toLowerCase().startsWith("hi")) ??
      voices.find((v) => v.lang.toLowerCase().includes("in"));
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onstart = () => callbacks?.onStart?.();
    utterance.onend = () => callbacks?.onEnd?.();
    utterance.onerror = () =>
      callbacks?.onError?.(
        uiLanguage === "mr"
          ? "या डिव्हाइसवर आवाज प्लेबॅक उपलब्ध नाही. कृपया वरील लिखित पुष्टी तपासा."
          : uiLanguage === "bn"
          ? "এই ডিভাইসে ভয়েস প্লেব্যাক পাওয়া যায়নি। অনুগ্রহ করে উপরের লিখিত বিবরণ যাচাই করুন।"
          : uiLanguage === "hi" || uiLanguage === "bho"
          ? "इस डिवाइस पर हिंदी आवाज़ उपलब्ध नहीं है। कृपया ऊपर लिखित पुष्टि जांचें।"
          : "Regional voice playback was unavailable on this device. Please verify the written confirmation above."
      );

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    callbacks?.onError?.(
      uiLanguage === "en"
        ? "Could not start voice confirmation playback."
        : "वॉइस पुष्टि शुरू नहीं हो सकी।"
    );
    return false;
  }
}

export function stopSpeaking(): void {
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
}
