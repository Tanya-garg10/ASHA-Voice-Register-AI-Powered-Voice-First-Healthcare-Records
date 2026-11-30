import "dotenv/config";
import express from "express";
import type { Request, Response } from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === "production";
const GEMINI_MODEL = process.env.GEMINI_MODEL?.trim() || "gemini-3.8-flash";

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Retries transient capacity errors (503/429) and falls back across Gemini
// models when one is unavailable or retired.
async function generateWithFallback(ai: GoogleGenAI, params: any) {
  const models = [...new Set([GEMINI_MODEL, "gemini-4-hydrogen", "gemini-3.8-flash"])];
  let lastError: unknown;
  for (const model of models) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        return await ai.models.generateContent({ ...params, model });
      } catch (err) {
        lastError = err;
        const msg = err instanceof Error ? err.message : String(err);
        if (!/503|UNAVAILABLE|high demand|429|RESOURCE_EXHAUSTED|404|NOT_FOUND/i.test(msg)) {
          throw err;
        }
        if (attempt === 0) await sleep(1500);
      }
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req: Request, res: Response) => {
    const geminiConfigured = Boolean(getGeminiClient());
    res.json({
      status: "ok",
      geminiConfigured,
      timestamp: new Date().toISOString(),
    });
  });

  app.post("/api/extract", async (req: Request, res: Response) => {
    const body = req.body as {
      transcript?: unknown;
      visitDate?: unknown;
      language?: unknown;
    };

    const transcript =
      typeof body?.transcript === "string" ? body.transcript.trim() : "";
    const defaultDate =
      typeof body?.visitDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.visitDate)
        ? body.visitDate
        : new Date().toISOString().slice(0, 10);

    if (!transcript) {
      res.status(400).json({
        available: false,
        error: "Transcript text is required for extraction.",
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.json({
        available: false,
        reason: "GEMINI_API_KEY is not configured on the server.",
        data: null,
      });
      return;
    }

    try {
      const selectedLang =
        typeof body?.language === "string" && body.language.trim()
          ? body.language.trim()
          : "hi-IN";

      const response = await generateWithFallback(ai, {
        contents: `Extract structured patient home-visit details from this ASHA worker transcript (language hint: ${selectedLang}; may be in Hindi, Hinglish, Indian English, Bhojpuri, Maithili, Magahi, Angika, Bajjika, Santali, Awadhi, Chhattisgarhi, Haryanvi, Marwari/Rajasthani, Braj, Bundeli, Kumaoni/Garhwali, Bengali, Marathi, Gujarati, Tamil, Telugu, Kannada, Malayalam, Odia, Punjabi, Assamese, Urdu, Nepali, Konkani, Manipuri, or Dogri).
Current date (YYYY-MM-DD): ${defaultDate}

Transcript:
"""
${transcript}
"""`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            "You extract structured healthcare visit data from ASHA worker voice transcripts in rural India. " +
            "CRITICAL RULE: Never invent, guess, or hallucinate missing patient information. " +
            "If patientName or village is not stated, return an empty string. " +
            "If age, pregnancyMonths, systolic, or diastolic is not explicitly stated, return null. " +
            "If gender is stated or strongly indicated by pregnancy/honorifics (e.g. 'pregnant', 'garbhavati', 'Devi'), set 'Female' or 'Male' or 'Other'; if unclear, return ''. " +
            "If pregnancy is mentioned, set isPregnant to true and extract pregnancyMonths (1-10) if stated. If pregnancy is not mentioned, set isPregnant to null. " +
            "Extract symptoms (e.g. 'Headache', 'Swelling', 'Fever', 'Dizziness'), vaccinations (e.g. 'TT injection', 'Td booster'), and medicines/advice (e.g. 'Iron tablets', 'Folic acid', 'Calcium tablets', 'ORS packet', 'Home counseling'). " +
            "If follow-up timing is mentioned (e.g. 'paanch din baad', '5 days later'), compute followUpDate in YYYY-MM-DD from the current date and put a short human note in followUpLabel (e.g. '5 days later'). Otherwise return empty strings. " +
            "If visitDate is not stated, use the provided current date in YYYY-MM-DD format.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              patientName: { type: Type.STRING },
              age: { type: Type.INTEGER, nullable: true },
              gender: { type: Type.STRING },
              village: { type: Type.STRING },
              visitDate: { type: Type.STRING },
              isPregnant: { type: Type.BOOLEAN, nullable: true },
              pregnancyMonths: { type: Type.INTEGER, nullable: true },
              bloodPressure: {
                type: Type.OBJECT,
                properties: {
                  systolic: { type: Type.INTEGER, nullable: true },
                  diastolic: { type: Type.INTEGER, nullable: true },
                },
                required: ["systolic", "diastolic"],
              },
              symptoms: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              vaccinations: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              servicesProvided: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              followUpDate: { type: Type.STRING },
              followUpLabel: { type: Type.STRING },
              notes: { type: Type.STRING },
            },
            required: [
              "patientName",
              "age",
              "gender",
              "village",
              "visitDate",
              "isPregnant",
              "pregnancyMonths",
              "bloodPressure",
              "symptoms",
              "vaccinations",
              "servicesProvided",
              "followUpDate",
              "followUpLabel",
              "notes",
            ],
          },
        },
      });

      const rawText = (response.text ?? "").trim();
      if (!rawText) {
        res.status(502).json({
          available: false,
          error: "Gemini API returned an empty response.",
          data: null,
        });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json({
        available: true,
        source: "gemini",
        model: GEMINI_MODEL,
        data: parsed,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Gemini extraction request failed.";
      res.status(502).json({
        available: false,
        error: message,
        data: null,
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    const indexHtml = path.join(distDir, "index.html");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get("*", (_req: Request, res: Response) => {
        if (fs.existsSync(indexHtml)) {
          res.sendFile(indexHtml);
        } else {
          res.status(404).send("Production build not found. Run npm run build first.");
        }
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(
      `ASHA Voice Register server running at http://localhost:${PORT} (${
        IS_PRODUCTION ? "production" : "development"
      })`
    );
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
