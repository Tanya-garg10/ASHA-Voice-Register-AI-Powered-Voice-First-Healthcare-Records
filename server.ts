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
// VITE_GEMINI_MODEL is honored so the same variable works in Vite-based
// setups; GEMINI_MODEL is kept for server-only environments.
const GEMINI_MODEL =
  process.env.VITE_GEMINI_MODEL?.trim() ||
  process.env.GEMINI_MODEL?.trim() ||
  "gemini-4-hydrogen";
const GEMINI_FALLBACK_MODEL =
  process.env.VITE_GEMINI_FALLBACK_MODEL?.trim() ||
  process.env.GEMINI_FALLBACK_MODEL?.trim() ||
  "gemini-3.8-flash";

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Maps Gemini/API errors to actionable messages for the client.
function describeGeminiError(err: unknown, model: string): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  const code =
    typeof (err as { status?: number })?.status === "number"
      ? (err as { status: number }).status
      : typeof (err as { code?: number })?.code === "number"
        ? (err as { code: number }).code
        : null;
  const m = raw.toUpperCase();

  if (code === 400 || /400|INVALID_ARGUMENT|BAD REQUEST/.test(m)) {
    return {
      status: 400,
      message: `Gemini rejected the request for model "${model}" (invalid argument). The request format or model name may be unsupported.`,
    };
  }
  if (code === 401 || /401|UNAUTHENTICATED|API_KEY_INVALID|INVALID_API_KEY/.test(m)) {
    return {
      status: 502,
      message:
        "Gemini authentication failed: GEMINI_API_KEY is missing, invalid, or expired. Check the key in AI Studio.",
    };
  }
  if (code === 403 || /403|PERMISSION_DENIED|FORBIDDEN/.test(m)) {
    return {
      status: 502,
      message: `Gemini denied access for model "${model}". The API key may lack permission for this model — check the key's tier/billing in AI Studio.`,
    };
  }
  if (code === 404 || /404|NOT_FOUND|NO LONGER AVAILABLE/.test(m)) {
    return {
      status: 502,
      message: `Model "${model}" is not available for this API key (retired or restricted).`,
    };
  }
  if (code === 429 || /429|RESOURCE_EXHAUSTED|RATE LIMIT|QUOTA/.test(m)) {
    return {
      status: 503,
      message: `Gemini rate limit or quota exceeded for model "${model}". Try again in a few minutes or check usage limits in AI Studio.`,
    };
  }
  if (code === 500 || code === 502 || code === 503 || /50[023]|UNAVAILABLE|HIGH DEMAND|OVERLOADED|INTERNAL/.test(m)) {
    return {
      status: 503,
      message: `Gemini service is temporarily unavailable (model "${model}"). This is usually a transient capacity spike — retry shortly.`,
    };
  }
  return {
    status: 502,
    message: `Gemini extraction failed for model "${model}": ${raw.slice(0, 300)}`,
  };
}

function isRetryableGeminiError(err: unknown): boolean {
  const raw = (err instanceof Error ? err.message : String(err)).toUpperCase();
  return /429|RESOURCE_EXHAUSTED|500|502|503|UNAVAILABLE|HIGH DEMAND|OVERLOADED|INTERNAL/.test(raw);
}

function isModelUnavailableError(err: unknown): boolean {
  const raw = (err instanceof Error ? err.message : String(err)).toUpperCase();
  const code = (err as { status?: number; code?: number })?.status ??
    (err as { status?: number; code?: number })?.code;
  return code === 404 || /404|NOT_FOUND|NO LONGER AVAILABLE/.test(raw);
}

// Tries the configured model, retries transient failures, then falls back
// to GEMINI_FALLBACK_MODEL (default gemini-3.8-flash) when the primary is
// unavailable or retired.
async function generateWithFallback(ai: GoogleGenAI, params: any) {
  const models = [...new Set([GEMINI_MODEL, GEMINI_FALLBACK_MODEL])];
  let lastError: unknown;
  for (const model of models) {
    const maxAttempts = 3;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        const response = await ai.models.generateContent({ ...params, model });
        return { response, model };
      } catch (err) {
        lastError = err;
        const raw = (err instanceof Error ? err.message : String(err)).toUpperCase();
        // Auth/permission failures affect every model — fail fast.
        if (/401|UNAUTHENTICATED|403|PERMISSION_DENIED|INVALID_API_KEY|API_KEY_INVALID/.test(raw)) {
          throw err;
        }
        if (isModelUnavailableError(err)) break; // try next model immediately
        if (!isRetryableGeminiError(err) || attempt === maxAttempts) break;
        await sleep(1000 * attempt);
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
      geminiModel: GEMINI_MODEL,
      geminiFallbackModel: GEMINI_FALLBACK_MODEL,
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

      const { response, model: usedModel } = await generateWithFallback(ai, {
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
          error: `Gemini returned an empty response (model "${usedModel}").`,
          data: null,
        });
        return;
      }

      // Strip accidental markdown fences, then parse.
      const cleaned = rawText.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");
      let parsed: unknown;
      try {
        parsed = JSON.parse(cleaned);
      } catch {
        res.status(502).json({
          available: false,
          error: `Gemini returned malformed JSON (model "${usedModel}"). Falling back to local parser.`,
          data: null,
        });
        return;
      }

      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        res.status(502).json({
          available: false,
          error: `Gemini returned an unexpected payload shape (model "${usedModel}").`,
          data: null,
        });
        return;
      }

      res.json({
        available: true,
        source: "gemini",
        model: usedModel,
        data: parsed,
      });
    } catch (error) {
      const described = describeGeminiError(error, GEMINI_MODEL);
      console.error("Gemini extraction failed:", error);
      res.status(described.status).json({
        available: false,
        error: described.message,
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
