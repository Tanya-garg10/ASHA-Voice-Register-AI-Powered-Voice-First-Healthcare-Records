# ASHA Voice Register

**Less Paperwork. Better Records. Faster Attention.**

ASHA Voice Register is a mobile-first, voice-first digital healthcare record prototype built for ASHA workers in rural India and Primary Health Centre (PHC) supervisors. Workers can speak naturally in Hindi (`hi-IN`) using the browser's Web Speech API—or use manual text/form entry—to capture patient home visits, extract structured patient records, verify them with Hindi voice confirmation (`SpeechSynthesisUtterance`), surface high-BP prototype warnings, and inspect records across both ASHA and PHC supervisor dashboards.

---

## Features

- **ASHA Worker Dashboard (`Namaste, Sunita Ji`)**:
  - Displays total patients registered, today's home visits, pending records, high-risk flagged records, daily visit summary, upcoming follow-up reminders, and recent visits.
  - Quick actions for **"Start Voice Recording"** and **"Manual Form Entry"**.
  - Complete **5-language interface selector** (**English, हिन्दी, भोजपुरी, मराठी, বাংলা**) — switching translates navigation, forms, clinical terms, alerts, tables, and voice confirmations across the entire app.
- **Hindi & Pan-India Voice-Based Entry (30 Languages & Regional Dialects)**:
  - Uses native `window.SpeechRecognition || window.webkitSpeechRecognition` configured with `continuous = false` and `interimResults = true`.
  - Grouped into **Primary** (`hi-IN`, `en-IN`), **Bihar & Jharkhand Regional** (`Bhojpuri`, `Maithili`, `Magahi`, `Angika`, `Bajjika`, `Santali`), **North & Central Dialects** (`Awadhi`, `Chhattisgarhi`, `Haryanvi`, `Marwari/Rajasthani`, `Braj`, `Bundeli`, `Kumaoni/Garhwali`), and **Pan-India Scheduled & Regional Languages** (`Bengali`, `Marathi`, `Gujarati`, `Tamil`, `Telugu`, `Kannada`, `Malayalam`, `Odia`, `Punjabi`, `Assamese`, `Urdu`, `Nepali`, `Konkani`, `Manipuri`, `Dogri`).
  - Shows live interim and final transcripts with stop, retry, clear, and editable transcript support.
  - Handles unsupported browsers, microphone permission denial, unavailable microphone, empty speech, and offline/network recognition errors cleanly (never claims offline speech recognition).
- **Structured Patient Extraction (Local Parser + Optional Gemini API)**:
  - Extracts 14 structured fields: **Patient name, age, gender, village/address, visit date, pregnancy status, pregnancy month, blood pressure (systolic/diastolic), symptoms, vaccination details, medicines/advice, follow-up date/timing, and notes**.
  - Runs out of the box without any API key via the local multi-script numeral & keyword parser (`src/services/parserService.ts`), and optionally uses `@google/genai` (`gemini-4-hydrogen`) on the server (`/api/extract`) when `GEMINI_API_KEY` is configured.
  - Never invents missing information—unknown fields remain blank for manual editing.
- **Voice Confirmation (`SpeechSynthesisUtterance`)**:
  - Reads extracted patient details aloud in Hindi (`hi-IN`) and always shows the written confirmation for manual verification if a Hindi voice is unavailable.
  - Explicit confirmation actions: **"Haan, Save Record"** and **"Nahi, Edit Details"**.
- **High Blood Pressure Prototype Warning**:
  - Flags readings when systolic BP `>= 140` OR diastolic BP `>= 90` mmHg (configurable on the Supervisor Dashboard): *"Attention: This reading requires timely review by a qualified healthcare professional."*
  - Clearly labeled as an illustrative prototype flag, not a medical diagnosis or clinically validated referral protocol.
- **Patient Records & PHC Supervisor Dashboard**:
  - Search by patient name, filter by village, visit date, or risk/review status, inspect visit history, edit/delete with confirmation, mark records as reviewed, and export UTF-8 CSV.
  - Preloaded sample records are clearly marked as **Demo Data**.

---

## Architecture

- `server.ts`: Express server providing `/api/health`, optional `/api/extract` (Gemini SDK), Vite middleware in dev, and `dist/` static serving in production on `0.0.0.0` (port `3000` in dev, `4173` in Docker).
- `src/services/speechService.ts`: Native Web Speech API (`hi-IN`) and `SpeechSynthesisUtterance` read-back.
- `src/services/parserService.ts`: Deterministic local Hindi/Hinglish/English parser fallback.
- `src/services/geminiService.ts`: Server extraction client with transparent local fallback.
- `src/services/storageService.ts`: Browser `localStorage` persistence with explicit error reporting and clearly labeled demo data.
- `src/pages/`: `Dashboard.tsx`, `VoiceEntry.tsx`, `PatientRecords.tsx`, `SupervisorDashboard.tsx`.
- `src/components/`: `Navbar.tsx`, `StatCard.tsx`, `VoiceRecorder.tsx`, `PatientForm.tsx`, `PatientCard.tsx`, `RiskBadge.tsx`, `ConfirmationModal.tsx`.
- `src/utils/`: `i18n.ts`, `riskAssessment.ts`, `validation.ts`, `csvExport.ts`.

---

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Copy .env.example if you want to supply GEMINI_API_KEY
cp .env.example .env

# 3. Start development server (http://localhost:3000)
npm run dev
```

Production local server on port `4173`:

```bash
npm run build
PORT=4173 NODE_ENV=production npm start
```

---

## Docker Setup

Starts without any API key and listens on `0.0.0.0:4173`:

```bash
docker compose up --build
```

Access the application at:

```text
http://localhost:4173
```

---

## Data Privacy, Limitations & Production Requirements

- **LocalStorage Prototype Only**: Patient records are stored locally in browser `localStorage`, which is **not encrypted** and **not shared across devices**.
- **Voice Recognition Requires Connectivity**: Browser Web Speech API speech-to-text requires an internet connection in supported browsers (e.g. Chrome/Edge). Manual text and form entry are provided as fallbacks.
- **Illustrative Clinical Flag**: The BP threshold rule (`140/90`) is an illustrative software rule only—not a clinical diagnosis or treatment instruction.
- **Production Readiness Roadmap**: Real-world deployment requires user authentication, encrypted backend storage, patient consent workflows, role-based access control (RBAC), offline-first IndexedDB background synchronization, and clinical validation by qualified medical authorities.
