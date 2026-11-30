import type { ExtractedPatientData, UILanguage } from "../types/patient.ts";

export interface ValidationResult {
  isValid: boolean;
  errors: Partial<
    Record<"patientName" | "age" | "pregnancyMonths" | "bloodPressure" | "visitDate" | "followUpDate", string>
  >;
}

const VALIDATION_MESSAGES: Record<
  UILanguage,
  {
    patientName: string;
    age: string;
    pregnancyMonths: string;
    bpPair: string;
    bpRange: string;
    bpOrder: string;
    visitDate: string;
    followUpDate: string;
    notSpecified: string;
    locale: string;
  }
> = {
  en: {
    patientName: "Please enter the patient's name (at least 2 characters).",
    age: "Age must be between 0 and 120 years (or leave blank).",
    pregnancyMonths: "Pregnancy duration must be between 1 and 10 months (or leave blank).",
    bpPair: "Please enter both systolic and diastolic values, or leave both blank.",
    bpRange: "BP reading appears outside plausible range (Systolic 60–260, Diastolic 30–160).",
    bpOrder: "Systolic BP must be higher than Diastolic BP.",
    visitDate: "Please select a valid visit date (YYYY-MM-DD).",
    followUpDate: "Follow-up date must be in YYYY-MM-DD format.",
    notSpecified: "Not specified",
    locale: "en-IN",
  },
  hi: {
    patientName: "कृपया मरीज़ का नाम दर्ज करें (कम से कम 2 अक्षर)।",
    age: "उम्र 0 से 120 साल के बीच होनी चाहिए (या खाली छोड़ें)।",
    pregnancyMonths: "गर्भावस्था का महीना 1 से 10 के बीच होना चाहिए (या खाली छोड़ें)।",
    bpPair: "कृपया ऊपरी (Systolic) और निचला (Diastolic) दोनों मान लिखें, या दोनों खाली छोड़ें।",
    bpRange: "बीपी मान सामान्य सीमा से बाहर दिख रहा है (Systolic 60–260, Diastolic 30–160)।",
    bpOrder: "ऊपरी बीपी (Systolic) निचले बीपी (Diastolic) से अधिक होना चाहिए।",
    visitDate: "कृपया सही विज़िट तिथि चुनें (YYYY-MM-DD)।",
    followUpDate: "फॉलो-अप तिथि YYYY-MM-DD प्रारूप में होनी चाहिए।",
    notSpecified: "स्पष्ट नहीं",
    locale: "hi-IN",
  },
  bho: {
    patientName: "कृपया मरीज़ के नाम लिखीं (कम से कम 2 अक्षर)।",
    age: "उमिर 0 से 120 बरिस के बीच होखे के चाहीं (ना त खाली छोड़ीं)।",
    pregnancyMonths: "गर्भ के महीना 1 से 10 के बीच होखे के चाहीं (ना त खाली छोड़ीं)।",
    bpPair: "ऊपरी आ निचला दुनु बीपी लिखीं, भा दुनु खाली छोड़ीं।",
    bpRange: "बीपी मान सही सीमा से बाहर बा (Systolic 60–260, Diastolic 30–160)।",
    bpOrder: "ऊपरी बीपी (Systolic) निचला बीपी (Diastolic) से ज्यादा होखे के चाहीं।",
    visitDate: "कृपया सही विज़िट तारीख चुनीं (YYYY-MM-DD)।",
    followUpDate: "अगिला जांच के तारीख YYYY-MM-DD रूप में होखे के चाहीं।",
    notSpecified: "साफ़ नइखे",
    locale: "hi-IN",
  },
  mr: {
    patientName: "कृपया रुग्णाचे नाव लिहा (किमान 2 अक्षरे).",
    age: "वय 0 ते 120 वर्षांच्या दरम्यान असावे (किंवा रिकामे ठेवा).",
    pregnancyMonths: "गर्भधारणेचा महिना 1 ते 10 दरम्यान असावा (किंवा रिकामा ठेवा).",
    bpPair: "कृपया वरचा (Systolic) आणि खालचा (Diastolic) दोन्ही बीपी भरा किंवा दोन्ही रिकामे ठेवा.",
    bpRange: "बीपीचे आकडे मर्यादेबाहेर आहेत (Systolic 60–260, Diastolic 30–160).",
    bpOrder: "वरचा बीपी (Systolic) खालच्या बीपीपेक्षा (Diastolic) जास्त असला पाहिजे.",
    visitDate: "कृपया वैध भेट तारीख निवडा (YYYY-MM-DD).",
    followUpDate: "पुढील तपासणी तारीख YYYY-MM-DD स्वरूपात असावी.",
    notSpecified: "नमूद नाही",
    locale: "mr-IN",
  },
  bn: {
    patientName: "অনুগ্রহ করে রোগীর নাম লিখুন (কমপক্ষে ২টি অক্ষর)।",
    age: "বয়স ০ থেকে ১২০ বছরের মধ্যে হতে হবে (অথবা খালি রাখুন)।",
    pregnancyMonths: "গর্ভাবস্থার মাস ১ থেকে ১০ এর মধ্যে হতে হবে (অথবা খালি রাখুন)।",
    bpPair: "অনুগ্রহ করে সিস্টোলিক ও ডায়াস্টোলিক দুটোই লিখুন, অথবা দুটোই খালি রাখুন।",
    bpRange: "বিপি মান স্বাভাবিক সীমার বাইরে মনে হচ্ছে (Systolic 60–260, Diastolic 30–160)।",
    bpOrder: "সিস্টোলিক বিপি ডায়াস্টোলিক বিপির চেয়ে বেশি হতে হবে।",
    visitDate: "অনুগ্রহ করে সঠিক ভিজিট তারিখ নির্বাচন করুন (YYYY-MM-DD)।",
    followUpDate: "ফলো-আপ তারিখ YYYY-MM-DD ফরম্যাটে হতে হবে।",
    notSpecified: "উল্লেখ নেই",
    locale: "bn-IN",
  },
};

