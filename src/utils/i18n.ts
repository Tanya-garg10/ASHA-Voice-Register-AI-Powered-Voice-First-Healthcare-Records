import type { GenderOption, UILanguage } from "../types/patient.ts";

export interface UILanguageOption {
  code: UILanguage;
  nativeLabel: string;
  englishLabel: string;
}

export const UI_LANGUAGE_OPTIONS: UILanguageOption[] = [
  { code: "en", nativeLabel: "English", englishLabel: "English" },
  { code: "hi", nativeLabel: "हिन्दी", englishLabel: "Hindi" },
  { code: "bho", nativeLabel: "भोजपुरी", englishLabel: "Bhojpuri" },
  { code: "mr", nativeLabel: "मराठी", englishLabel: "Marathi" },
  { code: "bn", nativeLabel: "বাংলা", englishLabel: "Bengali" },
];

export interface Translations {
  appTitle: string;
  tagline: string;
  navDashboard: string;
  navVoice: string;
  navRecords: string;
  navSupervisor: string;
  navRecordCta: string;
  greetingTitle: string;
  greetingSubtitle: string;
  startVoiceRecording: string;
  manualFormEntry: string;
  totalPatientsRegistered: string;
  totalVisitsSub: string;
  todaysHomeVisits: string;
  pendingRecords: string;
  awaitingReviewSub: string;
  highRiskFlagged: string;
  ruleSubPrefix: string;
  recentPatientVisits: string;
  recentVisitsHint: string;
  seeAll: string;
  noVisitsYet: string;
  noVisitsSub: string;
  followUpReminders: string;
  allRecordsLink: string;
  noFollowUps: string;
  scheduledFollowUpFallback: string;
  dailyVisitSummary: string;
  snapshotFor: string;
  visitsLoggedToday: string;
  highBpToday: string;
  followUpsAhead: string;
  privacyNoticeTitle: string;
  privacyNoticeBody: string;
  footerText: string;

  // Voice Entry & Recorder
  voiceEntryTitle: string;
  voiceEntrySubtitle: string;
  confirmTitle: string;
  editTitle: string;
  reviewSubtitle: string;
  backToDashboard: string;
  backToVoice: string;
  geminiEnabledInfo: string;
  localParserInfo: string;
  speechLangLabel: string;
  groupPrimary: string;
  groupBihar: string;
  groupHindiBelt: string;
  groupRegional: string;
  statusPrefix: string;
  readyHindiStatus: string;
  manualModeStatus: string;
  stoppedStatus: string;
  listeningStatus: string;
  capturedStatus: string;
  sampleLoadedStatus: string;
  clearedStatus: string;
  tapMicPrompt: string;
  speechUnsupportedTitle: string;
  speechHelpText: string;
  unsupportedFallbackBanner: string;
  unsupportedFallbackHint: string;
  transcriptLabel: string;
  charsLabel: string;
  transcriptPlaceholder: string;
  clearBtn: string;
  retryBtn: string;
  manualFormBtn: string;
  extractBtn: string;
  extractingBtn: string;
  samplePhrasesTitle: string;
  samplePhrasesSubtitle: string;

  // Confirmation & Form
  voiceConfirmationHeading: string;
  voiceConfirmationHint: string;
  readAloudBtn: string;
  stopAudioBtn: string;
  noHindiVoiceWarning: string;
  extractedDetailsHeading: string;
  sourceGemini: string;
  sourceManual: string;
  sourceLocal: string;
  missingPleaseEdit: string;
  notSpecified: string;
  noneStated: string;
  noneRecorded: string;
  patientNameLabel: string;
  patientNamePlaceholder: string;
  ageLabel: string;
  ageGenderLabel: string;
  yearsShort: string;
  genderLabel: string;
  genderFemale: string;
  genderMale: string;
  genderOther: string;
  villageLabel: string;
  villagePlaceholder: string;
  visitDateLabel: string;
  pregnancyStatusLabel: string;
  pregnantYes: string;
  pregnantNo: string;
  pregnantMonthUnspecified: string;
  pregnancyMonthLabel: string;
  pregnancyMonthPlaceholder: string;
  bpLabel: string;
  bpSystolicLabel: string;
  bpDiastolicLabel: string;
  symptomsLabel: string;
  addSymptomPlaceholder: string;
  vaccinationsLabel: string;
  addVaccinePlaceholder: string;
  servicesLabel: string;
  addServicePlaceholder: string;
  addBtn: string;
  followUpDateLabel: string;
  followUpNoteLabel: string;
  followUpNotePlaceholder: string;
  additionalNotesLabel: string;
  additionalNotesPlaceholder: string;
  originalTranscriptLabel: string;
  saveRecordBtn: string;
  editDetailsBtn: string;

  // Risk Alerts
  highBpBadge: string;
  normalBpBadge: string;
  noBpBadge: string;
  highBpBannerTitle: string;
  highBpAttentionMsg: string;
  highBpActionMsg: string;
  prototypeThresholdPrefix: string;
  prototypeDisclaimer: string;

  // Patient Card & Records
  viewBtn: string;
  pendingReviewBadge: string;
  reviewedBadge: string;
  demoDataBadge: string;
  villagePrefix: string;
  pregnantShort: string;
  bpShort: string;
  symptomsShort: string;
  careShort: string;
  followUpShort: string;
  recordsTitle: string;
  recordsSubtitle: string;
  exportCsv: string;
  resetDemoBtn: string;
  newVisitBtn: string;
  searchPatientPlaceholder: string;
  allVillages: string;
  todayBtn: string;
  allStatuses: string;
  showingCountPrefix: string;
  ofLabel: string;
  recordsWord: string;
  clearFilters: string;
  noMatchingRecords: string;
  noMatchingSub: string;
  visitHistoryTitle: string;
  currentlyViewing: string;
  demoRecordDesc: string;
  savedRecordDesc: string;
  editRecordBtn: string;
  closeBtn: string;
  saveChangesBtn: string;
  cancelBtn: string;
  editRecordTitle: string;
  deleteConfirmTitle: string;
  deleteConfirmDesc: string;
  deleteRecordBtn: string;
  keepRecordBtn: string;
  resetConfirmTitle: string;
  resetConfirmDesc: string;
  restoreDemoBtn: string;

  // Supervisor Dashboard
  supervisorEyebrow: string;
  supervisorTitle: string;
  supervisorSubtitle: string;
  demoMarkedTitle: string;
  demoMarkedSub: string;
  totalVisits: string;
  uniquePatientsSub: string;
  acrossSubmissionsSub: string;
  recordsNeedingReview: string;
  pendingSignoffSub: string;
  highBpFlags: string;
  bpRuleConfigTitle: string;
  bpRuleConfigDesc: string;
  systolicMmhg: string;
  diastolicMmhg: string;
  applyRuleBtn: string;
  resetRuleBtn: string;
  recentSubmissions: string;
  recentSubmissionsSub: string;
  noSubmissions: string;
  registerTableTitle: string;
  registerTableSub: string;
  allSubmissionsOpt: string;
  highBpOnlyOpt: string;
  needsReviewOnlyOpt: string;
  colPatient: string;
  colVillage: string;
  colVisitDate: string;
  colBp: string;
  colFlag: string;
  colReview: string;
  markReviewedBtn: string;
  markPendingBtn: string;
  openInRecordsBtn: string;
  unnamedPatient: string;

  // Toasts
  toastHighBpTitle: string;
  toastSavedTitle: string;
  toastUpdatedTitle: string;
  toastDeletedTitle: string;
  toastDemoRestoredTitle: string;
  toastThresholdTitle: string;
}

