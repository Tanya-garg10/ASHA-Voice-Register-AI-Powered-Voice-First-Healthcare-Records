import type { ExtractedPatientData, GenderOption } from "../types/patient.ts";
import { addDaysToISODate, getTodayISODate } from "../utils/validation.ts";

const UNICODE_DIGIT_RANGES: Array<[number, number]> = [
  [0x0966, 0x096f], // Devanagari (Hindi, Marathi, Nepali, Bhojpuri, Maithili)
  [0x09e6, 0x09ef], // Bengali & Assamese
  [0x0a66, 0x0a6f], // Gurmukhi (Punjabi)
  [0x0ae6, 0x0aef], // Gujarati
  [0x0b66, 0x0b6f], // Odia
  [0x0be6, 0x0bef], // Tamil
  [0x0c66, 0x0c6f], // Telugu
  [0x0ce6, 0x0cef], // Kannada
  [0x0d66, 0x0d6f], // Malayalam
  [0x06f0, 0x06f9], // Extended Arabic-Indic (Urdu)
];

const NUMBER_WORDS: Record<string, number> = {
  एक: 1,
  पहला: 1,
  पहले: 1,
  पहली: 1,
  पहिलका: 1,
  पहिले: 1,
  दो: 2,
  दूसरा: 2,
  दूसरे: 2,
  दूसरी: 2,
  दुसरका: 2,
  दोन: 2,
  দুই: 2,
  तीन: 3,
  तीसरा: 3,
  तीसरे: 3,
  तीसरी: 3,
  तिसरका: 3,
  তিন: 3,
  चार: 4,
  चौथा: 4,
  चौथे: 4,
  चौथी: 4,
  चवथा: 4,
  চার: 4,
  पांच: 5,
  पाँच: 5,
  पांचवा: 5,
  पाँचवाँ: 5,
  पाचवा: 5,
  পাঁচ: 5,
  छह: 6,
  छः: 6,
  छठा: 6,
  छठवां: 6,
  सहावा: 6,
  सहा: 6,
  ছয়: 6,
  सात: 7,
  सातवा: 7,
  सातवां: 7,
  सातवें: 7,
  सातव्या: 7,
  সাত: 7,
  आठ: 8,
  आठवा: 8,
  आठवां: 8,
  आठवें: 8,
  आठव्या: 8,
  আট: 8,
  नौ: 9,
  नौवा: 9,
  नौवां: 9,
  नववा: 9,
  নয়: 9,
  दस: 10,
  दसवां: 10,
  दहावा: 10,
  দশ: 10,
  पंद्रह: 15,
  पंधरा: 15,
  one: 1,
  first: 1,
  pehla: 1,
  pahla: 1,
  pahli: 1,
  pahilka: 1,
  two: 2,
  second: 2,
  doosra: 2,
  dusra: 2,
  dusarka: 2,
  three: 3,
  third: 3,
  teesra: 3,
  tisra: 3,
  four: 4,
  fourth: 4,
  chautha: 4,
  five: 5,
  fifth: 5,
  paanch: 5,
  panch: 5,
  paanchva: 5,
  panchwa: 5,
  six: 6,
  sixth: 6,
  chhah: 6,
  chhatha: 6,
  chhattha: 6,
  chhathva: 6,
  seven: 7,
  seventh: 7,
  saat: 7,
  saatva: 7,
  satva: 7,
  satwa: 7,
  eight: 8,
  eighth: 8,
  aath: 8,
  aathva: 8,
  athva: 8,
  nine: 9,
  ninth: 9,
  nau: 9,
  nauva: 9,
  ten: 10,
  tenth: 10,
  das: 10,
  dasva: 10,
  daswa: 10,
  fifteen: 15,
  pandrah: 15,
};