export function validatePatientData(
  data: ExtractedPatientData,
  uiLanguage: UILanguage = "en"
): ValidationResult {
  const errors: ValidationResult["errors"] = {};
  const msg = VALIDATION_MESSAGES[uiLanguage];

  if (!data.patientName || data.patientName.trim().length < 2) {
    errors.patientName = msg.patientName;
  }

  if (data.age !== null) {
    if (!Number.isInteger(data.age) || data.age < 0 || data.age > 120) {
      errors.age = msg.age;
    }
  }

  if (data.pregnancyMonths !== null) {
    if (
      !Number.isInteger(data.pregnancyMonths) ||
      data.pregnancyMonths < 1 ||
      data.pregnancyMonths > 10
    ) {
      errors.pregnancyMonths = msg.pregnancyMonths;
    }
  }

  const { systolic, diastolic } = data.bloodPressure;
  if ((systolic !== null && diastolic === null) || (systolic === null && diastolic !== null)) {
    errors.bloodPressure = msg.bpPair;
  } else if (systolic !== null && diastolic !== null) {
    if (systolic < 60 || systolic > 260 || diastolic < 30 || diastolic > 160) {
      errors.bloodPressure = msg.bpRange;
    } else if (systolic <= diastolic) {
      errors.bloodPressure = msg.bpOrder;
    }
  }

  if (!data.visitDate || !/^\d{4}-\d{2}-\d{2}$/.test(data.visitDate)) {
    errors.visitDate = msg.visitDate;
  }

  if (data.followUpDate && !/^\d{4}-\d{2}-\d{2}$/.test(data.followUpDate)) {
    errors.followUpDate = msg.followUpDate;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function getTodayISODate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDaysToISODate(baseIsoDate: string, days: number): string {
  const [y, m, d] = baseIsoDate.split("-").map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  dt.setDate(dt.getDate() + days);
  const year = dt.getFullYear();
  const month = String(dt.getMonth() + 1).padStart(2, "0");
  const day = String(dt.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatDisplayDate(isoDate: string, uiLanguage: UILanguage = "en"): string {
  const msg = VALIDATION_MESSAGES[uiLanguage];
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return isoDate || msg.notSpecified;
  }
  const [y, m, d] = isoDate.split("-").map(Number);
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString(msg.locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