export const UI_COPY: Record<UILanguage, Translations> = {
  en: {
    appTitle: "ASHA Voice Register",
    tagline: "Less Paperwork. Better Records. Faster Attention.",
    navDashboard: "Dashboard",
    navVoice: "Voice Entry",
    navRecords: "Records",
    navSupervisor: "Supervisor",
    navRecordCta: "Start Recording",
    greetingTitle: "Namaste, Sunita Ji",
    greetingSubtitle:
      "Record patient home visits naturally in Hindi or regional languages instead of writing paper registers—structured automatically and checked for elevated blood pressure.",
    startVoiceRecording: "Start Voice Recording",
    manualFormEntry: "Manual Form Entry",
    totalPatientsRegistered: "Total Patients Registered",
    totalVisitsSub: "total visit records",
    todaysHomeVisits: "Today's Home Visits",
    pendingRecords: "Pending Records",
    awaitingReviewSub: "Awaiting supervisor review",
    highRiskFlagged: "High-Risk Flagged",
    ruleSubPrefix: "Rule: BP ≥",
    recentPatientVisits: "Recent Patient Visits",
    recentVisitsHint: "Tap any visit to inspect details, edit fields, or view visit history.",
    seeAll: "See all",
    noVisitsYet: "No visits recorded yet",
    noVisitsSub: "Start by recording your first patient home visit using voice input.",
    followUpReminders: "Upcoming Follow-Up Reminders",
    allRecordsLink: "All records",
    noFollowUps: "No upcoming follow-up dates scheduled yet.",
    scheduledFollowUpFallback: "Scheduled follow-up check",
    dailyVisitSummary: "Daily Visit Summary",
    snapshotFor: "Snapshot for",
    visitsLoggedToday: "Home visits logged today",
    highBpToday: "High-BP prototype flags today",
    followUpsAhead: "Follow-ups scheduled ahead",
    privacyNoticeTitle: "Prototype Privacy & Storage Notice",
    privacyNoticeBody:
      "This prototype stores records locally in your browser's LocalStorage (unencrypted and not shared across devices). Production deployment requires authentication, encrypted backend storage, patient consent, role-based access control, offline sync, and clinical validation.",
    footerText:
      "ASHA Voice Register · Less Paperwork. Better Records. Faster Attention. · LocalStorage prototype only; not a secure multi-device database or clinical diagnostic tool.",

    voiceEntryTitle: "Voice Patient Entry",
    voiceEntrySubtitle:
      "Tap the microphone and speak in Hindi or any supported Indian regional language, or enter details manually.",
    confirmTitle: "Review & Voice Confirmation",
    editTitle: "Edit Patient Visit Details",
    reviewSubtitle:
      "Review extracted details and confirm before saving. Unknown fields stay blank—never invented.",
    backToDashboard: "Dashboard",
    backToVoice: "Back to Voice Entry",
    geminiEnabledInfo:
      "Optional Gemini AI extraction is enabled on the server, with automatic local rule-based fallback if unavailable.",
    localParserInfo:
      "Running without a Gemini API key: transcripts are structured reliably using the built-in local multi-language rule parser.",
    speechLangLabel: "Speech Recognition Language",
    groupPrimary: "Primary Languages",
    groupBihar: "Bihar & Jharkhand Regional",
    groupHindiBelt: "North & Central Dialects",
    groupRegional: "Pan-India Regional Languages",
    statusPrefix: "Status:",
    readyHindiStatus: "Ready for voice input",
    manualModeStatus: "Manual entry mode (browser unsupported)",
    stoppedStatus: "Recording stopped. Review or edit the transcript below.",
    listeningStatus: "Listening",
    capturedStatus: "Utterance captured. Tap microphone again to append more, or extract details.",
    sampleLoadedStatus: "Sample phrase loaded. Edit or extract patient details.",
    clearedStatus: "Cleared. Ready for voice input.",
    tapMicPrompt: "Tap the microphone and speak naturally",
    speechUnsupportedTitle: "Speech recognition unavailable in this browser",
    speechHelpText:
      "Speak name, age, village, pregnancy month, BP, symptoms, medicines, and follow-up. Browser speech recognition requires an active internet connection.",
    unsupportedFallbackBanner:
      "Web Speech API is unavailable in this browser — manual text/form entry is ready below.",
    unsupportedFallbackHint:
      "You can type or edit the transcript below, tap a sample phrase, or open the Manual Form directly.",
    transcriptLabel: "Live Transcript (Editable before extraction)",
    charsLabel: "chars",
    transcriptPlaceholder:
      'Example: "Sunita Devi, umar 28 saal, gaon Rampur. Garbhavastha ka chhatha mahina hai. Blood pressure 150 by 95 hai. Agli jaanch paanch din baad."',
    clearBtn: "Clear",
    retryBtn: "Retry",
    manualFormBtn: "Manual Form",
    extractBtn: "Extract Patient Details",
    extractingBtn: "Extracting Visit Details…",
    samplePhrasesTitle: "Sample Regional Visit Phrases (Tap to Try)",
    samplePhrasesSubtitle:
      "Includes Hindi, Hinglish, Bhojpuri, Maithili, Marathi, Bengali, Rajasthani, and Indian English samples.",

    voiceConfirmationHeading: "Voice Confirmation (SpeechSynthesis)",
    voiceConfirmationHint:
      "Written confirmation is always shown below in case a regional voice is unavailable.",
    readAloudBtn: "Read Aloud",
    stopAudioBtn: "Stop Audio",
    noHindiVoiceWarning:
      "A dedicated regional voice was not detected on this device; playing with default browser speech and showing written confirmation below.",
    extractedDetailsHeading: "Extracted Patient Visit Details",
    sourceGemini: "Gemini AI",
    sourceManual: "Manual Entry",
    sourceLocal: "Local Parser",
    missingPleaseEdit: "Missing — please edit",
    notSpecified: "Not specified",
    noneStated: "None stated",
    noneRecorded: "None recorded",
    patientNameLabel: "Patient Name",
    patientNamePlaceholder: "e.g. Sunita Devi",
    ageLabel: "Age (Years)",
    ageGenderLabel: "Age / Gender",
    yearsShort: "yrs",
    genderLabel: "Gender",
    genderFemale: "Female",
    genderMale: "Male",
    genderOther: "Other",
    villageLabel: "Village / Address",
    villagePlaceholder: "e.g. Rampur",
    visitDateLabel: "Visit Date",
    pregnancyStatusLabel: "Pregnancy Status",
    pregnantYes: "Pregnant",
    pregnantNo: "Not Pregnant",
    pregnantMonthUnspecified: "Pregnant (month unspecified)",
    pregnancyMonthLabel: "Pregnancy Month (if applicable)",
    pregnancyMonthPlaceholder: "1–10 months",
    bpLabel: "Blood Pressure (mmHg)",
    bpSystolicLabel: "Systolic (Upper)",
    bpDiastolicLabel: "Diastolic (Lower)",
    symptomsLabel: "Symptoms",
    addSymptomPlaceholder: "Add another symptom...",
    vaccinationsLabel: "Vaccination Details",
    addVaccinePlaceholder: "Add vaccine name...",
    servicesLabel: "Medicines / Advice",
    addServicePlaceholder: "Add medicine or advice...",
    addBtn: "Add",
    followUpDateLabel: "Follow-up Date",
    followUpNoteLabel: "Follow-up Timing / Note",
    followUpNotePlaceholder: "e.g. 5 days later",
    additionalNotesLabel: "Additional Notes",
    additionalNotesPlaceholder: "Any additional household or referral observations...",
    originalTranscriptLabel: "Original Voice Transcript",
    saveRecordBtn: "Haan, Save Record",
    editDetailsBtn: "Nahi, Edit Details",

    highBpBadge: "High-BP Flag",
    normalBpBadge: "Within Threshold",
    noBpBadge: "No BP Recorded",
    highBpBannerTitle: "High Blood Pressure Prototype Warning",
    highBpAttentionMsg:
      "Attention: This reading requires timely review by a qualified healthcare professional.",
    highBpActionMsg:
      "Suggested action: Contact your PHC Supervisor or Medical Officer promptly using your approved local PHC workflow.",
    prototypeThresholdPrefix: "Prototype rule triggered",
    prototypeDisclaimer:
      "Illustrative prototype flag only — not a medical diagnosis or clinically validated referral protocol. Do not use this prototype to prescribe medication or make autonomous treatment decisions.",

    viewBtn: "View",
    pendingReviewBadge: "Pending Review",
    reviewedBadge: "Reviewed",
    demoDataBadge: "Demo Data",
    villagePrefix: "Village",
    pregnantShort: "m pregnant",
    bpShort: "BP",
    symptomsShort: "Symptoms",
    careShort: "Care",
    followUpShort: "Follow-up",
    recordsTitle: "Patient Records",
    recordsSubtitle:
      "Search by patient name, filter by village or risk status, review visit history, or export CSV.",
    exportCsv: "Export CSV",
    resetDemoBtn: "Reset Demo",
    newVisitBtn: "New Visit",
    searchPatientPlaceholder: "Search patient name...",
    allVillages: "All Villages",
    todayBtn: "Today",
    allStatuses: "All Statuses",
    showingCountPrefix: "Showing",
    ofLabel: "of",
    recordsWord: "records",
    clearFilters: "Clear filters",
    noMatchingRecords: "No matching patient records",
    noMatchingSub:
      "Try clearing your search, village, or status filters, or record a new patient visit.",
    visitHistoryTitle: "Visit History",
    currentlyViewing: "(Currently viewing)",
    demoRecordDesc: "Demo Data — Illustrative sample record.",
    savedRecordDesc: "Saved ASHA home visit record.",
    editRecordBtn: "Edit Record",
    closeBtn: "Close",
    saveChangesBtn: "Save Changes",
    cancelBtn: "Cancel",
    editRecordTitle: "Edit Record",
    deleteConfirmTitle: "Delete Patient Record?",
    deleteConfirmDesc:
      "Are you sure you want to remove this visit record? This action cannot be undone.",
    deleteRecordBtn: "Delete Record",
    keepRecordBtn: "Keep Record",
    resetConfirmTitle: "Restore Illustrative Demo Records?",
    resetConfirmDesc:
      "This will replace the current LocalStorage records with the default illustrative demo dataset.",
    restoreDemoBtn: "Restore Demo Data",

    supervisorEyebrow: "Primary Health Centre · Supervisor Review Console",
    supervisorTitle: "PHC Supervisor Dashboard",
    supervisorSubtitle:
      "Monitor ASHA submissions, review pending visits, and check high-BP prototype flags.",
    demoMarkedTitle: "Demo Data Marked Explicitly",
    demoMarkedSub: "Prototype reads from LocalStorage.",
    totalVisits: "Total Visits",
    uniquePatientsSub: "Unique patients in register",
    acrossSubmissionsSub: "Across all ASHA submissions",
    recordsNeedingReview: "Records Needing Review",
    pendingSignoffSub: "Pending supervisor sign-off",
    highBpFlags: "High-BP Prototype Flags",
    bpRuleConfigTitle: "Configurable Prototype BP Rule",
    bpRuleConfigDesc:
      "Visits trigger a prototype review flag when Systolic BP ≥ threshold OR Diastolic BP ≥ threshold.",
    systolicMmhg: "Systolic (mmHg)",
    diastolicMmhg: "Diastolic (mmHg)",
    applyRuleBtn: "Apply Rule",
    resetRuleBtn: "Reset (140/90)",
    recentSubmissions: "Recent ASHA Submissions",
    recentSubmissionsSub: "Latest ASHA field entries synced to this register.",
    noSubmissions: "No submissions recorded.",
    registerTableTitle: "Patient Visit Register Table",
    registerTableSub: "Click any row to inspect complete record details or mark as reviewed.",
    allSubmissionsOpt: "All Submissions",
    highBpOnlyOpt: "High-BP Flags Only",
    needsReviewOnlyOpt: "Needs Review Only",
    colPatient: "Patient",
    colVillage: "Village",
    colVisitDate: "Visit Date",
    colBp: "BP (mmHg)",
    colFlag: "Prototype Flag",
    colReview: "Review",
    markReviewedBtn: "Mark Reviewed",
    markPendingBtn: "Mark Pending",
    openInRecordsBtn: "Open in Records",
    unnamedPatient: "Unnamed Patient",

    toastHighBpTitle: "Record Saved — High-BP Prototype Flag Triggered",
    toastSavedTitle: "Record Saved",
    toastUpdatedTitle: "Record Updated",
    toastDeletedTitle: "Record Removed",
    toastDemoRestoredTitle: "Demo Data Restored",
    toastThresholdTitle: "Prototype BP Threshold Updated",
  },

  hi: {
    appTitle: "आशा वॉइस रजिस्टर",
    tagline: "कम कागज़ी काम। बेहतर रिकॉर्ड। त्वरित ध्यान।",
    navDashboard: "डैशबोर्ड",
    navVoice: "आवाज़ एंट्री",
    navRecords: "मरीज़ रिकॉर्ड",
    navSupervisor: "सुपरवाइज़र",
    navRecordCta: "रिकॉर्डिंग शुरू करें",
    greetingTitle: "नमस्ते, सुनीता जी",
    greetingSubtitle:
      "कागज़ी रजिस्टर लिखने के बजाय हिंदी या क्षेत्रीय भाषा में बोलकर मरीज़ों की विज़िट दर्ज करें—जानकारी अपने आप व्यवस्थित होती है और उच्च बीपी की जांच होती है।",
    startVoiceRecording: "वॉइस रिकॉर्डिंग शुरू करें",
    manualFormEntry: "मैन्युअल फॉर्म भरें",
    totalPatientsRegistered: "कुल पंजीकृत मरीज़",
    totalVisitsSub: "कुल विज़िट रिकॉर्ड",
    todaysHomeVisits: "आज की होम विज़िट",
    pendingRecords: "समीक्षा हेतु लंबित",
    awaitingReviewSub: "सुपरवाइज़र समीक्षा की प्रतीक्षा में",
    highRiskFlagged: "उच्च जोखिम चिन्हित",
    ruleSubPrefix: "नियम: बीपी ≥",
    recentPatientVisits: "हाल की मरीज़ विज़िट",
    recentVisitsHint:
      "विवरण देखने, संपादित करने या पिछली विज़िट का इतिहास देखने के लिए किसी भी कार्ड पर टैप करें।",
    seeAll: "सभी देखें",
    noVisitsYet: "अभी तक कोई विज़िट दर्ज नहीं हुई है",
    noVisitsSub: "अपनी पहली मरीज़ होम विज़िट बोलकर या लिखकर दर्ज करें।",
    followUpReminders: "आगामी फॉलो-अप अनुस्मारक",
    allRecordsLink: "सभी रिकॉर्ड",
    noFollowUps: "अभी तक कोई आगामी फॉलो-अप तिथि निर्धारित नहीं है।",
    scheduledFollowUpFallback: "निर्धारित फॉलो-अप जांच",
    dailyVisitSummary: "दैनिक विज़िट सारांश",
    snapshotFor: "आज का विवरण:",
    visitsLoggedToday: "आज दर्ज होम विज़िट",
    highBpToday: "आज के उच्च बीपी अलर्ट",
    followUpsAhead: "आगामी फॉलो-अप विज़िट",
    privacyNoticeTitle: "प्रोटोटाइप गोपनीयता और स्टोरेज सूचना",
    privacyNoticeBody:
      "यह प्रोटोटाइप डेटा केवल आपके ब्राउज़र के LocalStorage में सहेजा जाता है (यह एन्क्रिप्टेड नहीं है और अन्य उपकरणों से साझा नहीं होता)। वास्तविक उपयोग के लिए सुरक्षित सर्वर, प्रमाणीकरण, एन्क्रिप्शन, मरीज़ की सहमति और क्लिनिकल सत्यापन आवश्यक है।",
    footerText:
      "आशा वॉइस रजिस्टर · कम कागज़ी काम। बेहतर रिकॉर्ड। त्वरित ध्यान। · केवल LocalStorage प्रोटोटाइप; सुरक्षित साझा डेटाबेस या चिकित्सा निदान नहीं।",

    voiceEntryTitle: "आवाज़ से मरीज़ एंट्री",
    voiceEntrySubtitle:
      "माइक्रोफ़ोन दबाएं और हिंदी या किसी भारतीय क्षेत्रीय भाषा में बोलें, या नीचे मैन्युअल टेक्स्ट दर्ज करें।",
    confirmTitle: "विवरण जांचें और आवाज़ से पुष्टि करें",
    editTitle: "मरीज़ विज़िट विवरण संपादित करें",
    reviewSubtitle:
      "सेव करने से पहले निकाले गए विवरण जांचें। जो जानकारी बोली नहीं गई है वह खाली रहती है।",
    backToDashboard: "डैशबोर्ड",
    backToVoice: "आवाज़ एंट्री पर वापस",
    geminiEnabledInfo:
      "सर्वर पर वैकल्पिक Gemini AI सक्रिय है; उपलब्ध न होने पर स्थानीय नियम-आधारित पार्सर अपने आप काम करेगा।",
    localParserInfo:
      "बिना Gemini API कुंजी के चल रहा है: बिल्ट-इन स्थानीय बहु-भाषीय पार्सर से जानकारी निकाली जाएगी।",
    speechLangLabel: "बोलने की भाषा चुनें",
    groupPrimary: "मुख्य भाषाएँ",
    groupBihar: "बिहार और झारखंड की भाषाएँ",
    groupHindiBelt: "उत्तर और मध्य भारत की बोलियाँ",
    groupRegional: "अन्य भारतीय क्षेत्रीय भाषाएँ",
    statusPrefix: "स्थिति:",
    readyHindiStatus: "बोलने के लिए तैयार",
    manualModeStatus: "मैन्युअल एंट्री मोड (ब्राउज़र समर्थित नहीं)",
    stoppedStatus: "रिकॉर्डिंग रुक गई। नीचे टेक्स्ट जांचें या सुधारें।",
    listeningStatus: "सुन रहे हैं",
    capturedStatus:
      "आवाज़ दर्ज हो गई। और जोड़ने के लिए फिर माइक दबाएं या विवरण निकालें।",
    sampleLoadedStatus: "उदाहरण वाक्य लोड हो गया। विवरण निकालें या संपादित करें।",
    clearedStatus: "साफ़ किया गया। बोलने के लिए तैयार।",
    tapMicPrompt: "माइक्रोफ़ोन दबाएं और स्वाभाविक रूप से बोलें",
    speechUnsupportedTitle: "इस ब्राउज़र में वॉइस रिकॉग्निशन उपलब्ध नहीं है",
    speechHelpText:
      "नाम, उम्र, गाँव, गर्भावस्था का महीना, बीपी, लक्षण, दवा और अगली जांच बोलें। ब्राउज़र वॉइस रिकॉग्निशन के लिए इंटरनेट आवश्यक है।",
    unsupportedFallbackBanner:
      "इस ब्राउज़र में Web Speech API उपलब्ध नहीं है — आप नीचे मैन्युअल टेक्स्ट या फॉर्म का उपयोग कर सकते हैं।",
    unsupportedFallbackHint:
      "आप नीचे टेक्स्ट लिख सकते हैं, उदाहरण वाक्य चुन सकते हैं, या सीधे मैन्युअल फॉर्म खोल सकते हैं।",
    transcriptLabel: "लाइव ट्रांसक्रिप्ट (निकालने से पहले संपादन योग्य)",
    charsLabel: "अक्षर",
    transcriptPlaceholder:
      'उदाहरण: "सुनीता देवी, उम्र 28 साल, गाँव रामपुर। गर्भावस्था का छठा महीना है। ब्लड प्रेशर 150 बटा 95 है। अगली जांच पांच दिन बाद।"',
    clearBtn: "साफ़ करें",
    retryBtn: "फिर से बोलें",
    manualFormBtn: "मैन्युअल फॉर्म",
    extractBtn: "मरीज़ विवरण निकालें",
    extractingBtn: "विवरण निकाला जा रहा है…",
    samplePhrasesTitle: "क्षेत्रीय भाषा उदाहरण (टैप करके आज़माएं)",
    samplePhrasesSubtitle:
      "हिंदी, हिंग्लिश, भोजपुरी, मैथिली, मराठी, बांग्ला, राजस्थानी और अंग्रेजी के उदाहरण शामिल हैं।",

    voiceConfirmationHeading: "आवाज़ पुष्टि (SpeechSynthesis)",
    voiceConfirmationHint:
      "यदि डिवाइस पर आवाज़ उपलब्ध न हो, तो नीचे लिखित पुष्टि हमेशा दिखाई देती है।",
    readAloudBtn: "बोलकर सुनें",
    stopAudioBtn: "आवाज़ रोकें",
    noHindiVoiceWarning:
      "इस डिवाइस पर अलग से क्षेत्रीय आवाज़ नहीं मिली; डिफ़ॉल्ट आवाज़ और नीचे लिखित पुष्टि दिखाई जा रही है।",
    extractedDetailsHeading: "निकाले गए मरीज़ विज़िट विवरण",
    sourceGemini: "Gemini AI",
    sourceManual: "मैन्युअल एंट्री",
    sourceLocal: "स्थानीय पार्सर",
    missingPleaseEdit: "जानकारी उपलब्ध नहीं — कृपया लिखें",
    notSpecified: "स्पष्ट नहीं",
    noneStated: "नहीं बताया गया",
    noneRecorded: "दर्ज नहीं",
    patientNameLabel: "मरीज़ का नाम",
    patientNamePlaceholder: "जैसे: सुनीता देवी",
    ageLabel: "उम्र (साल)",
    ageGenderLabel: "उम्र / लिंग",
    yearsShort: "साल",
    genderLabel: "लिंग",
    genderFemale: "महिला",
    genderMale: "पुरुष",
    genderOther: "अन्य",
    villageLabel: "गाँव / पता",
    villagePlaceholder: "जैसे: रामपुर",
    visitDateLabel: "विज़िट की तिथि",
    pregnancyStatusLabel: "गर्भावस्था स्थिति",
    pregnantYes: "गर्भवती",
    pregnantNo: "गर्भवती नहीं",
    pregnantMonthUnspecified: "गर्भवती (महीना स्पष्ट नहीं)",
    pregnancyMonthLabel: "गर्भावस्था का महीना (यदि लागू हो)",
    pregnancyMonthPlaceholder: "1–10 महीने",
    bpLabel: "ब्लड प्रेशर (mmHg)",
    bpSystolicLabel: "ऊपरी (Systolic)",
    bpDiastolicLabel: "निचला (Diastolic)",
    symptomsLabel: "लक्षण",
    addSymptomPlaceholder: "अन्य लक्षण जोड़ें...",
    vaccinationsLabel: "टीकाकरण विवरण",
    addVaccinePlaceholder: "टीका जोड़ें...",
    servicesLabel: "दवाइयाँ / सलाह",
    addServicePlaceholder: "दवा या सलाह जोड़ें...",
    addBtn: "जोड़ें",
    followUpDateLabel: "अगली जांच (फॉलो-अप) तिथि",
    followUpNoteLabel: "फॉलो-अप समय / टिप्पणी",
    followUpNotePlaceholder: "जैसे: 5 दिन बाद",
    additionalNotesLabel: "अतिरिक्त टिप्पणियाँ",
    additionalNotesPlaceholder: "अन्य अवलोकन या रेफरल नोट्स लिखें...",
    originalTranscriptLabel: "मूल आवाज़ ट्रांसक्रिप्ट",
    saveRecordBtn: "हाँ, रिकॉर्ड सेव करें",
    editDetailsBtn: "नहीं, विवरण बदलें",

    highBpBadge: "उच्च बीपी अलर्ट",
    normalBpBadge: "सामान्य सीमा में",
    noBpBadge: "बीपी दर्ज नहीं",
    highBpBannerTitle: "उच्च रक्तचाप प्रोटोटाइप चेतावनी",
    highBpAttentionMsg:
      "ध्यान दें: इस रीडिंग की किसी योग्य स्वास्थ्य विशेषज्ञ द्वारा समय पर जांच आवश्यक है।",
    highBpActionMsg:
      "सुझावित कदम: अपने अनुमोदित स्थानीय पीएचसी प्रोटोकॉल के अनुसार तुरंत पीएचसी सुपरवाइज़र या चिकित्सा अधिकारी से संपर्क करें।",
    prototypeThresholdPrefix: "प्रोटोटाइप नियम लागू",
    prototypeDisclaimer:
      "यह केवल एक उदाहरण प्रोटोटाइप संकेत है — कोई चिकित्सा निदान या क्लिनिकल सत्यापित प्रोटोकॉल नहीं। इसके आधार पर स्वयं दवा न दें।",

    viewBtn: "देखें",
    pendingReviewBadge: "समीक्षा लंबित",
    reviewedBadge: "समीक्षित",
    demoDataBadge: "डेमो डेटा",
    villagePrefix: "गाँव",
    pregnantShort: "माह गर्भ",
    bpShort: "बीपी",
    symptomsShort: "लक्षण",
    careShort: "सेवाएँ",
    followUpShort: "फॉलो-अप",
    recordsTitle: "मरीज़ों के रिकॉर्ड",
    recordsSubtitle:
      "नाम से खोजें, गाँव या जोखिम स्थिति से फ़िल्टर करें, विज़िट इतिहास देखें या CSV डाउनलोड करें।",
    exportCsv: "CSV डाउनलोड",
    resetDemoBtn: "डेमो रीसेट",
    newVisitBtn: "नई विज़िट",
    searchPatientPlaceholder: "मरीज़ का नाम खोजें...",
    allVillages: "सभी गाँव",
    todayBtn: "आज",
    allStatuses: "सभी स्थितियाँ",
    showingCountPrefix: "दिखा रहे हैं",
    ofLabel: "में से",
    recordsWord: "रिकॉर्ड",
    clearFilters: "फ़िल्टर हटाएं",
    noMatchingRecords: "कोई मिलता-जुलता रिकॉर्ड नहीं मिला",
    noMatchingSub:
      "खोज या गाँव/स्थिति फ़िल्टर साफ़ करें, या नई मरीज़ विज़िट दर्ज करें।",
    visitHistoryTitle: "पिछली विज़िट इतिहास",
    currentlyViewing: "(वर्तमान में देख रहे हैं)",
    demoRecordDesc: "डेमो डेटा — प्रदर्शन के लिए उदाहरण रिकॉर्ड।",
    savedRecordDesc: "सहेजा गया आशा होम विज़िट रिकॉर्ड।",
    editRecordBtn: "रिकॉर्ड संपादित करें",
    closeBtn: "बंद करें",
    saveChangesBtn: "बदलाव सेव करें",
    cancelBtn: "रद्द करें",
    editRecordTitle: "रिकॉर्ड संपादित करें",
    deleteConfirmTitle: "क्या मरीज़ रिकॉर्ड हटाएं?",
    deleteConfirmDesc:
      "क्या आप वाकई इस विज़िट रिकॉर्ड को हटाना चाहते हैं? इसे वापस नहीं लाया जा सकेगा।",
    deleteRecordBtn: "रिकॉर्ड हटाएं",
    keepRecordBtn: "रिकॉर्ड रखें",
    resetConfirmTitle: "क्या उदाहरण डेमो रिकॉर्ड वापस लाएं?",
    resetConfirmDesc:
      "इससे वर्तमान LocalStorage रिकॉर्ड हट जाएंगे और डिफ़ॉल्ट डेमो डेटा लोड हो जाएगा।",
    restoreDemoBtn: "डेमो डेटा वापस लाएं",

    supervisorEyebrow: "प्राथमिक स्वास्थ्य केंद्र · सुपरवाइज़र समीक्षा कंसोल",
    supervisorTitle: "पीएचसी सुपरवाइज़र डैशबोर्ड",
    supervisorSubtitle:
      "आशा प्रविष्टियों की निगरानी करें, लंबित विज़िट जांचें और उच्च बीपी प्रोटोटाइप अलर्ट देखें।",
    demoMarkedTitle: "डेमो डेटा स्पष्ट रूप से चिन्हित",
    demoMarkedSub: "प्रोटोटाइप LocalStorage से चलता है।",
    totalVisits: "कुल विज़िट",
    uniquePatientsSub: "रजिस्टर में कुल मरीज़",
    acrossSubmissionsSub: "सभी आशा प्रविष्टियों में",
    recordsNeedingReview: "समीक्षा के लिए लंबित",
    pendingSignoffSub: "सुपरवाइज़र सत्यापन बाकी",
    highBpFlags: "उच्च बीपी प्रोटोटाइप अलर्ट",
    bpRuleConfigTitle: "कॉन्फ़िगर करने योग्य प्रोटोटाइप बीपी नियम",
    bpRuleConfigDesc:
      "ऊपरी बीपी ≥ सीमा या निचला बीपी ≥ सीमा होने पर विज़िट में प्रोटोटाइप अलर्ट दिखेगा।",
    systolicMmhg: "ऊपरी (mmHg)",
    diastolicMmhg: "निचला (mmHg)",
    applyRuleBtn: "नियम लागू करें",
    resetRuleBtn: "रीसेट (140/90)",
    recentSubmissions: "हाल की आशा प्रविष्टियाँ",
    recentSubmissionsSub: "रजिस्टर में दर्ज नवीनतम क्षेत्रीय विज़िट।",
    noSubmissions: "अभी कोई प्रविष्टि नहीं है।",
    registerTableTitle: "मरीज़ विज़िट रजिस्टर तालिका",
    registerTableSub:
      "पूरा विवरण देखने या समीक्षित चिन्हित करने के लिए किसी भी पंक्ति पर क्लिक करें।",
    allSubmissionsOpt: "सभी प्रविष्टियाँ",
    highBpOnlyOpt: "केवल उच्च बीपी अलर्ट",
    needsReviewOnlyOpt: "केवल समीक्षा लंबित",
    colPatient: "मरीज़",
    colVillage: "गाँव",
    colVisitDate: "तिथि",
    colBp: "बीपी (mmHg)",
    colFlag: "प्रोटोटाइप अलर्ट",
    colReview: "समीक्षा",
    markReviewedBtn: "समीक्षित करें",
    markPendingBtn: "लंबित करें",
    openInRecordsBtn: "रिकॉर्ड में खोलें",
    unnamedPatient: "अनाम मरीज़",

    toastHighBpTitle: "रिकॉर्ड सेव — उच्च बीपी प्रोटोटाइप अलर्ट सक्रिय",
    toastSavedTitle: "रिकॉर्ड सेव हो गया",
    toastUpdatedTitle: "रिकॉर्ड अपडेट हो गया",
    toastDeletedTitle: "रिकॉर्ड हटाया गया",
    toastDemoRestoredTitle: "डेमो डेटा वापस आ गया",
    toastThresholdTitle: "प्रोटोटाइप बीपी सीमा अपडेट हो गई",
  },

  bho: {
    appTitle: "आशा वॉइस रजिस्टर",
    tagline: "कम कागज़ी काम। बेहतर रिकॉर्ड। झटपट ध्यान।",
    navDashboard: "डैशबोर्ड",
    navVoice: "आवाज़ एंट्री",
    navRecords: "मरीज़ रिकॉर्ड",
    navSupervisor: "सुपरवाइज़र",
    navRecordCta: "रिकॉर्डिंग शुरू करीं",
    greetingTitle: "प्रणाम, सुनीता जी",
    greetingSubtitle:
      "कागज के रजिस्टर लिखे के बदले भोजपुरी, हिंदी भा कवनो क्षेत्रीय भाषा में बोल के मरीज़ के विज़िट दर्ज करीं—जानकारी अपने आप सहेजा जाला आ बढ़ल बीपी के जांच होला।",
    startVoiceRecording: "बोल के रिकॉर्ड शुरू करीं",
    manualFormEntry: "हाथ से फॉर्म भरीं",
    totalPatientsRegistered: "कुल दर्ज मरीज़",
    totalVisitsSub: "कुल विज़िट रिकॉर्ड",
    todaysHomeVisits: "आज के घर-विज़िट",
    pendingRecords: "जांच खातिर बाकी",
    awaitingReviewSub: "सुपरवाइज़र के जांच बाकी बा",
    highRiskFlagged: "उच्च जोखिम चिन्हित",
    ruleSubPrefix: "नियम: बीपी ≥",
    recentPatientVisits: "हाल के मरीज़ विज़िट",
    recentVisitsHint:
      "पूरा विवरण देखे, बदले भा पहिले के विज़िट देखे खातिर कवनो कार्ड प टैप करीं।",
    seeAll: "सब देखीं",
    noVisitsYet: "अबहीं कवनो विज़िट दर्ज नइखे भइल",
    noVisitsSub: "बोल के भा लिख के पहिला मरीज़ विज़िट दर्ज करीं।",
    followUpReminders: "आगे के जांच याददाश्त",
    allRecordsLink: "सब रिकॉर्ड",
    noFollowUps: "अबहीं कवनो आगे के जांच तारीख तय नइखे।",
    scheduledFollowUpFallback: "तय फॉलो-अप जांच",
    dailyVisitSummary: "रोज़ाना विज़िट सारांश",
    snapshotFor: "आज के हाल:",
    visitsLoggedToday: "आज दर्ज घर-विज़िट",
    highBpToday: "आज के हाई-बीपी अलर्ट",
    followUpsAhead: "आगे तय फॉलो-अप",
    privacyNoticeTitle: "प्रोटोटाइप गोपनीयता आ स्टोरेज सूचना",
    privacyNoticeBody:
      "ई प्रोटोटाइप डेटा खाली रउआ ब्राउज़र के LocalStorage में रहेला (एन्क्रिप्टेड नइखे आ दोसरा फोन प ना जाई)। असल काम खातिर सुरक्षित सर्वर, लॉगिन, एन्क्रिप्शन आ डॉक्टरी जांच जरूरी बा।",
    footerText:
      "आशा वॉइस रजिस्टर · कम कागज़ी काम। बेहतर रिकॉर्ड। झटपट ध्यान। · खाली LocalStorage प्रोटोटाइप।",

    voiceEntryTitle: "आवाज़ से मरीज़ एंट्री",
    voiceEntrySubtitle:
      "माइक दबाईं आ भोजपुरी, हिंदी भा कवनो भारतीय क्षेत्रीय भाषा में बोलीं, ना त नीचे लिख के भरीं।",
    confirmTitle: "विवरण जांचीं आ आवाज़ से पक्का करीं",
    editTitle: "मरीज़ विज़िट विवरण सुधारीं",
    reviewSubtitle:
      "सेव करे से पहिले निकालल जानकारी जांचीं। जवन बात ना बोलल गइल उ खाली रही।",
    backToDashboard: "डैशबोर्ड",
    backToVoice: "आवाज़ एंट्री प वापस",
    geminiEnabledInfo:
      "सर्वर प Gemini AI चालू बा; ना चले प स्थानीय नियम-पार्सर अपने आप काम करी।",
    localParserInfo:
      "बिना Gemini API चाबी के चल रहल बा: स्थानीय बहु-भाषीय पार्सर से जानकारी निकाली जाई।",
    speechLangLabel: "बोले के भाषा चुनीं",
    groupPrimary: "मुख्य भाषा",
    groupBihar: "बिहार आ झारखंड के भाषा",
    groupHindiBelt: "उत्तर आ मध्य भारत के बोली",
    groupRegional: "बाकी भारतीय क्षेत्रीय भाषा",
    statusPrefix: "स्थिति:",
    readyHindiStatus: "बोले खातिर तैयार",
    manualModeStatus: "मैन्युअल एंट्री मोड (ब्राउज़र सपोर्ट नइखे)",
    stoppedStatus: "रिकॉर्डिंग रुक गइल। नीचे लिखल बात जांचीं भा सुधारीं।",
    listeningStatus: "सुनत बानी",
    capturedStatus: "आवाज़ लिखा गइल। अउरी जोड़े खातिर माइक दबाईं भा विवरण निकालीं।",
    sampleLoadedStatus: "उदाहरण वाक्य लोड हो गइल। विवरण निकालीं भा सुधारीं।",
    clearedStatus: "साफ़ हो गइल। बोले खातिर तैयार।",
    tapMicPrompt: "माइक दबाईं आ साफ-साफ बोलीं",
    speechUnsupportedTitle: "एह ब्राउज़र में वॉइस रिकॉग्निशन नइखे",
    speechHelpText:
      "नाम, उमिर, गाँव, गर्भ के महीना, बीपी, लक्षण, दवाई आ अगिला जांच बोलीं। ब्राउज़र वॉइस खातिर इंटरनेट जरूरी बा।",
    unsupportedFallbackBanner:
      "एह ब्राउज़र में Web Speech API नइखे — नीचे लिख के भा फॉर्म से भरीं।",
    unsupportedFallbackHint:
      "रउआ नीचे लिख सकीले, उदाहरण वाक्य चुन सकीले भा सीधे फॉर्म खोल सकीले।",
    transcriptLabel: "लाइव लिखावट (निकाले से पहिले सुधार सकत बानी)",
    charsLabel: "अक्षर",
    transcriptPlaceholder:
      'उदाहरण: "फूलमती देवी, उमिर 26 बरिस, गाँव सोनपुर, पेट से सातवा महीना बा, बीपी 148 बटा 94 बा, सूजन और मुड़ी दर्द बा, आयरन के गोली दिहल गईल।"',
    clearBtn: "साफ़ करीं",
    retryBtn: "फेर से बोलीं",
    manualFormBtn: "मैन्युअल फॉर्म",
    extractBtn: "मरीज़ विवरण निकालीं",
    extractingBtn: "जानकारी निकालल जा रहल बा…",
    samplePhrasesTitle: "क्षेत्रीय भाषा उदाहरण (टैप करके आजमाईं)",
    samplePhrasesSubtitle:
      "भोजपुरी, मैथिली, हिंदी, हिंग्लिश, मराठी, बांग्ला आ राजस्थानी के उदाहरण शामिल बा।",

    voiceConfirmationHeading: "आवाज़ पुष्टि (SpeechSynthesis)",
    voiceConfirmationHint:
      "अगर डिवाइस में आवाज़ ना चली त नीचे लिखल बात हमेशा देखाई दी।",
    readAloudBtn: "बोल के सुनीं",
    stopAudioBtn: "आवाज़ रोकीं",
    noHindiVoiceWarning:
      "एह डिवाइस प अलग से क्षेत्रीय आवाज़ ना मिलल; डिफ़ॉल्ट आवाज़ आ नीचे लिखल बात देखावल जा रहल बा।",
    extractedDetailsHeading: "निकालल गइल मरीज़ विवरण",
    sourceGemini: "Gemini AI",
    sourceManual: "हाथ से भरल",
    sourceLocal: "स्थानीय पार्सर",
    missingPleaseEdit: "जानकारी नइखे — कृपया लिखीं",
    notSpecified: "साफ़ नइखे",
    noneStated: "ना बतावल गइल",
    noneRecorded: "दर्ज नइखे",
    patientNameLabel: "मरीज़ के नाम",
    patientNamePlaceholder: "जइसे: फूलमती देवी",
    ageLabel: "उमिर (बरिस)",
    ageGenderLabel: "उमिर / लिंग",
    yearsShort: "बरिस",
    genderLabel: "लिंग",
    genderFemale: "महिला",
    genderMale: "पुरुष",
    genderOther: "अन्य",
    villageLabel: "गाँव / पता",
    villagePlaceholder: "जइसे: सोनपुर",
    visitDateLabel: "विज़िट के तारीख",
    pregnancyStatusLabel: "गर्भावस्था स्थिति",
    pregnantYes: "गर्भवती (पेट से)",
    pregnantNo: "गर्भवती ना",
    pregnantMonthUnspecified: "गर्भवती (महीना साफ़ नइखे)",
    pregnancyMonthLabel: "गर्भ के महीना (अगर होखे त)",
    pregnancyMonthPlaceholder: "1–10 महीना",
    bpLabel: "ब्लड प्रेशर (mmHg)",
    bpSystolicLabel: "ऊपरी (Systolic)",
    bpDiastolicLabel: "निचला (Diastolic)",
    symptomsLabel: "लक्षण",
    addSymptomPlaceholder: "दोसर लक्षण जोड़ीं...",
    vaccinationsLabel: "टीका / सुई विवरण",
    addVaccinePlaceholder: "टीका के नाम जोड़ीं...",
    servicesLabel: "दवाई / सलाह",
    addServicePlaceholder: "दवाई भा सलाह जोड़ीं...",
    addBtn: "जोड़ीं",
    followUpDateLabel: "अगिला जांच के तारीख",
    followUpNoteLabel: "अगिला जांच समय / नोट",
    followUpNotePlaceholder: "जइसे: 5 दिन बाद",
    additionalNotesLabel: "अउरी टिप्पणी",
    additionalNotesPlaceholder: "घर-विज़िट के दोसर बात लिखीं...",
    originalTranscriptLabel: "असली आवाज़ लिखावट",
    saveRecordBtn: "हाँ, रिकॉर्ड सेव करीं",
    editDetailsBtn: "ना, विवरण बदलीं",

    highBpBadge: "उच्च बीपी अलर्ट",
    normalBpBadge: "सामान्य सीमा में",
    noBpBadge: "बीपी दर्ज नइखे",
    highBpBannerTitle: "उच्च रक्तचाप प्रोटोटाइप चेतावनी",
    highBpAttentionMsg:
      "ध्यान दीं: एह रीडिंग के कवनो योग्य डॉक्टर भा स्वास्थ्य कर्मी से समय प जांच जरूरी बा।",
    highBpActionMsg:
      "सलाह: अपना पीएचसी नियम के अनुसार तुरंत पीएचसी सुपरवाइज़र भा डॉक्टर से संपर्क करीं।",
    prototypeThresholdPrefix: "प्रोटोटाइप नियम लागू",
    prototypeDisclaimer:
      "ई खाली उदाहरण प्रोटोटाइप संकेत ह — कवनो डॉक्टरी जांच भा इलाज के सलाह ना ह।",

    viewBtn: "देखीं",
    pendingReviewBadge: "जांच बाकी",
    reviewedBadge: "जांच हो गइल",
    demoDataBadge: "डेमो डेटा",
    villagePrefix: "गाँव",
    pregnantShort: "माह गर्भ",
    bpShort: "बीपी",
    symptomsShort: "लक्षण",
    careShort: "सेवा",
    followUpShort: "अगिला जांच",
    recordsTitle: "मरीज़ के रिकॉर्ड",
    recordsSubtitle:
      "नाम से खोजीं, गाँव भा जोखिम से छांटीं, इतिहास देखीं भा CSV डाउनलोड करीं।",
    exportCsv: "CSV डाउनलोड",
    resetDemoBtn: "डेमो रीसेट",
    newVisitBtn: "नया विज़िट",
    searchPatientPlaceholder: "मरीज़ के नाम खोजीं...",
    allVillages: "सब गाँव",
    todayBtn: "आज",
    allStatuses: "सब स्थिति",
    showingCountPrefix: "देखावल जा रहल बा",
    ofLabel: "में से",
    recordsWord: "रिकॉर्ड",
    clearFilters: "फ़िल्टर हटाईं",
    noMatchingRecords: "कवनो मिलत रिकॉर्ड ना मिलल",
    noMatchingSub: "खोज भा गाँव फ़िल्टर हटाईं भा नया विज़िट दर्ज करीं।",
    visitHistoryTitle: "पहिले के विज़िट इतिहास",
    currentlyViewing: "(अभि देख रहल बानी)",
    demoRecordDesc: "डेमो डेटा — देखावे खातिर उदाहरण रिकॉर्ड।",
    savedRecordDesc: "सेव भइल आशा घर-विज़िट रिकॉर्ड।",
    editRecordBtn: "रिकॉर्ड बदलीं",
    closeBtn: "बंद करीं",
    saveChangesBtn: "बदलाव सेव करीं",
    cancelBtn: "रद्द करीं",
    editRecordTitle: "रिकॉर्ड बदलीं",
    deleteConfirmTitle: "का मरीज़ रिकॉर्ड हटाईं?",
    deleteConfirmDesc: "का रउआ सच में ई रिकॉर्ड हटावल चाहत बानी? बाद में ना मिली।",
    deleteRecordBtn: "रिकॉर्ड हटाईं",
    keepRecordBtn: "रिकॉर्ड राखीं",
    resetConfirmTitle: "का डेमो रिकॉर्ड वापस लाईं?",
    resetConfirmDesc: "एहसे अभी के LocalStorage रिकॉर्ड हट जाई आ डेमो डेटा लोड हो जाई।",
    restoreDemoBtn: "डेमो डेटा वापस लाईं",

    supervisorEyebrow: "प्राथमिक स्वास्थ्य केंद्र · सुपरवाइज़र कंसोल",
    supervisorTitle: "पीएचसी सुपरवाइज़र डैशबोर्ड",
    supervisorSubtitle:
      "आशा के रिकॉर्ड देखीं, बाकी जांच पूरा करीं आ उच्च बीपी अलर्ट देखीं।",
    demoMarkedTitle: "डेमो डेटा अलग से चिन्हित बा",
    demoMarkedSub: "प्रोटोटाइप LocalStorage से चलेला।",
    totalVisits: "कुल विज़िट",
    uniquePatientsSub: "रजिस्टर में कुल मरीज़",
    acrossSubmissionsSub: "सब आशा प्रविष्टि में",
    recordsNeedingReview: "जांच खातिर बाकी",
    pendingSignoffSub: "सुपरवाइज़र के मुहर बाकी",
    highBpFlags: "उच्च बीपी अलर्ट",
    bpRuleConfigTitle: "बदले लायक प्रोटोटाइप बीपी नियम",
    bpRuleConfigDesc:
      "ऊपरी बीपी ≥ सीमा भा निचला बीपी ≥ सीमा भइला प अलर्ट देखाई दी।",
    systolicMmhg: "ऊपरी (mmHg)",
    diastolicMmhg: "निचला (mmHg)",
    applyRuleBtn: "नियम लागू करीं",
    resetRuleBtn: "रीसेट (140/90)",
    recentSubmissions: "हाल के आशा प्रविष्टि",
    recentSubmissionsSub: "रजिस्टर में दर्ज नया गाँव-विज़िट।",
    noSubmissions: "अभी कवनो प्रविष्टि नइखे।",
    registerTableTitle: "मरीज़ विज़िट रजिस्टर तालिका",
    registerTableSub: "पूरा विवरण देखे भा जांच पूरा करे खातिर कवनो लाइन प क्लिक करीं।",
    allSubmissionsOpt: "सब प्रविष्टि",
    highBpOnlyOpt: "खाली उच्च बीपी अलर्ट",
    needsReviewOnlyOpt: "खाली जांच बाकी",
    colPatient: "मरीज़",
    colVillage: "गाँव",
    colVisitDate: "तारीख",
    colBp: "बीपी (mmHg)",
    colFlag: "प्रोटोटाइप अलर्ट",
    colReview: "जांच",
    markReviewedBtn: "जांच हो गइल",
    markPendingBtn: "बाकी राखीं",
    openInRecordsBtn: "रिकॉर्ड में खोलीं",
    unnamedPatient: "बिना नाम के मरीज़",

    toastHighBpTitle: "रिकॉर्ड सेव भइल — उच्च बीपी अलर्ट चालू",
    toastSavedTitle: "रिकॉर्ड सेव हो गइल",
    toastUpdatedTitle: "रिकॉर्ड अपडेट हो गइल",
    toastDeletedTitle: "रिकॉर्ड हट गइल",
    toastDemoRestoredTitle: "डेमो डेटा वापस आ गइल",
    toastThresholdTitle: "बीपी नियम सीमा अपडेट भइल",
  },

  mr: {
    appTitle: "आशा व्हॉइस रजिस्टर",
    tagline: "कमी कागदपत्रे. उत्तम नोंदी. जलद दक्षता.",
    navDashboard: "डॅशबोर्ड",
    navVoice: "आवाज नोंद",
    navRecords: "रुग्ण नोंदी",
    navSupervisor: "पर्यवेक्षक",
    navRecordCta: "रेकॉर्डिंग सुरू करा",
    greetingTitle: "नमस्कार, सुनीता ताई",
    greetingSubtitle:
      "कागदी रजिस्टर लिहिण्याऐवजी मराठी, हिंदी किंवा प्रादेशिक भाषेत बोलून गृहभेटीची नोंद करा—माहिती आपोआप व्यवस्थित होते आणि उच्च रक्तदाब तपासला जातो.",
    startVoiceRecording: "व्हॉइस रेकॉर्डिंग सुरू करा",
    manualFormEntry: "मॅन्युअल फॉर्म भरा",
    totalPatientsRegistered: "एकूण नोंदणीकृत रुग्ण",
    totalVisitsSub: "एकूण भेट नोंदी",
    todaysHomeVisits: "आजच्या गृहभेटी",
    pendingRecords: "पुनरावलोकन प्रलंबित",
    awaitingReviewSub: "पर्यवेक्षक तपासणीची प्रतीक्षा",
    highRiskFlagged: "उच्च जोखीम चिन्हांकित",
    ruleSubPrefix: "नियम: बीपी ≥",
    recentPatientVisits: "अलीकडील रुग्ण भेटी",
    recentVisitsHint: "तपशील पाहण्यासाठी, बदलण्यासाठी किंवा इतिहास पाहण्यासाठी कार्डवर टॅप करा.",
    seeAll: "सर्व पहा",
    noVisitsYet: "अद्याप कोणतीही भेट नोंदवली नाही",
    noVisitsSub: "आवाजाने किंवा फॉर्मद्वारे पहिली रुग्ण गृहभेट नोंदवा.",
    followUpReminders: "आगामी फॉलो-अप स्मरणपत्रे",
    allRecordsLink: "सर्व नोंदी",
    noFollowUps: "अद्याप कोणतीही आगामी फॉलो-अप तारीख नाही.",
    scheduledFollowUpFallback: "नियोजित फॉलो-अप तपासणी",
    dailyVisitSummary: "दैनिक भेट सारांश",
    snapshotFor: "आजचा आढावा:",
    visitsLoggedToday: "आज नोंदवलेल्या गृहभेटी",
    highBpToday: "आजचे उच्च बीपी इशारे",
    followUpsAhead: "पुढील फॉलो-अप भेटी",
    privacyNoticeTitle: "प्रोटोटाइप गोपनीयता व साठवणूक सूचना",
    privacyNoticeBody:
      "हा प्रोटोटाइप डेटा फक्त तुमच्या ब्राउझरच्या LocalStorage मध्ये साठवला जातो (एन्क्रिप्टेड नाही आणि इतर डिव्हाइसवर शेअर होत नाही). प्रत्यक्ष वापरासाठी सुरक्षित सर्व्हर, लॉगिन आणि वैद्यकीय पडताळणी आवश्यक आहे.",
    footerText:
      "आशा व्हॉइस रजिस्टर · कमी कागदपत्रे. उत्तम नोंदी. जलद दक्षता. · फक्त LocalStorage प्रोटोटाइप.",

    voiceEntryTitle: "आवाजाद्वारे रुग्ण नोंद",
    voiceEntrySubtitle:
      "मायक्रोफोन दाबा आणि मराठी, हिंदी किंवा भारतीय प्रादेशिक भाषेत बोला, किंवा खाली टाइप करा.",
    confirmTitle: "तपशील तपासा व आवाजाने खात्री करा",
    editTitle: "रुग्ण भेट तपशील संपादित करा",
    reviewSubtitle:
      "जतन करण्यापूर्वी काढलेले तपशील तपासा. न बोललेली माहिती रिकामी राहते.",
    backToDashboard: "डॅशबोर्ड",
    backToVoice: "आवाज नोंदीकडे परत",
    geminiEnabledInfo:
      "सर्व्हरवर वैकल्पिक Gemini AI सक्रिय आहे; उपलब्ध नसल्यास स्थानिक नियम-आधारित पार्सर आपोआप काम करतो.",
    localParserInfo:
      "Gemini API की शिवाय कार्यरत: अंगभूत स्थानिक बहु-भाषिक पार्सरद्वारे माहिती काढली जाईल.",
    speechLangLabel: "बोलण्याची भाषा निवडा",
    groupPrimary: "मुख्य भाषा",
    groupBihar: "बिहार व झारखंड प्रादेशिक",
    groupHindiBelt: "उत्तर व मध्य भारत बोली",
    groupRegional: "इतर भारतीय प्रादेशिक भाषा",
    statusPrefix: "स्थिती:",
    readyHindiStatus: "बोलण्यासाठी तयार",
    manualModeStatus: "मॅन्युअल मोड (ब्राउझर समर्थित नाही)",
    stoppedStatus: "रेकॉर्डिंग थांबले. खालील मजकूर तपासा किंवा दुरुस्त करा.",
    listeningStatus: "ऐकत आहे",
    capturedStatus: "आवाज नोंदवला गेला. आणखी जोडण्यासाठी पुन्हा माइक दाबा किंवा तपशील काढा.",
    sampleLoadedStatus: "नमुना वाक्य लोड झाले. तपशील काढा किंवा संपादित करा.",
    clearedStatus: "साफ केले. बोलण्यासाठी तयार.",
    tapMicPrompt: "मायक्रोफोन दाबा आणि सहजपणे बोला",
    speechUnsupportedTitle: "या ब्राउझरमध्ये आवाज ओळख उपलब्ध नाही",
    speechHelpText:
      "नाव, वय, गाव, गरोदरपणाचा महिना, बीपी, लक्षणे, औषधे आणि पुढील तपासणी बोला. ब्राउझर व्हॉइससाठी इंटरनेट आवश्यक आहे.",
    unsupportedFallbackBanner:
      "या ब्राउझरमध्ये Web Speech API उपलब्ध नाही — खाली मॅन्युअल मजकूर किंवा फॉर्म वापरा.",
    unsupportedFallbackHint:
      "तुम्ही खाली टाइप करू शकता, नमुना वाक्य निवडू शकता किंवा थेट मॅन्युअल फॉर्म उघडू शकता.",
    transcriptLabel: "थेट मजकूर (माहिती काढण्यापूर्वी बदलता येतो)",
    charsLabel: "अक्षरे",
    transcriptPlaceholder:
      'उदाहरण: "मंगला पाटील, वय 25 वर्षे, गाव वाघोली, 6 महिने गरोदर, रक्तदाब 146/92, डोकेदुखी आहे, आयर्न गोळ्या दिल्या."',
    clearBtn: "साफ करा",
    retryBtn: "पुन्हा बोला",
    manualFormBtn: "मॅन्युअल फॉर्म",
    extractBtn: "रुग्ण तपशील काढा",
    extractingBtn: "तपशील काढला जात आहे…",
    samplePhrasesTitle: "प्रादेशिक भाषा नमुने (टॅप करून पहा)",
    samplePhrasesSubtitle:
      "मराठी, हिंदी, हिंग्लिश, भोजपुरी, मैथिली, बंगाली आणि राजस्थानी नमुने समाविष्ट आहेत.",

    voiceConfirmationHeading: "आवाज पुष्टी (SpeechSynthesis)",
    voiceConfirmationHint:
      "डिव्हाइसवर आवाज उपलब्ध नसल्यास खाली लिखित पुष्टी नेहमी दिसते.",
    readAloudBtn: "मोठ्याने ऐका",
    stopAudioBtn: "आवाज थांबवा",
    noHindiVoiceWarning:
      "या डिव्हाइसवर स्वतंत्र प्रादेशिक आवाज सापडला नाही; डीफॉल्ट आवाज व खाली लिखित पुष्टी दाखवली आहे.",
    extractedDetailsHeading: "काढलेला रुग्ण भेट तपशील",
    sourceGemini: "Gemini AI",
    sourceManual: "मॅन्युअल नोंद",
    sourceLocal: "स्थानिक पार्सर",
    missingPleaseEdit: "माहिती नाही — कृपया लिहा",
    notSpecified: "नमूद नाही",
    noneStated: "सांगितलेले नाही",
    noneRecorded: "नोंद नाही",
    patientNameLabel: "रुग्णाचे नाव",
    patientNamePlaceholder: "उदा. मंगला पाटील",
    ageLabel: "वय (वर्षे)",
    ageGenderLabel: "वय / लिंग",
    yearsShort: "वर्षे",
    genderLabel: "लिंग",
    genderFemale: "महिला",
    genderMale: "पुरुष",
    genderOther: "इतर",
    villageLabel: "गाव / पत्ता",
    villagePlaceholder: "उदा. वाघोली",
    visitDateLabel: "भेट तारीख",
    pregnancyStatusLabel: "गरोदरपण स्थिती",
    pregnantYes: "गरोदर",
    pregnantNo: "गरोदर नाही",
    pregnantMonthUnspecified: "गरोदर (महिना नमूद नाही)",
    pregnancyMonthLabel: "गरोदरपणाचा महिना (असल्यास)",
    pregnancyMonthPlaceholder: "1–10 महिने",
    bpLabel: "रक्तदाब / बीपी (mmHg)",
    bpSystolicLabel: "वरचा (Systolic)",
    bpDiastolicLabel: "खालचा (Diastolic)",
    symptomsLabel: "लक्षणे",
    addSymptomPlaceholder: "इतर लक्षण जोडा...",
    vaccinationsLabel: "लसीकरण तपशील",
    addVaccinePlaceholder: "लसीचे नाव जोडा...",
    servicesLabel: "औषधे / सल्ला",
    addServicePlaceholder: "औषध किंवा सल्ला जोडा...",
    addBtn: "जोडा",
    followUpDateLabel: "पुढील तपासणी तारीख",
    followUpNoteLabel: "पुढील तपासणी वेळ / टीप",
    followUpNotePlaceholder: "उदा. 5 दिवसांनंतर",
    additionalNotesLabel: "अतिरिक्त नोंदी",
    additionalNotesPlaceholder: "इतर निरीक्षणे किंवा संदर्भ नोंदी...",
    originalTranscriptLabel: "मूळ आवाज मजकूर",
    saveRecordBtn: "होय, नोंद जतन करा",
    editDetailsBtn: "नाही, तपशील बदला",

    highBpBadge: "उच्च बीपी इशारा",
    normalBpBadge: "सामान्य मर्यादेत",
    noBpBadge: "बीपी नोंद नाही",
    highBpBannerTitle: "उच्च रक्तदाब प्रोटोटाइप इशारा",
    highBpAttentionMsg:
      "लक्ष द्या: या नोंदीची पात्र आरोग्य तज्ज्ञाकडून वेळेत तपासणी आवश्यक आहे.",
    highBpActionMsg:
      "सुचवलेली कृती: तुमच्या मंजूर पीएचसी प्रक्रियेनुसार ताबडतोब पीएचसी पर्यवेक्षक किंवा वैद्यकीय अधिकाऱ्यांशी संपर्क साधा.",
    prototypeThresholdPrefix: "प्रोटोटाइप नियम लागू",
    prototypeDisclaimer:
      "हे केवळ उदाहरण प्रोटोटाइप चिन्ह आहे — वैद्यकीय निदान किंवा उपचार सूचना नाही.",

    viewBtn: "पहा",
    pendingReviewBadge: "तपासणी प्रलंबित",
    reviewedBadge: "तपासलेले",
    demoDataBadge: "डेमो डेटा",
    villagePrefix: "गाव",
    pregnantShort: "महिने गरोदर",
    bpShort: "बीपी",
    symptomsShort: "लक्षणे",
    careShort: "सेवा",
    followUpShort: "फॉलो-अप",
    recordsTitle: "रुग्ण नोंदी",
    recordsSubtitle:
      "नावाने शोधा, गाव किंवा जोखमीनुसार गाळा, इतिहास पहा किंवा CSV डाउनलोड करा.",
    exportCsv: "CSV डाउनलोड",
    resetDemoBtn: "डेमो रीसेट",
    newVisitBtn: "नवीन भेट",
    searchPatientPlaceholder: "रुग्णाचे नाव शोधा...",
    allVillages: "सर्व गावे",
    todayBtn: "आज",
    allStatuses: "सर्व स्थिती",
    showingCountPrefix: "दाखवत आहे",
    ofLabel: "पैकी",
    recordsWord: "नोंदी",
    clearFilters: "फिल्टर काढा",
    noMatchingRecords: "जुळणारी नोंद सापडली नाही",
    noMatchingSub: "शोध किंवा गाव फिल्टर साफ करा किंवा नवीन भेट नोंदवा.",
    visitHistoryTitle: "मागील भेटींचा इतिहास",
    currentlyViewing: "(सध्या पाहत आहात)",
    demoRecordDesc: "डेमो डेटा — प्रदर्शनासाठी नमुना नोंद.",
    savedRecordDesc: "जतन केलेली आशा गृहभेट नोंद.",
    editRecordBtn: "नोंद बदला",
    closeBtn: "बंद करा",
    saveChangesBtn: "बदल जतन करा",
    cancelBtn: "रद्द करा",
    editRecordTitle: "नोंद संपादित करा",
    deleteConfirmTitle: "रुग्ण नोंद हटवायची का?",
    deleteConfirmDesc: "तुम्हाला ही भेट नोंद नक्की काढायची आहे का? ती परत मिळवता येणार नाही.",
    deleteRecordBtn: "नोंद हटवा",
    keepRecordBtn: "नोंद ठेवा",
    resetConfirmTitle: "डेमो नोंदी परत आणायच्या का?",
    resetConfirmDesc: "यामुळे सध्याचा LocalStorage डेटा बदलून डीफॉल्ट डेमो नोंदी येतील.",
    restoreDemoBtn: "डेमो डेटा परत आणा",

    supervisorEyebrow: "प्राथमिक आरोग्य केंद्र · पर्यवेक्षक तपासणी कंसोल",
    supervisorTitle: "पीएचसी पर्यवेक्षक डॅशबोर्ड",
    supervisorSubtitle:
      "आशा नोंदींचे निरीक्षण करा, प्रलंबित भेटी तपासा आणि उच्च बीपी इशारे पहा.",
    demoMarkedTitle: "डेमो डेटा स्पष्टपणे चिन्हांकित",
    demoMarkedSub: "प्रोटोटाइप LocalStorage मधून चालतो.",
    totalVisits: "एकूण भेटी",
    uniquePatientsSub: "रजिस्टरमधील एकूण रुग्ण",
    acrossSubmissionsSub: "सर्व आशा नोंदींमधून",
    recordsNeedingReview: "तपासणीसाठी प्रलंबित",
    pendingSignoffSub: "पर्यवेक्षक स्वाक्षरी बाकी",
    highBpFlags: "उच्च बीपी प्रोटोटाइप इशारे",
    bpRuleConfigTitle: "बदलता येण्याजोगा प्रोटोटाइप बीपी नियम",
    bpRuleConfigDesc:
      "वरचा बीपी ≥ मर्यादा किंवा खालचा बीपी ≥ मर्यादा असल्यास इशारा दिसतो.",
    systolicMmhg: "वरचा (mmHg)",
    diastolicMmhg: "खालचा (mmHg)",
    applyRuleBtn: "नियम लागू करा",
    resetRuleBtn: "रीसेट (140/90)",
    recentSubmissions: "अलीकडील आशा नोंदी",
    recentSubmissionsSub: "रजिस्टरमधील ताज्या क्षेत्रीय भेटी.",
    noSubmissions: "अद्याप कोणत्याही नोंदी नाहीत.",
    registerTableTitle: "रुग्ण भेट रजिस्टर तक्ता",
    registerTableSub: "संपूर्ण तपशील पाहण्यासाठी किंवा तपासलेले चिन्हांकित करण्यासाठी ओळीवर क्लिक करा.",
    allSubmissionsOpt: "सर्व नोंदी",
    highBpOnlyOpt: "फक्त उच्च बीपी इशारे",
    needsReviewOnlyOpt: "फक्त तपासणी प्रलंबित",
    colPatient: "रुग्ण",
    colVillage: "गाव",
    colVisitDate: "तारीख",
    colBp: "बीपी (mmHg)",
    colFlag: "प्रोटोटाइप इशारा",
    colReview: "तपासणी",
    markReviewedBtn: "तपासलेले करा",
    markPendingBtn: "प्रलंबित ठेवा",
    openInRecordsBtn: "नोंदींमध्ये उघडा",
    unnamedPatient: "निनावी रुग्ण",

    toastHighBpTitle: "नोंद जतन — उच्च बीपी प्रोटोटाइप इशारा सुरू",
    toastSavedTitle: "नोंद जतन झाली",
    toastUpdatedTitle: "नोंद अद्ययावत झाली",
    toastDeletedTitle: "नोंद काढली गेली",
    toastDemoRestoredTitle: "डेमो डेटा परत आला",
    toastThresholdTitle: "प्रोटोटाइप बीपी मर्यादा बदलली",
  },

  bn: {
    appTitle: "আশা ভয়েস রেজিস্টার",
    tagline: "কম কাগজপত্র। আরও ভালো রেকর্ড। দ্রুত নজরদারি।",
    navDashboard: "ড্যাশবোর্ড",
    navVoice: "ভয়েস এন্ট্রি",
    navRecords: "রোগীর রেকর্ড",
    navSupervisor: "সুপারভাইজার",
    navRecordCta: "রেকর্ডিং শুরু করুন",
    greetingTitle: "নমস্কার, সুনীতা দি",
    greetingSubtitle:
      "কাগজের খাতায় লেখার বদলে বাংলা, হিন্দি বা আঞ্চলিক ভাষায় কথা বলে রোগীর ভিজিট নথিভুক্ত করুন—তথ্য স্বয়ংক্রিয়ভাবে সাজানো হয় এবং উচ্চ রক্তচাপ পরীক্ষা করা হয়।",
    startVoiceRecording: "ভয়েস রেকর্ডিং শুরু করুন",
    manualFormEntry: "ম্যানুয়াল ফর্ম পূরণ",
    totalPatientsRegistered: "মোট নিবন্ধিত রোগী",
    totalVisitsSub: "মোট ভিজিট রেকর্ড",
    todaysHomeVisits: "আজকের হোম ভিজিট",
    pendingRecords: "পর্যালোচনা বাকি",
    awaitingReviewSub: "সুপারভাইজার যাচাইয়ের অপেক্ষায়",
    highRiskFlagged: "উচ্চ ঝুঁকি চিহ্নিত",
    ruleSubPrefix: "নিয়ম: বিপি ≥",
    recentPatientVisits: "সাম্প্রতিক রোগী ভিজিট",
    recentVisitsHint: "বিস্তারিত দেখতে, সম্পাদনা করতে বা ইতিহাস দেখতে যেকোনো কার্ডে ট্যাপ করুন।",
    seeAll: "সব দেখুন",
    noVisitsYet: "এখনও কোনো ভিজিট নথিভুক্ত হয়নি",
    noVisitsSub: "কথা বলে বা লিখে আপনার প্রথম রোগীর ভিজিট রেকর্ড করুন।",
    followUpReminders: "আগামী ফলো-আপ অনুস্মারক",
    allRecordsLink: "সব রেকর্ড",
    noFollowUps: "এখনও কোনো আগামী ফলো-আপ তারিখ নেই।",
    scheduledFollowUpFallback: "নির্ধারিত ফলো-আপ পরীক্ষা",
    dailyVisitSummary: "দৈনিক ভিজিট সারাংশ",
    snapshotFor: "আজকের বিবরণ:",
    visitsLoggedToday: "আজ নথিভুক্ত হোম ভিজিট",
    highBpToday: "আজকের উচ্চ বিপি সতর্কতা",
    followUpsAhead: "আগামী ফলো-আপ ভিজিট",
    privacyNoticeTitle: "প্রোটোটাইপ গোপনীয়তা ও সংরক্ষণ তথ্য",
    privacyNoticeBody:
      "এই প্রোটোটাইপ তথ্য শুধুমাত্র আপনার ব্রাউজারের LocalStorage-এ সংরক্ষিত হয় (এনক্রিপ্টেড নয় এবং অন্য ডিভাইসে শেয়ার হয় না)। বাস্তব ব্যবহারের জন্য নিরাপদ সার্ভার, লগইন ও ক্লিনিকাল যাচাই প্রয়োজন।",
    footerText:
      "আশা ভয়েস রেজিস্টার · কম কাগজপত্র। আরও ভালো রেকর্ড। দ্রুত নজরদারি। · শুধুমাত্র LocalStorage প্রোটোটাইপ।",

    voiceEntryTitle: "ভয়েস রোগী এন্ট্রি",
    voiceEntrySubtitle:
      "মাইক্রোফোন চাপুন এবং বাংলা, হিন্দি বা ভারতীয় আঞ্চলিক ভাষায় বলুন, অথবা নিচে লিখুন।",
    confirmTitle: "তথ্য যাচাই ও ভয়েস নিশ্চিতকরণ",
    editTitle: "রোগীর ভিজিট তথ্য সম্পাদনা",
    reviewSubtitle:
      "সেভ করার আগে সংগৃহীত তথ্য যাচাই করুন। না বলা তথ্য ফাঁকা থাকে।",
    backToDashboard: "ড্যাশবোর্ড",
    backToVoice: "ভয়েস এন্ট্রিতে ফিরুন",
    geminiEnabledInfo:
      "সার্ভারে ঐচ্ছিক Gemini AI চালু আছে; না পাওয়া গেলে স্থানীয় নিয়ম-ভিত্তিক পার্সার স্বয়ংক্রিয়ভাবে কাজ করবে।",
    localParserInfo:
      "Gemini API কী ছাড়াই চলছে: বিল্ট-ইন স্থানীয় বহু-ভাষিক পার্সার দিয়ে তথ্য সাজানো হবে।",
    speechLangLabel: "কথা বলার ভাষা বেছে নিন",
    groupPrimary: "প্রধান ভাষা",
    groupBihar: "বিহার ও ঝাড়খণ্ড আঞ্চলিক",
    groupHindiBelt: "উত্তর ও মধ্য ভারতের উপভাষা",
    groupRegional: "অন্যান্য ভারতীয় আঞ্চলিক ভাষা",
    statusPrefix: "অবস্থা:",
    readyHindiStatus: "কথা বলার জন্য প্রস্তুত",
    manualModeStatus: "ম্যানুয়াল মোড (ব্রাউজার সমর্থিত নয়)",
    stoppedStatus: "রেকর্ডিং থেমেছে। নিচের লেখা যাচাই বা সংশোধন করুন।",
    listeningStatus: "শোনা হচ্ছে",
    capturedStatus: "কথা রেকর্ড হয়েছে। আরও যোগ করতে মাইক চাপুন বা তথ্য বের করুন।",
    sampleLoadedStatus: "নমুনা বাক্য লোড হয়েছে। তথ্য বের করুন বা সম্পাদনা করুন।",
    clearedStatus: "মুছে ফেলা হয়েছে। কথা বলার জন্য প্রস্তুত।",
    tapMicPrompt: "মাইক্রোফোন চাপুন এবং স্বাভাবিকভাবে বলুন",
    speechUnsupportedTitle: "এই ব্রাউজারে ভয়েস রিকগনিশন নেই",
    speechHelpText:
      "নাম, বয়স, গ্রাম, গর্ভাবস্থার মাস, বিপি, লক্ষণ, ওষুধ ও পরবর্তী পরীক্ষা বলুন। ব্রাউজার ভয়েসের জন্য ইন্টারনেট প্রয়োজন।",
    unsupportedFallbackBanner:
      "এই ব্রাউজারে Web Speech API নেই — নিচে ম্যানুয়াল লেখা বা ফর্ম ব্যবহার করুন।",
    unsupportedFallbackHint:
      "আপনি নিচে টাইপ করতে পারেন, নমুনা বাক্য বেছে নিতে পারেন, অথবা সরাসরি ফর্ম খুলতে পারেন।",
    transcriptLabel: "লাইভ লেখা (তথ্য বের করার আগে সম্পাদনাযোগ্য)",
    charsLabel: "অক্ষর",
    transcriptPlaceholder:
      'উদাহরণ: "অঞ্জলি দাস, বয়স ২৬ বছর, গ্রাম বাঁকুড়া, ৭ মাস গর্ভবতী, রক্তচাপ ১৫০/৯৪, মাথাব্যথা আছে, আয়রন ট্যাবলেট দেওয়া হয়েছে।"',
    clearBtn: "মুছুন",
    retryBtn: "আবার বলুন",
    manualFormBtn: "ম্যানুয়াল ফর্ম",
    extractBtn: "রোগীর তথ্য বের করুন",
    extractingBtn: "তথ্য বের করা হচ্ছে…",
    samplePhrasesTitle: "আঞ্চলিক ভাষার নমুনা (ট্যাপ করে দেখুন)",
    samplePhrasesSubtitle:
      "বাংলা, হিন্দি, হিংলিশ, ভোজপুরি, মৈথিলি, মারাঠি ও রাজস্থানী উদাহরণ রয়েছে।",

    voiceConfirmationHeading: "ভয়েস নিশ্চিতকরণ (SpeechSynthesis)",
    voiceConfirmationHint:
      "ডিভাইসে ভয়েস না থাকলে নিচে লিখিত নিশ্চিতকরণ সর্বদা দেখানো হয়।",
    readAloudBtn: "শুনুন",
    stopAudioBtn: "শব্দ থামান",
    noHindiVoiceWarning:
      "এই ডিভাইসে আলাদা আঞ্চলিক ভয়েস পাওয়া যায়নি; ডিফল্ট ভয়েস ও নিচে লিখিত বিবরণ দেখানো হচ্ছে।",
    extractedDetailsHeading: "সংগৃহীত রোগীর ভিজিট তথ্য",
    sourceGemini: "Gemini AI",
    sourceManual: "ম্যানুয়াল এন্ট্রি",
    sourceLocal: "স্থানীয় পার্সার",
    missingPleaseEdit: "তথ্য নেই — অনুগ্রহ করে লিখুন",
    notSpecified: "উল্লেখ নেই",
    noneStated: "বলা হয়নি",
    noneRecorded: "নথিভুক্ত নয়",
    patientNameLabel: "রোগীর নাম",
    patientNamePlaceholder: "যেমন: অঞ্জলি দাস",
    ageLabel: "বয়স (বছর)",
    ageGenderLabel: "বয়স / লিঙ্গ",
    yearsShort: "বছর",
    genderLabel: "লিঙ্গ",
    genderFemale: "মহিলা",
    genderMale: "পুরুষ",
    genderOther: "অন্যান্য",
    villageLabel: "গ্রাম / ঠিকানা",
    villagePlaceholder: "যেমন: বাঁকুড়া",
    visitDateLabel: "ভিজিট তারিখ",
    pregnancyStatusLabel: "গর্ভাবস্থা অবস্থা",
    pregnantYes: "গর্ভবতী",
    pregnantNo: "গর্ভবতী নন",
    pregnantMonthUnspecified: "গর্ভবতী (মাস উল্লেখ নেই)",
    pregnancyMonthLabel: "গর্ভাবস্থার মাস (প্রযোজ্য হলে)",
    pregnancyMonthPlaceholder: "১–১০ মাস",
    bpLabel: "রক্তচাপ / বিপি (mmHg)",
    bpSystolicLabel: "উপরের (Systolic)",
    bpDiastolicLabel: "নিচের (Diastolic)",
    symptomsLabel: "লক্ষণসমূহ",
    addSymptomPlaceholder: "অন্য লক্ষণ যোগ করুন...",
    vaccinationsLabel: "টিকাদান তথ্য",
    addVaccinePlaceholder: "টিকার নাম যোগ করুন...",
    servicesLabel: "ওষুধ / পরামর্শ",
    addServicePlaceholder: "ওষুধ বা পরামর্শ যোগ করুন...",
    addBtn: "যোগ করুন",
    followUpDateLabel: "পরবর্তী পরীক্ষার তারিখ",
    followUpNoteLabel: "পরবর্তী সময় / নোট",
    followUpNotePlaceholder: "যেমন: ৫ দিন পর",
    additionalNotesLabel: "অতিরিক্ত নোট",
    additionalNotesPlaceholder: "অন্যান্য পর্যবেক্ষণ বা রেফারেল নোট...",
    originalTranscriptLabel: "মূল ভয়েস লেখা",
    saveRecordBtn: "হ্যাঁ, রেকর্ড সেভ করুন",
    editDetailsBtn: "না, তথ্য বদলান",

    highBpBadge: "উচ্চ বিপি সতর্কতা",
    normalBpBadge: "স্বাভাবিক সীমায়",
    noBpBadge: "বিপি নথিভুক্ত নয়",
    highBpBannerTitle: "উচ্চ রক্তচাপ প্রোটোটাইপ সতর্কতা",
    highBpAttentionMsg:
      "মনোযোগ দিন: এই রিডিংটি সময়মতো কোনো যোগ্য স্বাস্থ্যকর্মীর দ্বারা যাচাই করা প্রয়োজন।",
    highBpActionMsg:
      "প্রস্তাবিত পদক্ষেপ: অনুমোদিত স্থানীয় পিএইচসি নিয়ম অনুযায়ী দ্রুত পিএইচসি সুপারভাইজার বা চিকিৎসকের সাথে যোগাযোগ করুন।",
    prototypeThresholdPrefix: "প্রোটোটাইপ নিয়ম চালু",
    prototypeDisclaimer:
      "এটি কেবল একটি প্রোটোটাইপ সংকেত — কোনো চিকিৎসা নির্ণয় বা চিকিৎসা নির্দেশ নয়।",

    viewBtn: "দেখুন",
    pendingReviewBadge: "যাচাই বাকি",
    reviewedBadge: "যাচাইকৃত",
    demoDataBadge: "ডেমো ডেটা",
    villagePrefix: "গ্রাম",
    pregnantShort: "মাস গর্ভবতী",
    bpShort: "বিপি",
    symptomsShort: "লক্ষণ",
    careShort: "সেবা",
    followUpShort: "ফলো-আপ",
    recordsTitle: "রোগীর রেকর্ডসমূহ",
    recordsSubtitle:
      "নাম দিয়ে খুঁজুন, গ্রাম বা ঝুঁকি অনুযায়ী ছাঁকুন, ইতিহাস দেখুন বা CSV ডাউনলোড করুন।",
    exportCsv: "CSV ডাউনলোড",
    resetDemoBtn: "ডেমো রিসেট",
    newVisitBtn: "নতুন ভিজিট",
    searchPatientPlaceholder: "রোগীর নাম খুঁজুন...",
    allVillages: "সব গ্রাম",
    todayBtn: "আজ",
    allStatuses: "সব অবস্থা",
    showingCountPrefix: "দেখানো হচ্ছে",
    ofLabel: "এর মধ্যে",
    recordsWord: "টি রেকর্ড",
    clearFilters: "ফিল্টার মুছুন",
    noMatchingRecords: "মিল থাকা কোনো রেকর্ড পাওয়া যায়নি",
    noMatchingSub: "অনুসন্ধান বা গ্রাম ফিল্টার মুছুন অথবা নতুন ভিজিট যোগ করুন।",
    visitHistoryTitle: "পূর্ববর্তী ভিজিট ইতিহাস",
    currentlyViewing: "(বর্তমানে দেখছেন)",
    demoRecordDesc: "ডেমো ডেটা — প্রদর্শনের জন্য নমুনা রেকর্ড।",
    savedRecordDesc: "সংরক্ষিত আশা হোম ভিজিট রেকর্ড।",
    editRecordBtn: "সম্পাদনা করুন",
    closeBtn: "বন্ধ করুন",
    saveChangesBtn: "পরিবর্তন সেভ করুন",
    cancelBtn: "বাতিল",
    editRecordTitle: "রেকর্ড সম্পাদনা",
    deleteConfirmTitle: "রোগীর রেকর্ড মুছবেন?",
    deleteConfirmDesc: "আপনি কি নিশ্চিতভাবে এই ভিজিট রেকর্ডটি মুছে ফেলতে চান?",
    deleteRecordBtn: "রেকর্ড মুছুন",
    keepRecordBtn: "রেকর্ড রাখুন",
    resetConfirmTitle: "নমুনা ডেমো রেকর্ড ফিরিয়ে আনবেন?",
    resetConfirmDesc: "এতে বর্তমান LocalStorage তথ্য বদলে ডিফল্ট ডেমো ডেটা লোড হবে।",
    restoreDemoBtn: "ডেমো ডেটা ফিরিয়ে আনুন",

    supervisorEyebrow: "প্রাথমিক স্বাস্থ্য কেন্দ্র · সুপারভাইজার কনসোল",
    supervisorTitle: "পিএইচসি সুপারভাইজার ড্যাশবোর্ড",
    supervisorSubtitle:
      "আশা কর্মীদের তথ্য পর্যবেক্ষণ করুন, বাকি ভিজিট যাচাই করুন এবং উচ্চ বিপি সতর্কতা দেখুন।",
    demoMarkedTitle: "ডেমো ডেটা স্পষ্টভাবে চিহ্নিত",
    demoMarkedSub: "প্রোটোটাইপ LocalStorage থেকে চলে।",
    totalVisits: "মোট ভিজিট",
    uniquePatientsSub: "রেজিস্টারে মোট রোগী",
    acrossSubmissionsSub: "সব আশা এন্ট্রিতে",
    recordsNeedingReview: "যাচাইয়ের অপেক্ষায়",
    pendingSignoffSub: "সুপারভাইজার অনুমোদন বাকি",
    highBpFlags: "উচ্চ বিপি সতর্কতা",
    bpRuleConfigTitle: "পরিবর্তনযোগ্য প্রোটোটাইপ বিপি নিয়ম",
    bpRuleConfigDesc:
      "উপরের বিপি ≥ সীমা অথবা নিচের বিপি ≥ সীমা হলে ভিজিটে সতর্কতা দেখাবে।",
    systolicMmhg: "উপরের (mmHg)",
    diastolicMmhg: "নিচের (mmHg)",
    applyRuleBtn: "নিয়ম প্রয়োগ করুন",
    resetRuleBtn: "রিসেট (140/90)",
    recentSubmissions: "সাম্প্রতিক আশা এন্ট্রি",
    recentSubmissionsSub: "রেজিস্টারে যুক্ত সর্বশেষ ভিজিটসমূহ।",
    noSubmissions: "এখনও কোনো এন্ট্রি নেই।",
    registerTableTitle: "রোগী ভিজিট রেজিস্টার সারণি",
    registerTableSub: "সম্পূর্ণ তথ্য দেখতে বা যাচাইকৃত চিহ্নিত করতে যেকোনো সারিতে ক্লিক করুন।",
    allSubmissionsOpt: "সব এন্ট্রি",
    highBpOnlyOpt: "শুধু উচ্চ বিপি সতর্কতা",
    needsReviewOnlyOpt: "শুধু যাচাই বাকি",
    colPatient: "রোগী",
    colVillage: "গ্রাম",
    colVisitDate: "তারিখ",
    colBp: "বিপি (mmHg)",
    colFlag: "প্রোটোটাইপ সতর্কতা",
    colReview: "যাচাই",
    markReviewedBtn: "যাচাইকৃত করুন",
    markPendingBtn: "বাকি রাখুন",
    openInRecordsBtn: "রেকর্ডে খুলুন",
    unnamedPatient: "নামবিহীন রোগী",

    toastHighBpTitle: "রেকর্ড সেভ হয়েছে — উচ্চ বিপি সতর্কতা সক্রিয়",
    toastSavedTitle: "রেকর্ড সেভ হয়েছে",
    toastUpdatedTitle: "রেকর্ড আপডেট হয়েছে",
    toastDeletedTitle: "রেকর্ড মুছে ফেলা হয়েছে",
    toastDemoRestoredTitle: "ডেमो ডেটা ফিরে এসেছে",
    toastThresholdTitle: "বিপি সীমা আপডেট হয়েছে",
  },
};