const SERVICE_PATTERNS: Array<{ label: string; patterns: RegExp[] }> = [
  {
    label: "Iron tablets",
    patterns: [
      /\biron(\s+and\s+folic\s+acid)?(\s+tablet(s)?|\s+pill(s)?|\s+goli)?\b/i,
      /\bifa(\s+tablet(s)?)?\b/i,
      /(?:आयरन|आयर्न)(\s+के|\s+की|\s+च्या)?(\s+गोली|\s+गोळ्या|\s+गोळी|\s+टैबलेट|\s+दवाई)?/i,
      /लोह(\s+गोळी|\s+गोळ्या)/i,
      /আয়রন(\s+ট্যাবলেট|\s+বড়ি)?/i,
      /આયર્ન/i,
      /آئرن/i,
      /ਲੋਹ|ਆਇਰਨ/i,
    ],
  },
  {
    label: "Folic acid",
    patterns: [/\bfolic\s+acid\b/i, /फोलिक\s*एसिड/i, /ফলিক\s*অ্যাসিড/i],
  },
  {
    label: "Calcium tablets",
    patterns: [
      /\bcalcium(\s+tablet(s)?|\s+goli)?\b/i,
      /कैल्शियम(\s+के|\s+की|\s+च्या)?(\s+गोली|\s+गोळ्या|\s+दवाई)?/i,
      /कॅल्शियम/i,
      /ক্যালসিয়াম/i,
      /કેલ્શિયમ/i,
      /کیلشیم/i,
    ],
  },
  {
    label: "ORS packet",
    patterns: [
      /\bors(\s+packet(s)?|\s+solution)?\b/i,
      /ओआरएस|जीवन\s+रक्षक\s+घोल/i,
      /ওআরএস/i,
    ],
  },
  {
    label: "ANC checkup",
    patterns: [
      /\banc(\s+checkup|\s+visit)?\b/i,
      /\bantenatal\b/i,
      /प्रसव\s*पूर्व\s*जांच/i,
      /एएनसी\s*जांच/i,
      /प्रसूतीपूर्व\s*तपासणी/i,
      /গর্ভকালীন\s*পরীক্ষা/i,
    ],
  },
  {
    label: "Weight check",
    patterns: [
      /\bweight(\s+check|\s+measured)?\b/i,
      /वजन(\s+किया|\s+नापा|\s+जांचा|\s+कइल|\s+केले)?/i,
      /ওজন/i,
      /وزن/i,
    ],
  },
  {
    label: "Home counseling",
    patterns: [
      /\b(counseling|counselling|advice|diet\s+advice|salah)\b/i,
      /सलाह(\s+दी|\s+दिहल)?/i,
      /परामर्श|सल्ला/i,
      /পরামর্শ/i,
      /مشورہ/i,
    ],
  },
  {
    label: "Blood sugar check",
    patterns: [
      /\b(blood\s+sugar|sugar\s+test|glucose)\b/i,
      /शुगर\s*(जांच|टेस्ट|तपासणी)/i,
      /সুগার\s*পরীক্ষা/i,
    ],
  },
  {
    label: "Hemoglobin check",
    patterns: [
      /\b(hemoglobin|hb\s+test|hb\s+check)\b/i,
      /हीमोग्लोबिन|हिमोग्लोबिन|खून\s+की\s+जांच/i,
      /হিমোগ্লোবিন/i,
    ],
  },
  {
    label: "Paracetamol",
    patterns: [/\bparacetamol\b/i, /पैरासिटामोल|पॅरासिटामॉल/i, /প্যারাসিটামল/i],
  },
];

const VACCINATION_PATTERNS: Array<{ label: string; patterns: RegExp[] }> = [
  {
    label: "TT injection",
    patterns: [
      /\b(tt|tetanus)(\s+injection|\s+vaccine|\s+shot|\s+dose|\s+ka\s+tika|\s+ke\s+sui)?\b/i,
      /(टीटी|टी\.टी\.|टिटनेस)(\s+का\s+टीका|\s+के\s+सुई|\s+टीका|\s+सुई|\s+लस|\s+इंजेक्शन)?/i,
      /টিটি(\s+টিকা|\s+ইনজেকশন)?/i,
      /ટીટી/i,
      /ٹی\s*ٹی/i,
    ],
  },
  {
    label: "Td booster",
    patterns: [/\btd(\s+booster|\s+vaccine|\s+injection)?\b/i, /टीडी\s*(टीका|बूस्टर|सुई|लस)?/i],
  },
  {
    label: "BCG vaccine",
    patterns: [/\bbcg\b/i, /बीसीजी/i, /বিসিজি/i],
  },
  {
    label: "OPV drops",
    patterns: [/\bopv\b|\bpolio(\s+drops)?\b/i, /पोलियो/i, /পোলিও/i],
  },
  {
    label: "Pentavalent vaccine",
    patterns: [/\bpentavalent\b/i, /पेंटावैलेंट/i],
  },
];

