import "dotenv/config";
import express from "express";
import helmet from "helmet";
import { GoogleGenAI } from "@google/genai";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const PORT = Number(process.env.PORT) || 10000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "10mb" }));
app.use(express.static(path.join(__dirname, "public")));

const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

function getGemini() {
  if (!apiKey) throw new Error("GEMINI_API_KEY_MISSING");
  return new GoogleGenAI({ apiKey });
}

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    app: "INTRUSION IA",
    geminiConfigured: Boolean(apiKey),
    model
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
    if (!message) return res.status(400).json({ error: "Écris une demande." });
    if (message.length > 20000) {
      return res.status(413).json({ error: "Message trop long (maximum 20 000 caractères)." });
    }

    const ai = getGemini();
    const result = await ai.models.generateContent({
      model,
      contents: message,
      config: {
        systemInstruction:
          "Tu es INTRUSION IA, un assistant exclusivement spécialisé en informatique, programmation, développement logiciel, mathématiques informatiques et cybersécurité défensive. Aide aux audits uniquement sur les systèmes possédés par l'utilisateur ou explicitement autorisés. Refuse les demandes visant à compromettre des tiers, voler des données, déployer des logiciels malveillants ou contourner des protections. Sois précis et n'affirme jamais avoir exécuté un code ou un test si ce n'est pas le cas."
      }
    });

    res.json({ answer: result.text || "Aucune réponse texte reçue." });
  } catch (error) {
    console.error("CHAT_ERROR", error?.message || error);
    if (error?.message === "GEMINI_API_KEY_MISSING") {
      return res.status(503).json({ error: "Le service IA n'est pas encore configuré par l'administrateur." });
    }
    res.status(502).json({ error: "Le service IA est momentanément indisponible. Réessaie plus tard." });
  }
});

// Fallback SPA compatible Express 4 et Express 5 (évite l'erreur sur app.get("*"))
app.use((req, res, next) => {
  if (req.method !== "GET" || req.path.startsWith("/api/")) return next();
  res.sendFile(path.join(__dirname, "public", "index.html"), (err) => {
    if (err) next(err);
  });
});

const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`INTRUSION IA démarré sur le port ${PORT}`);
});

server.on("error", (err) => {
  console.error("SERVER_LISTEN_ERROR", err?.code || err?.message || err);
});