const CLINICAL_TERMS: Record<Exclude<UILanguage, "en">, Record<string, string>> = {
  hi: {
    Headache: "सिर दर्द",
    Swelling: "सूजन",
    Dizziness: "चक्कर",
    Fever: "बुखार",
    Weakness: "कमजोरी",
    "Blurred vision": "धुंधला दिखना",
    "Vomiting / Nausea": "उल्टी / जी मिचलाना",
    "Abdominal pain": "पेट दर्द",
    "TT injection": "टीटी का टीका",
    "Td booster": "टीडी बूस्टर",
    "BCG vaccine": "बीसीजी टीका",
    "OPV drops": "पोलियो की बूंद",
    "Pentavalent vaccine": "पेंटावैलेंट टीका",
    "Iron tablets": "आयरन की गोली",
    "Folic acid": "फोलिक एसिड",
    "Calcium tablets": "कैल्शियम की गोली",
    "ANC checkup": "एएनसी जांच",
    "Weight check": "वजन जांच",
    "ORS packet": "ओआरएस पैकेट",
    "Home counseling": "घरेलू परामर्श / सलाह",
    "Blood sugar check": "शुगर जांच",
    "Hemoglobin check": "हीमोग्लोबिन जांच",
    Paracetamol: "पैरासिटामोल",
  },
  bho: {
    Headache: "मुड़ी / कपार दर्द",
    Swelling: "सूजन / फुलल",
    Dizziness: "चक्कर",
    Fever: "बुखार / जर",
    Weakness: "कमजोरी",
    "Blurred vision": "धुंधला दिखल",
    "Vomiting / Nausea": "उल्टी / जी मिचलाइल",
    "Abdominal pain": "पेट दर्द",
    "TT injection": "टीटी के सुई",
    "Td booster": "टीडी बूस्टर",
    "BCG vaccine": "बीसीजी सुई",
    "OPV drops": "पोलियो के बूंद",
    "Pentavalent vaccine": "पेंटावैलेंट टीका",
    "Iron tablets": "आयरन के गोली",
    "Folic acid": "फोलिक एसिड",
    "Calcium tablets": "कैल्शियम के गोली",
    "ANC checkup": "प्रसव पूर्व जांच",
    "Weight check": "वजन जांच",
    "ORS packet": "ओआरएस पैकेट",
    "Home counseling": "घरेलू सलाह",
    "Blood sugar check": "शुगर जांच",
    "Hemoglobin check": "खून / हीमोग्लोबिन जांच",
    Paracetamol: "पैरासिटामोल",
  },
  mr: {
    Headache: "डोकेदुखी",
    Swelling: "सूज",
    Dizziness: "चक्कर / भोवळ",
    Fever: "ताप",
    Weakness: "अशक्तपणा",
    "Blurred vision": "धूसर दिसणे",
    "Vomiting / Nausea": "उलटी / मळमळ",
    "Abdominal pain": "पोटदुखी",
    "TT injection": "टीटी लस",
    "Td booster": "टीडी बूस्टर",
    "BCG vaccine": "बीसीजी लस",
    "OPV drops": "पोलिओ थेंब",
    "Pentavalent vaccine": "पेंटाव्हॅलेंट लस",
    "Iron tablets": "आयर्न गोळ्या",
    "Folic acid": "फॉलिक अॅसिड",
    "Calcium tablets": "कॅल्शियम गोळ्या",
    "ANC checkup": "प्रसूतीपूर्व तपासणी",
    "Weight check": "वजन तपासणी",
    "ORS packet": "ओआरएस पाकीट",
    "Home counseling": "गृह समुपदेशन / सल्ला",
    "Blood sugar check": "साखर तपासणी",
    "Hemoglobin check": "हिमोग्लोबिन तपासणी",
    Paracetamol: "पॅरासिटामॉल",
  },
  bn: {
    Headache: "মাথাব্যথা",
    Swelling: "ফোলা",
    Dizziness: "মাথা ঘোরা",
    Fever: "জ্বর",
    Weakness: "দুর্বলতা",
    "Blurred vision": "ঝাপসা দেখা",
    "Vomiting / Nausea": "বমি / বমি ভাব",
    "Abdominal pain": "পেট ব্যথা",
    "TT injection": "টিটি টিকা",
    "Td booster": "টিডি বুস্টার",
    "BCG vaccine": "বিসিজি টিকা",
    "OPV drops": "পোলিও ড্রপ",
    "Pentavalent vaccine": "পেন্টাভ্যালেন্ট টিকা",
    "Iron tablets": "আয়রন ট্যাবলেট",
    "Folic acid": "ফলিক অ্যাসিড",
    "Calcium tablets": "ক্যালসিয়াম ট্যাবলেট",
    "ANC checkup": "গর্ভকালীন পরীক্ষা",
    "Weight check": "ওজন পরীক্ষা",
    "ORS packet": "ওআরএস প্যাকেট",
    "Home counseling": "গৃহ পরামর্শ",
    "Blood sugar check": "সুগার পরীক্ষা",
    "Hemoglobin check": "হিমোগ্লোবিন পরীক্ষা",
    Paracetamol: "প্যারাসিটামল",
  },
};