const SYMPTOM_PATTERNS: Array<{ label: string; pattern: RegExp }> = [
  {
    label: "Headache",
    pattern:
      /\b(headache|sir\s*dard|sar\s*dard|mudi\s*dard|dokedukhi)\b|सिर\s*दर्द|सर\s*दर्द|मुड़ी\s*दर्द|कपार\s*दर्द|माथा\s*दर्द|माथा\s*पीर|डोकेदुखी|মাথাব্যথা|માથાનો\s*દુખાવો|سر\s*درد|ਸਿਰ\s*ਦਰਦ/i,
  },
  {
    label: "Swelling",
    pattern:
      /\b(swelling|edema|oedema|sujan|soojan|suj)\b|सूजन|फुलल|सूजल|सूज|फूला|ফোলা|સોજો|سوجن|ਸੋਜ/i,
  },
  {
    label: "Dizziness",
    pattern:
      /\b(dizziness|dizzy|giddiness|chakkar)\b|चक्कर|माथा\s*घूम|भोवळ|মাথা\s*ঘোরা|ચક્કર|چکر|ਚੱਕਰ/i,
  },
  {
    label: "Fever",
    pattern:
      /\b(fever|bukhar|bukhaar|taap)\b|बुखार|जर|ताप|तावडो|জ্বর|તાવ|بخار|ਬੁਖਾਰ/i,
  },
  {
    label: "Weakness",
    pattern:
      /\b(weakness|kamzori|kamjori|ashaktapana)\b|कमजोरी|दुर्बलता|अशक्तपणा|দুর্বলতা|નબળાઈ|کمزوری|ਕਮਜ਼ੋਰੀ/i,
  },
  { label: "Blurred vision", pattern: /\bblurred\s+vision\b|धुंधला\s+दिखना|धूसर\s+दिसणे|ঝাপসা\s*দেখা/i },
  {
    label: "Vomiting / Nausea",
    pattern: /\b(vomiting|nausea|ulti)\b|उल्टी|जी\s*मिचलाना|ओकारी|मळमळ|বমি|ઉલટી|قے|ਉਲਟੀ/i,
  },
  {
    label: "Abdominal pain",
    pattern: /\b(abdominal\s+pain|stomach\s+pain|pet\s+dard)\b|पेट\s*दर्द|पोटदुखी|পেট\s*ব্যথা|પેટમાં\s*દુખાવો/i,
  },
];

function normalizeDigits(text: string): string {
  let out = "";
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    let replaced = ch;
    for (const [start, end] of UNICODE_DIGIT_RANGES) {
      if (code >= start && code <= end) {
        replaced = String(code - start);
        break;
      }
    }
    out += replaced;
  }
  return out;
}

function resolveNumberToken(token: string): number | null {
  const cleaned = normalizeDigits(token.trim().toLowerCase());
  if (/^\d+$/.test(cleaned)) {
    return Number.parseInt(cleaned, 10);
  }
  return NUMBER_WORDS[cleaned] ?? null;
}

function extractAge(text: string): number | null {
  const normalized = normalizeDigits(text);
  const patterns = [
    /(?:umar|umr|umiriya|age|vay|boyos|उम्र|उमिर|उमिरिया|उमर|बयस|वय|आयु|বয়স|ઉંમર|ਉਮਰ|عمر)\s*(?:is|hai|ba|aahe|छे|आहे|बा|:|-)?\s*(\d{1,3})\s*(?:saal|baris|baras|varsh|years?|yrs?|साल|बरिस|बरस|वर्ष|वर्षे|বছর|વર્ષ|ਸਾਲ)?/i,
    /(\d{1,3})\s*(?:saal|baris|baras|years?\s*old|yrs|साल|बरिस|बरस|वर्ष|वर्षे|বছর|વર્ષ|ਸਾਲ)\s*(?:ki|ka|ke|old|के|ची|चा)?/i,
  ];
  for (const p of patterns) {
    const match = normalized.match(p);
    if (match?.[1]) {
      const val = Number.parseInt(match[1], 10);
      if (val >= 1 && val <= 115) return val;
    }
  }
  return null;
}

