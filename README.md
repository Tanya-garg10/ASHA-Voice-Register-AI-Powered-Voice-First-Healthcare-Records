# ASHA Voice Register 🇮🇳
### Less Paperwork. Better Records. Faster Attention.

ASHA Voice Register is a voice-first digital healthcare record management platform designed to simplify the daily work of ASHA (Accredited Social Health Activist) workers in rural India.

It enables ASHA workers to record patient visits using natural Hindi speech instead of manually filling lengthy paper registers. The application converts speech into text, extracts structured patient information, provides voice-based confirmation, and highlights readings that may need timely healthcare review.

## 🚩 Problem Statement

ASHA workers play an important role in India's rural healthcare system. However, many still depend on paper-based registers to document:

- Home visits
- Pregnancy checkups
- Vaccination details
- Patient health information
- Follow-up visits

Manual documentation takes time, creates repetitive work, and can delay the availability of important patient records.

Language and typing barriers can make digital data entry difficult.

## 💡 Our Solution

ASHA Voice Register provides a simple voice-based workflow.

An ASHA worker can speak patient details in Hindi, review the automatically extracted information, confirm it through voice or screen controls, and save the record digitally.

The system also highlights selected health readings for supervisor review.

## ✨ Key Features

### 🎙️ 1. Hindi Voice-Based Data Entry
- Speak naturally in Hindi.
- Uses the browser's Web Speech API.
- Converts speech into text.
- Displays live and final transcription.
- Supports retry and manual transcript editing.

### 🤖 2. Intelligent Data Extraction
Extracts structured patient information from spoken input:

- Patient name and age
- Village and address
- Pregnancy status and month
- Blood pressure
- Symptoms
- Vaccination details
- Medicines and advice
- Follow-up date

Optional Gemini integration can improve information extraction, with a local parsing fallback.

### 🔊 3. Voice Confirmation
- Reads extracted patient details aloud in Hindi.
- Allows the worker to confirm or edit information.
- Uses the browser's SpeechSynthesis API.

### ❤️ 4. Health Reading Alert
- Highlights selected high blood pressure readings.
- Displays a warning for readings meeting the prototype's configured threshold.
- Encourages timely review by a qualified healthcare professional.

*This is an illustrative prototype alert, not a diagnosis or clinically validated referral protocol.*

### 📋 5. Patient Record Management
- Save and view patient records.
- Search by patient name.
- Filter records by village and risk status.
- Edit and delete records.
- View visit history.

### 🏥 6. PHC Supervisor Dashboard
- View submitted patient records.
- Monitor recent visits.
- Identify records flagged for review.
- Search and filter patient information.

### 📊 7. Additional Features
- Hindi-friendly interface
- Manual patient entry
- Daily visit summaries
- CSV export
- Follow-up reminders
- Responsive mobile-first design

## 🔄 How It Works

1. ASHA worker opens the application.
2. Clicks the microphone button.
3. Speaks patient information in Hindi.
4. Web Speech API converts speech into text.
5. The application extracts structured details.
6. Details are displayed for review and editing.
7. The application reads important details aloud.
8. Worker confirms and saves the record.
9. The dashboard updates with the saved record.
10. The supervisor can review the submitted information.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend application |
| Vite | Development and build tool |
| JavaScript | Application logic |
| Tailwind CSS | UI styling |
| Web Speech API | Hindi speech recognition |
| SpeechSynthesis API | Voice confirmation |
| Gemini API (Optional) | AI-assisted data extraction |
| LocalStorage | Prototype data persistence |
| Docker | Containerization |
| Docker Compose | One-command startup |

## 🏗️ Project Structure

```text
asha-voice-register/
│
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
│
├── .env.example
├── .dockerignore
├── Dockerfile
├── docker-compose.yml
├── index.html
├── package.json
└── README.md
```

*The exact structure may vary slightly depending on the implementation.*

## 🚀 Getting Started

### Prerequisites

- Node.js 20 or later
- npm
- A modern browser (Chrome recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/asha-voice-register.git
```

### 2. Navigate to the Project

```bash
cd asha-voice-register
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 🐳 Run with Docker

Make sure Docker Desktop is running.

Start the application with:

```bash
docker compose up --build
```

Open:

```text
http://localhost:4173
```

## 🔐 Environment Configuration

The application can run without a Gemini API key.

For optional Gemini integration, create a `.env` file using `.env.example` and configure the supported environment variables.

Never commit real API keys to GitHub. A production implementation should keep sensitive keys on a secure backend.

## ⚠️ Current Prototype Limitations

- Patient records are stored in browser LocalStorage.
- Records are not automatically synchronized between devices.
- LocalStorage is not encrypted.
- Speech recognition support depends on the browser and its recognition service.
- Internet connectivity may be required for speech recognition.
- Bhojpuri and regional-language recognition require field testing.
- BP alerts use an illustrative threshold and are not a substitute for clinical assessment.
- Sample patient information is for demonstration only.

## 🌱 Future Scope

- Secure backend and database integration.
- ASHA worker authentication and role-based access.
- Encrypted patient data storage.
- Reliable offline-first data capture and synchronization.
- PHC and supervisor integration.
- Validated clinical alert and referral workflows.
- Improved regional-language support.
- Real-world pilot testing with ASHA workers.

## 🎯 Expected Impact

ASHA Voice Register aims to:

- Reduce repetitive manual documentation.
- Make digital health records easier to create.
- Improve the visibility of patient visit information.
- Help supervisors identify records requiring review.
- Make healthcare documentation more accessible through Hindi voice interaction.

## 👩‍💻 Built For

A technology-driven approach to supporting frontline healthcare workers and strengthening rural healthcare documentation in India.

**ASHA Voice Register — Speak. Record. Respond.**

*Note: This repository contains a prototype for demonstration and innovation purposes. It is not a certified medical device or a replacement for professional medical judgment.*