export function translateClinicalTerm(term: string, lang: UILanguage): string {
  if (lang === "en") return term;
  return CLINICAL_TERMS[lang][term] ?? term;
}

export function translateGender(gender: GenderOption, lang: UILanguage): string {
  const copy = UI_COPY[lang];
  if (gender === "Female") return copy.genderFemale;
  if (gender === "Male") return copy.genderMale;
  if (gender === "Other") return copy.genderOther;
  return copy.notSpecified;
}

export function translateFollowUpLabel(label: string, lang: UILanguage): string {
  if (!label || lang === "en") return label;
  const trimmed = label.trim();
  const lower = trimmed.toLowerCase();

  if (lower === "tomorrow") {
    if (lang === "mr") return "उद्या";
    if (lang === "bn") return "আগামীকাল";
    return "कल";
  }
  if (lower === "today") {
    if (lang === "bn") return "আজ";
    return "आज";
  }

  const daysMatch = trimmed.match(/^(\d+)\s+days?\s+later$/i);
  if (daysMatch?.[1]) {
    if (lang === "mr") return `${daysMatch[1]} दिवसांनी`;
    if (lang === "bn") return `${daysMatch[1]} দিন পর`;
    return `${daysMatch[1]} दिन बाद`;
  }

  const weeksMatch = trimmed.match(/^(\d+)\s+weeks?\s+later$/i);
  if (weeksMatch?.[1]) {
    if (lang === "mr") return `${weeksMatch[1]} आठवड्यांनी`;
    if (lang === "bn") return `${weeksMatch[1]} সপ্তাহ পর`;
    return `${weeksMatch[1]} सप्ताह बाद`;
  }

  return trimmed;
}