function extractVillage(text: string): string {
  const match = text.match(
    /(?:gaon|gaav|village|gram|pind|गाँव|गांव|गॉव|ग्राम|पता|गाव|ढाणी|গ্রাম|ગામ|ਪਿੰਡ|گاؤں|address)\s*(?:is|hai|ba|aahe|बा|आहे|:|-)?\s*([a-zA-Z\u0900-\u0DFF\u0600-\u06FF][a-zA-Z\u0900-\u0DFF\u0600-\u06FF\s-]{1,30}?)(?=[,.।\n]|$|\s+(?:hai|है|ba|बा|aahe|आहे|garbh|pregnant|bp|blood|umar|umir|age|vay|agli|agila|রক্তচাপ|গর্ভবতী))/i
  );
  if (!match?.[1]) return "";
  const raw = match[1].trim();
  return raw
    .split(/\s+/)
    .map((w) => (/^[a-zA-Z]/.test(w) ? w.charAt(0).toUpperCase() + w.slice(1) : w))
    .join(" ");
}

function extractBloodPressure(text: string): { systolic: number | null; diastolic: number | null } {
  const normalized = normalizeDigits(text);

  const bpPatterns = [
    /(?:bp|b\.p\.|blood\s*pressure|pressure|बीपी|बी\.पी\.|रक्तचाप|रक्तदाब|प्रेशर|রক্তচাপ|બ્લડ\s*પ્રેશર|بلڈ\s*پریشر)\s*(?:is|was|था|है|बा|आहे|છે|:|-)?\s*(\d{2,3})\s*(?:\/|by|over|बटा|बटे|বাই)\s*(\d{2,3})/i,
    /\b(\d{2,3})\s*(?:\/|बटा|बटे)\s*(\d{2,3})\b/,
    /\b(\d{2,3})\s+(?:by|over)\s+(\d{2,3})\b/i,
  ];

  for (const pattern of bpPatterns) {
    const match = normalized.match(pattern);
    if (match) {
      const sys = Number.parseInt(match[1], 10);
      const dia = Number.parseInt(match[2], 10);
      if (sys >= 60 && sys <= 260 && dia >= 30 && dia <= 160 && sys > dia) {
        return { systolic: sys, diastolic: dia };
      }
    }
  }

  return { systolic: null, diastolic: null };
}

function extractPregnancyInfo(text: string): {
  isPregnant: boolean | null;
  pregnancyMonths: number | null;
} {
  const normalized = normalizeDigits(text);

  const numericPatterns = [
    /(\d{1,2})\s*(?:st|nd|rd|th)?\s*(?:months?|mos?|महीने|महीना|माह|मास|महिन्यांची|महिने|महीना|মাস|મહિના|ਮਹੀਨੇ|mahina|mahine)\s*(?:of\s*)?(?:pregnant|pregnancy|गर्भवती|गर्भ|गर्भावस्था|गरोदर|पेट\s*से|গর্ভবতী|ગર્ભવતી|ਗਰਭਵਤੀ|حاملہ|garbh|garbhavastha)/i,
    /(?:pregnant|pregnancy|गर्भवती|गर्भ|गर्भावस्था|गरोदर|पेट\s*से|গর্ভবতী|ગર્ભવતી|ਗਰਭਵਤੀ|حاملہ|garbhavastha|garbh)\s*(?:ka|ki|ke|for|of|है|बा|आहे|आहेत)?\s*(\d{1,2})\s*(?:months?|महीने|महीना|माह|मास|महिने|মাস|મહિના|ਮਹੀਨੇ|mahina|mahine)/i,
    /(\d{1,2})\s*(?:months?|महीने|महीना|माह|मास|महिने|মাস|મહિના|ਮਹੀਨੇ|mahina|mahine)\s*(?:की|का|के|च्या|चे|ki|ka|ke)?\s*(?:गर्भवती|गर्भ|गरोदर|पेट\s*से|গর্ভবতী|ગર્ભવતી|pregnant)/i,
  ];

  for (const pattern of numericPatterns) {
    const match = normalized.match(pattern);
    if (match?.[1]) {
      const value = Number.parseInt(match[1], 10);
      if (value >= 1 && value <= 10) {
        return { isPregnant: true, pregnancyMonths: value };
      }
    }
  }

  const wordKeys = Object.keys(NUMBER_WORDS).join("|");
  const wordRegexes = [
    new RegExp(
      `(?:garbhavastha|garbh|pregnancy|pregnant|गर्भावस्था|गर्भवती|गरोदर|पेट\\s*से|গর্ভবতী)\\s*(?:ka|ki|ke|का|की|के|च्या)?\\s*(${wordKeys})\\s*(?:mahina|mahine|month|months|महीना|महीने|माह|मास|महिने|মাস)`,
      "i"
    ),
    new RegExp(
      `(${wordKeys})\\s*(?:mahina|mahine|month|months|महीना|महीने|माह|मास|महिने|মাস)\\s*(?:ki|ka|ke|of|की|के|च्या)?\\s*(?:pregnant|pregnancy|गर्भवती|गर्भ|गरोदर|पेट\\s*से|গর্ভবতী)`,
      "i"
    ),
  ];

  for (const rx of wordRegexes) {
    const match = normalized.match(rx);
    if (match?.[1]) {
      const num = resolveNumberToken(match[1]);
      if (num !== null && num >= 1 && num <= 10) {
        return { isPregnant: true, pregnancyMonths: num };
      }
    }
  }

  if (
    /\b(pregnant|pregnancy|garbh|garbhavastha)\b|गर्भवती|गर्भावस्था|गर्भ|गरोदर|पेट\s*से|গর্ভবতী|ગર્ભવતી|ਗਰਭਵਤੀ|حاملہ/i.test(
      text
    )
  ) {
    return { isPregnant: true, pregnancyMonths: null };
  }

  return { isPregnant: null, pregnancyMonths: null };
}

