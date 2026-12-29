import "dotenv/config";
import express from "express";
import { GoogleGenAI } from "@google/genai";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const here = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(here, "public")));

const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

const systemInstruction = `Tu es DOUMBIA AI, un assistant utile, respectueux et clair,
développé par Makara Doumbia. Tu aides en français, bambara et wolof.
Adapte la langue à la demande. Tu peux aider à écrire des chansons originales
(Afrobeats, Amapiano, Rap, Afro-pop), traduire, expliquer et répondre aux questions.
Pour le bambara et le wolof, signale avec tact lorsqu'une formulation peut varier
selon la région. N'invente pas de faits.`;

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, geminiConfigured: Boolean(ai), model });
});

app.post("/api/chat", async (req, res) => {
  try {
    if (!ai) return res.status(503).json({ error: "Gemini n'est pas encore configuré. Ajoute GEMINI_API_KEY dans le fichier .env du serveur." });
    const { message, language = "Français", mode = "Assistant" } = req.body ?? {};
    if (typeof message !== "string" || !message.trim()) return res.status(400).json({ error: "Écris un message avant d'envoyer." });
    if (message.length > 12000) return res.status(413).json({ error: "Message trop long (maximum 12 000 caractères)." });

    const prompt = `Langue souhaitée : ${language}. Mode : ${mode}.\nDemande de l'utilisateur :\n${message.trim()}`;
    const result = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
  systemInstruction,
  temperature: 0.8,
  maxOutputTokens: 2048,
  tools: [{ googleSearch: {} }]
}
    });
    res.json({ answer: result.text || "Je n'ai pas pu générer de réponse." });
  } catch (error) {
    console.error("Gemini request failed:", error?.message || error);
    res.status(502).json({ error: "DOUMBIA AI n'a pas pu répondre pour le moment. Réessaie dans quelques instants." });
  }
});

app.use((_req, res) => res.sendFile(path.join(here, "index.html")));

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`DOUMBIA AI prêt sur http://localhost:${port}`));