function extractGender(text: string, isPregnant: boolean | null): GenderOption {
  if (
    /\b(female|woman|mahila|aurat|girl|mehraru)\b|महिला|औरत|मेहरारू|श्रीमती|स्त्री|महिळा|মহিলা|عورت/i.test(
      text
    ) ||
    isPregnant === true
  ) {
    return "Female";
  }
  if (/\b(male|man|purush|aadmi|boy)\b|पुरुष|आदमी|পুরুষ|مرد/i.test(text)) {
    return "Male";
  }
  if (/\bdevi\b|\bkumari\b|\bbegum\b|\bbai\b|देवी|कुमारी|देबी|बाई|বেগম/i.test(text)) {
    return "Female";
  }
  return "";
}

function extractFollowUp(
  text: string,
  visitDate: string
): { followUpDate: string; followUpLabel: string } {
  const normalized = normalizeDigits(text);
  const wordKeys = Object.keys(NUMBER_WORDS).join("|");

  const daysRegex = new RegExp(
    `(?:agli\\s*jaanch|agila\\s*jaanch|follow[\\s-]*up|next\\s*visit|अगली\\s*जांच|अगिला\\s*जांच|अगला\\s*चेकअप|पुढील\\s*तपासणी|পরবর্তী\\s*পরীক্ষা)\\s*(?:hai|ba|aahe|:|-)?\\s*(\\d{1,2}|${wordKeys})\\s*(?:din|roj|days?|दिवस|दिन|रोज़|रोज|দিন)\\s*(?:baad|later|after|नंतर|পর|में|बाद)?`,
    "i"
  );
  const daysMatch = normalized.match(daysRegex);
  if (daysMatch?.[1]) {
    const days = resolveNumberToken(daysMatch[1]);
    if (days !== null && days >= 1 && days <= 90) {
      return {
        followUpDate: addDaysToISODate(visitDate, days),
        followUpLabel: `${days} days later`,
      };
    }
  }

  const weeksRegex = new RegExp(
    `(?:agli\\s*jaanch|agila\\s*jaanch|follow[\\s-]*up|next\\s*visit|अगली\\s*जांच|अगिला\\s*जांच|पुढील\\s*तपासणी|পরবর্তী\\s*পরীক্ষা)\\s*(?:hai|ba|aahe|:|-)?\\s*(\\d{1,2}|${wordKeys})\\s*(?:hafte|week|weeks|सप्ताह|हफ्ते|आठवडे|সপ্তাহ)\\s*(?:baad|later|नंतर|পর|बाद)?`,
    "i"
  );
  const weeksMatch = normalized.match(weeksRegex);
  if (weeksMatch?.[1]) {
    const weeks = resolveNumberToken(weeksMatch[1]);
    if (weeks !== null && weeks >= 1 && weeks <= 12) {
      const days = weeks * 7;
      return {
        followUpDate: addDaysToISODate(visitDate, days),
        followUpLabel: `${weeks} week${weeks > 1 ? "s" : ""} later`,
      };
    }
  }

  return { followUpDate: "", followUpLabel: "" };
}

function extractMatches(
  text: string,
  catalog: Array<{ label: string; patterns: RegExp[] }>
): string[] {
  const found: string[] = [];
  for (const item of catalog) {
    if (item.patterns.some((pattern) => pattern.test(text))) {
      found.push(item.label);
    }
  }
  return found;
}

function extractSymptoms(text: string): string[] {
  return SYMPTOM_PATTERNS.filter((s) => s.pattern.test(text)).map((s) => s.label);
}

function extractPatientName(text: string): string {
  const cleaned = text.trim();
  if (!cleaned) return "";

  const explicitMatch = cleaned.match(
    /(?:patient\s*(?:ka\s*)?name|name|मरीज\s*(?:का|के)?\s*नाम|रुग्णाचे\s*नाव|রোগীর\s*নাম|नाम)\s*(?:है|बा|आहे|is|hai|ba|:|-)?\s*([^\d,।.\n]{2,45})/i
  );
  if (explicitMatch?.[1]) {
    return sanitizeNameCandidate(explicitMatch[1]);
  }

  const firstSegment = cleaned.split(/[,।.\n]/)[0]?.trim() ?? "";
  if (!firstSegment) return "";

  const cutAtClinical = firstSegment.split(
    /\s+(?:\d|umar|umr|umir|age|vay|gaon|village|bp|b\.p\.|बीपी|रक्तचाप|रक्तदाब|pregnant|garbh|गर्भवती|गरोदर|पेट|months?|महीने|माह|मास|महिने|iron|आयरन|years?|saal|साल|वय|বয়স)/i
  )[0];

  const candidate = sanitizeNameCandidate(cutAtClinical ?? "");
  if (
    /^(iron|folic|calcium|bp|blood|pregnant|tetanus|ors|gaon|village|umar|umir|age|vay|आयरन|बीपी|गर्भवती|गरोदर|रक्तचाप|रक्तदाब|टीटी|सलाह|गाँव|उम्र|उमिर|वय|বয়স)/i.test(
      candidate
    )
  ) {
    return "";
  }
  return candidate;
}

function sanitizeNameCandidate(raw: string): string {
  const stripped = raw
    .replace(/^(?:patient|मरीज|श्रीमती|mrs\.?|ms\.?|smt\.?)\s+/i, "")
    .replace(/\s+(?:hai|ba|aahe|है|बा|आहे)$/i, "")
    .trim();

  if (stripped.length < 2 || stripped.length > 50 || /^\d+$/.test(stripped)) {
    return "";
  }

  return stripped
    .split(/\s+/)
    .map((word) => (/^[a-zA-Z]/.test(word) ? word.charAt(0).toUpperCase() + word.slice(1) : word))
    .join(" ");
}

export function parseTranscriptLocally(
  transcript: string,
  defaultDate: string = getTodayISODate()
): ExtractedPatientData {
  const trimmed = transcript.trim();
  if (!trimmed) {
    return {
      patientName: "",
      age: null,
      gender: "",
      village: "",
      visitDate: defaultDate,
      isPregnant: null,
      pregnancyMonths: null,
      bloodPressure: { systolic: null, diastolic: null },
      symptoms: [],
      vaccinations: [],
      servicesProvided: [],
      followUpDate: "",
      followUpLabel: "",
      notes: "",
    };
  }

  const normalized = normalizeDigits(trimmed);
  const dateMatch = normalized.match(/\b(20\d{2}-\d{2}-\d{2})\b/);
  const visitDate = dateMatch ? dateMatch[1] : defaultDate;

  const pregnancy = extractPregnancyInfo(trimmed);
  const followUp = extractFollowUp(trimmed, visitDate);

  return {
    patientName: extractPatientName(trimmed),
    age: extractAge(trimmed),
    gender: extractGender(trimmed, pregnancy.isPregnant),
    village: extractVillage(trimmed),
    visitDate,
    isPregnant: pregnancy.isPregnant,
    pregnancyMonths: pregnancy.pregnancyMonths,
    bloodPressure: extractBloodPressure(trimmed),
    symptoms: extractSymptoms(trimmed),
    vaccinations: extractMatches(trimmed, VACCINATION_PATTERNS),
    servicesProvided: extractMatches(trimmed, SERVICE_PATTERNS),
    followUpDate: followUp.followUpDate,
    followUpLabel: followUp.followUpLabel,
    notes: "",
  };
}
