import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type, Modality } from "@google/genai";
import dotenv from "dotenv";
import Stripe from "stripe";

dotenv.config();

const app = express();
const PORT = 3000;

// Enable CORS for all routes (essential for PWABuilder manifest crawlers and API consumers)
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS, HEAD");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With, Origin, Accept");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

app.use(express.json({ limit: "10mb" }));

// ==========================================
// PWA Manifest, Service Worker & Icon Serving
// ==========================================
// Static directory for PWA public assets
const publicDir = path.join(process.cwd(), "public");

const serveManifest = (req: express.Request, res: express.Response) => {
  const manifestPath = path.join(publicDir, "manifest.json");
  if (fs.existsSync(manifestPath)) {
    res.setHeader("Content-Type", "application/manifest+json; charset=utf-8");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
    return res.sendFile(manifestPath);
  }
  return res.status(404).json({ error: "Manifest not found" });
};

app.get("/manifest.json", serveManifest);
app.get("/manifest.webmanifest", serveManifest);

const servePrivacyPolicy = (req: express.Request, res: express.Response) => {
  const privacyPath = path.join(publicDir, "privacy.html");
  if (fs.existsSync(privacyPath)) {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Access-Control-Allow-Origin", "*");
    return res.sendFile(privacyPath);
  }
  return res.status(404).send("Privacy policy not found");
};

app.get("/privacy", servePrivacyPolicy);
app.get("/privacy.html", servePrivacyPolicy);
app.get("/privacy-policy", servePrivacyPolicy);
app.get("/politique-confidentialite", servePrivacyPolicy);

app.get("/sw.js", (req, res) => {
  const swPath = path.join(publicDir, "sw.js");
  if (fs.existsSync(swPath)) {
    res.setHeader("Content-Type", "application/javascript; charset=utf-8");
    res.setHeader("Service-Worker-Allowed", "/");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
    return res.sendFile(swPath);
  }
  return res.status(404).send("// Service worker not found");
});

function isValidPngFile(filePath: string): boolean {
  try {
    if (!fs.existsSync(filePath)) return false;
    const fd = fs.openSync(filePath, "r");
    const buf = Buffer.alloc(8);
    const bytesRead = fs.readSync(fd, buf, 0, 8, 0);
    fs.closeSync(fd);
    return (
      bytesRead === 8 &&
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47 &&
      buf[4] === 0x0d &&
      buf[5] === 0x0a &&
      buf[6] === 0x1a &&
      buf[7] === 0x0a
    );
  } catch {
    return false;
  }
}

async function generateIconBuffer(iconName: string): Promise<Buffer | null> {
  const sharp = (await import("sharp")).default;
  const isMaskable = iconName.includes("maskable");
  const isDesktopShot = iconName.includes("screenshot-desktop");
  const isMobileShot = iconName.includes("screenshot-mobile");

  if (isDesktopShot) {
    const svgPath = path.join(publicDir, "icons", "screenshot-desktop.svg");
    if (fs.existsSync(svgPath)) {
      return sharp(svgPath).resize(1280, 720).png().toBuffer();
    }
  }
  if (isMobileShot) {
    const svgPath = path.join(publicDir, "icons", "screenshot-mobile.svg");
    if (fs.existsSync(svgPath)) {
      return sharp(svgPath).resize(750, 1334).png().toBuffer();
    }
  }

  const svgPath = path.join(publicDir, "icons", "icon.svg");
  if (!fs.existsSync(svgPath)) return null;

  let svgSource: Buffer | string = fs.readFileSync(svgPath);
  if (isMaskable) {
    // Full-bleed square background for adaptive maskable icons
    svgSource = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bgGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="50%" stop-color="#1e1b4b"/>
      <stop offset="100%" stop-color="#312e81"/>
    </linearGradient>
    <linearGradient id="accentGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#818cf8"/>
      <stop offset="50%" stop-color="#6366f1"/>
      <stop offset="100%" stop-color="#4f46e5"/>
    </linearGradient>
    <linearGradient id="glowGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#818cf8"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" fill="url(#bgGrad2)"/>
  <circle cx="256" cy="256" r="110" fill="none" stroke="url(#accentGrad2)" stroke-width="6" stroke-dasharray="14 10" stroke-opacity="0.6"/>
  <circle cx="256" cy="256" r="75" fill="none" stroke="url(#glowGrad2)" stroke-width="3" stroke-opacity="0.4"/>
  <circle cx="256" cy="146" r="14" fill="#38bdf8" />
  <circle cx="366" cy="256" r="14" fill="#818cf8" />
  <circle cx="256" cy="366" r="14" fill="#a855f7" />
  <circle cx="146" cy="256" r="14" fill="#6366f1" />
  <path d="M256 180 L278 234 L332 256 L278 278 L256 332 L234 278 L180 256 L234 234 Z" fill="url(#accentGrad2)"/>
  <circle cx="256" cy="256" r="18" fill="#ffffff"/>
</svg>`;
  }

  const size = iconName.includes("512")
    ? 512
    : iconName.includes("180")
      ? 180
      : iconName.includes("favicon")
        ? 64
        : 192;

  return sharp(typeof svgSource === "string" ? Buffer.from(svgSource) : svgSource)
    .resize(size, size)
    .png()
    .toBuffer();
}

async function ensureValidPngIcons() {
  const iconsDir = path.join(publicDir, "icons");
  if (!fs.existsSync(iconsDir)) return;

  const expectedIcons = [
    "icon-192.png",
    "icon-192-maskable.png",
    "icon-512.png",
    "icon-512-maskable.png",
    "apple-touch-icon.png",
    "favicon.png",
    "screenshot-desktop.png",
    "screenshot-mobile.png",
  ];

  for (const name of expectedIcons) {
    const target = path.join(iconsDir, name);
    if (!isValidPngFile(target)) {
      try {
        const buf = await generateIconBuffer(name);
        if (buf) {
          fs.writeFileSync(target, buf);
          const distTargetDir = path.join(process.cwd(), "dist", "icons");
          if (fs.existsSync(distTargetDir)) {
            fs.writeFileSync(path.join(distTargetDir, name), buf);
          }
          console.log(`[PWA Icons] Regenerated valid binary PNG: ${name}`);
        }
      } catch (err) {
        console.error(`[PWA Icons] Failed to regenerate ${name}:`, err);
      }
    }
  }
}

// Serve icons with exact binary MIME types (image/png, image/svg+xml)
app.get("/icons/:iconName", async (req, res) => {
  const iconName = path.basename(req.params.iconName);
  const publicFilePath = path.join(publicDir, "icons", iconName);
  const distFilePath = path.join(process.cwd(), "dist", "icons", iconName);
  const filePath = fs.existsSync(publicFilePath)
    ? publicFilePath
    : fs.existsSync(distFilePath)
      ? distFilePath
      : null;

  const ext = path.extname(iconName).toLowerCase();
  const forceDownload = req.query.download === "1" || req.query.download === "true";

  if (forceDownload) {
    res.setHeader("Content-Disposition", `attachment; filename="${iconName}"`);
  }

  if (ext === ".svg" && filePath && fs.existsSync(filePath)) {
    res.setHeader("Content-Type", "image/svg+xml");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Cache-Control", "public, max-age=86400");
    return res.sendFile(filePath);
  }

  if (ext === ".png") {
    if (filePath && isValidPngFile(filePath)) {
      res.setHeader("Content-Type", "image/png");
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.setHeader("Cache-Control", "public, max-age=86400");
      return res.sendFile(filePath);
    }

    // Generate valid binary PNG on the fly (and repair file on disk) if missing or corrupted
    try {
      const pngBuffer = await generateIconBuffer(iconName);
      if (pngBuffer) {
        try {
          fs.writeFileSync(publicFilePath, pngBuffer);
        } catch {
          // ignore read-only fs errors
        }
        res.setHeader("Content-Type", "image/png");
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Cache-Control", "public, max-age=86400");
        return res.send(pngBuffer);
      }
    } catch (err) {
      console.error("Failed on-the-fly PNG generation:", err);
    }
  }

  return res.status(404).send("Icon not found");
});

app.use(express.static(publicDir));

// Lazy initialization of Stripe client
let stripeClient: Stripe | null = null;
function getStripe(): Stripe | null {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    return null;
  }
  if (!stripeClient) {
    stripeClient = new Stripe(secretKey);
  }
  return stripeClient;
}

// Initialize Gemini Client server-side
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "AI Universe Server" });
});

// 1. Smart Recommendation Endpoint
app.post("/api/recommend", async (req, res) => {
  try {
    const { query, lang = "fr" } = req.body;

    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    const systemInstruction = `You are the AI Recommendation Engine for AI Universe, a universal AI directory and operating platform.
Analyze the user's prompt (written in language code '${lang}').
Determine:
1. The single best AI model for their request from top global AIs (e.g., chatgpt, claude, gemini, grok, deepseek, mistral, perplexity, midjourney, flux, veo, runway, suno, elevenlabs, cursor, github-copilot, consensus, notion-ai, alphafold).
2. A confidence score between 80 and 99.
3. A concise, compelling 2-sentence explanation in the user's language ('${lang}') explaining why this model is optimal.
4. 2-3 alternative AI model IDs.
5. If the request involves multiple steps (e.g. text + image + video + voice), outline a suggested workflow.

Return valid JSON adhering to the schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `User goal: "${query}"`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            bestAiId: { type: Type.STRING },
            bestAiName: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            reasoning: { type: Type.STRING },
            alternativeAiIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            isMultiStageProject: { type: Type.BOOLEAN },
          },
          required: ["bestAiId", "bestAiName", "confidence", "reasoning", "alternativeAiIds"],
        },
      },
    });

    const resultText = response.text || "{}";
    const data = JSON.parse(resultText);
    res.json({ success: true, recommendation: data });
  } catch (error: any) {
    console.error("Error in /api/recommend:", error);
    // Fallback recommendation response if API fails
    res.json({
      success: false,
      fallback: true,
      recommendation: {
        bestAiId: "chatgpt",
        bestAiName: "ChatGPT (GPT-4o)",
        confidence: 95,
        reasoning: "Un modèle très polyvalent adapté pour démarrer votre projet rapidement.",
        alternativeAiIds: ["claude", "gemini"],
      },
    });
  }
});

// 2. AI Agent Orchestrator Endpoint
app.post("/api/agent/orchestrate", async (req, res) => {
  try {
    const { goal, lang = "fr" } = req.body;

    if (!goal) {
      return res.status(400).json({ error: "Goal is required" });
    }

    const systemInstruction = `You are the AI Orchestrator Agent for AI Universe.
The user wants to accomplish a complex multi-stage creative or technical goal: "${goal}".
Break down this goal into 3 to 4 sequential steps across different AI specialties.
Allowed AI Model IDs and names to assign:
- Script / Text: 'chatgpt' (ChatGPT), 'claude' (Claude 3.7), 'gemini' (Gemini 2.5), 'deepseek' (DeepSeek R1)
- Image / Graphics: 'flux' (FLUX.1), 'midjourney' (Midjourney v6.1)
- Video / Animation: 'veo' (Veo 2/3.1), 'runway' (Runway Gen-3)
- Audio / Voice: 'elevenlabs' (ElevenLabs Voice), 'suno' (Suno v4)
- Code / Development: 'cursor' (Cursor AI), 'github-copilot' (GitHub Copilot)

For each step:
- Assign stepNumber (1, 2, 3...)
- stageType ('script', 'image', 'video', 'voice', 'code', 'translation')
- title in '${lang}'
- description in '${lang}'
- recommendedAiId
- aiName
- aiDeveloper
- aiCategory ('chat', 'image', 'video', 'audio', 'code', 'edu', 'pro', 'specialized')
- promptTemplate: concrete prompt to feed into that specific AI model.

Return valid JSON in language '${lang}'.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Project Goal: "${goal}"`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            projectName: { type: Type.STRING },
            summary: { type: Type.STRING },
            estimatedTime: { type: Type.STRING },
            estimatedCost: { type: Type.STRING },
            difficulty: { type: Type.STRING },
            steps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  stepNumber: { type: Type.INTEGER },
                  stageType: { type: Type.STRING },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  recommendedAiId: { type: Type.STRING },
                  aiName: { type: Type.STRING },
                  aiDeveloper: { type: Type.STRING },
                  aiCategory: { type: Type.STRING },
                  promptTemplate: { type: Type.STRING },
                },
                required: [
                  "stepNumber",
                  "stageType",
                  "title",
                  "description",
                  "recommendedAiId",
                  "aiName",
                  "aiDeveloper",
                  "aiCategory",
                  "promptTemplate",
                ],
              },
            },
          },
          required: ["projectName", "summary", "steps", "estimatedTime", "estimatedCost"],
        },
      },
    });

    const data = JSON.parse(response.text || "{}");
    res.json({ success: true, orchestration: data });
  } catch (error: any) {
    console.error("Error in /api/agent/orchestrate:", error);
    res.status(500).json({ error: "Failed to orchestrate workflow", message: error.message });
  }
});

// 3. AI Agent Execute Step Endpoint
app.post("/api/agent/execute-step", async (req, res) => {
  try {
    const { stageType, promptTemplate, lang = "fr", aiName = "Gemini" } = req.body;

    if (stageType === "voice" || stageType === "audio") {
      // Execute Real Text-to-Speech via Gemini TTS
      try {
        const speechResponse = await ai.models.generateContent({
          model: "gemini-3.1-flash-tts-preview",
          contents: [{ parts: [{ text: `Say warmly in ${lang}: ${promptTemplate}` }] }],
          config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: "Kore" },
              },
            },
          },
        });

        const base64Audio =
          speechResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

        return res.json({
          success: true,
          stageType,
          outputType: "audio",
          audioBase64: base64Audio,
          text: `[Audio synthétisé avec succès par ${aiName} / ElevenLabs Engine]`,
        });
      } catch (ttsError: any) {
        console.warn("TTS fallback execution:", ttsError.message);
        // Fallback text if TTS is unavailable
        return res.json({
          success: true,
          stageType,
          outputType: "text",
          text: `🎙️ [Script de voix-off généré pour ${aiName}]\n\n"${promptTemplate}"`,
        });
      }
    }

    // Default: Execute Text / Script / Storyboard generation via Gemini 3.6 Flash
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Execute the following generation task for AI model '${aiName}' in language '${lang}':\n\nTask Instructions / Prompt: ${promptTemplate}`,
      config: {
        systemInstruction: `You are simulating the execution result of the top-tier AI '${aiName}' for the project step. Produce an exceptional, polished, production-ready response in language '${lang}'. Do not write meta-commentary. Output the direct content immediately.`,
      },
    });

    res.json({
      success: true,
      stageType,
      outputType: "text",
      text: response.text,
    });
  } catch (error: any) {
    console.error("Error in /api/agent/execute-step:", error);
    res.status(500).json({ error: "Failed to execute step", message: error.message });
  }
});

// ==========================================
// 4. Server-Side User Accounts & Persistence
// ==========================================
interface ServerUserRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  company?: string;
  role?: string;
  plan: 'free' | 'premium' | 'business';
  registeredAt: string;
  bookmarkedIds: string[];
  userSubscriptions: { name: string; price: number; active: boolean }[];
  projectHistory: any[];
}

// In-Memory Server Database for Users
const serverUsersDb = new Map<string, ServerUserRecord>();

// Pre-seed a demo account for quick testing if desired
const demoUserId = "usr_demo_101";
serverUsersDb.set(demoUserId, {
  id: demoUserId,
  name: "Alex Morgan",
  email: "alex@aiuniverse.io",
  passwordHash: "demo123",
  company: "Innovate AI Labs",
  role: "AI Tech Lead",
  plan: "premium",
  registeredAt: new Date().toISOString(),
  bookmarkedIds: ["chatgpt", "claude", "flux", "elevenlabs"],
  userSubscriptions: [
    { name: "ChatGPT Plus (GPT-4o)", price: 20, active: true },
    { name: "Claude Pro (Claude 3.7)", price: 20, active: true },
    { name: "Midjourney Standard", price: 30, active: true }
  ],
  projectHistory: []
});

// Register Endpoint
app.post("/api/auth/register", (req, res) => {
  try {
    const { name, email, password, company, role, plan = "free" } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Champs obligatoires manquants (nom, e-mail, mot de passe)" });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Check if user already exists
    for (const existingUser of serverUsersDb.values()) {
      if (existingUser.email.toLowerCase() === normalizedEmail) {
        return res.status(400).json({ error: "Un compte existe déjà avec cette adresse e-mail. Veuillez vous connecter." });
      }
    }

    const userId = "usr_" + Date.now() + "_" + Math.random().toString(36).substring(2, 7);
    const newUser: ServerUserRecord = {
      id: userId,
      name: name.trim(),
      email: normalizedEmail,
      passwordHash: password, // Simple demonstration hash/store
      company: company ? company.trim() : "Indépendant",
      role: role ? role.trim() : "Utilisateur AI Universe",
      plan: plan === "premium" || plan === "business" ? plan : "free",
      registeredAt: new Date().toISOString(),
      bookmarkedIds: ["chatgpt", "claude", "flux"],
      userSubscriptions: [
        { name: "ChatGPT Plus", price: 20, active: true },
        { name: "Claude Pro", price: 20, active: true }
      ],
      projectHistory: []
    };

    serverUsersDb.set(userId, newUser);

    console.log(`[Server] New user registered: ${newUser.name} (${newUser.email}) - ID: ${userId}`);

    const { passwordHash, ...userPublic } = newUser;
    return res.json({
      success: true,
      message: "Compte créé et enregistré avec succès sur le serveur AI Universe.",
      user: userPublic,
      token: userId
    });
  } catch (err: any) {
    console.error("Error in /api/auth/register:", err);
    res.status(500).json({ error: "Erreur lors de l'inscription sur le serveur" });
  }
});

// Login Endpoint
app.post("/api/auth/login", (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "E-mail et mot de passe requis" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    let foundUser: ServerUserRecord | null = null;

    for (const user of serverUsersDb.values()) {
      if (user.email.toLowerCase() === normalizedEmail && user.passwordHash === password) {
        foundUser = user;
        break;
      }
    }

    if (!foundUser) {
      return res.status(401).json({ error: "Identifiants incorrects (E-mail ou mot de passe invalide)." });
    }

    const { passwordHash, ...userPublic } = foundUser;
    return res.json({
      success: true,
      message: "Connexion réussie. Données récupérées du serveur.",
      user: userPublic,
      token: foundUser.id
    });
  } catch (err: any) {
    console.error("Error in /api/auth/login:", err);
    res.status(500).json({ error: "Erreur lors de la connexion" });
  }
});

// Get User Profile Endpoint
app.get("/api/user/me", (req, res) => {
  try {
    const userId = (req.query.userId as string) || (req.headers["x-user-id"] as string);

    if (!userId || !serverUsersDb.has(userId)) {
      return res.status(404).json({ error: "Utilisateur non trouvé sur le serveur" });
    }

    const user = serverUsersDb.get(userId)!;
    const { passwordHash, ...userPublic } = user;
    res.json({ success: true, user: userPublic });
  } catch (err: any) {
    res.status(500).json({ error: "Erreur serveur lors de la récupération du profil" });
  }
});

// Sync User Data to Server Endpoint
app.post("/api/user/sync", (req, res) => {
  try {
    const { userId, bookmarkedIds, userSubscriptions, projectHistory, plan, company, role, name } = req.body;

    if (!userId || !serverUsersDb.has(userId)) {
      return res.status(404).json({ error: "Compte utilisateur introuvable pour la synchronisation" });
    }

    const user = serverUsersDb.get(userId)!;

    if (Array.isArray(bookmarkedIds)) user.bookmarkedIds = bookmarkedIds;
    if (Array.isArray(userSubscriptions)) user.userSubscriptions = userSubscriptions;
    if (Array.isArray(projectHistory)) user.projectHistory = projectHistory;
    if (plan) user.plan = plan;
    if (name) user.name = name;
    if (company) user.company = company;
    if (role) user.role = role;

    serverUsersDb.set(userId, user);

    console.log(`[Server] User data synced on server for ${user.name} (${user.id})`);

    const { passwordHash, ...userPublic } = user;
    res.json({ success: true, message: "Données synchronisées sur le serveur avec succès", user: userPublic });
  } catch (err: any) {
    console.error("Error in /api/user/sync:", err);
    res.status(500).json({ error: "Échec de la synchronisation serveur" });
  }
});

// ==========================================
// 5. Stripe Payments & Checkout Endpoints
// ==========================================

// Get Stripe configuration status
app.get("/api/stripe/config", (req, res) => {
  const isSecretKeySet = Boolean(process.env.STRIPE_SECRET_KEY && process.env.STRIPE_SECRET_KEY.trim() !== "");
  const publishableKey = process.env.VITE_STRIPE_PUBLISHABLE_KEY || null;

  res.json({
    configured: isSecretKeySet,
    publishableKey: publishableKey,
    mode: isSecretKeySet ? "live_or_test_keys" : "sandbox_simulation",
    message: isSecretKeySet
      ? "Stripe est configuré avec succès."
      : "Clés Stripe non configurées. Mode simulation actif (ou ajoutez STRIPE_SECRET_KEY dans l'environnement)."
  });
});

// Create Checkout Session
app.post("/api/stripe/create-checkout-session", async (req, res) => {
  try {
    const { plan, userId, returnUrl } = req.body;

    if (!plan || (plan !== "premium" && plan !== "business")) {
      return res.status(400).json({ error: "Plan invalide (premium ou business requis)" });
    }

    const stripe = getStripe();
    const appUrl = process.env.APP_URL || `http://localhost:${PORT}`;
    const baseUrl = returnUrl || appUrl;

    const planDetails = {
      premium: {
        name: "AI Universe Premium",
        amount: 1900, // 19.00 EUR
        description: "Accès illimité à l'Orchestrateur Multi-IA, comparateur 4 IA, TTS et export."
      },
      business: {
        name: "AI Universe Business Équipe",
        amount: 4900, // 49.00 EUR
        description: "Accès multi-utilisateurs centralisé, API batching, facturation groupe et support 24/7."
      }
    };

    const selectedPlan = planDetails[plan as "premium" | "business"];

    // If Stripe Secret Key is present, create real Stripe Checkout Session
    if (stripe) {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        mode: "subscription",
        line_items: [
          {
            price_data: {
              currency: "eur",
              product_data: {
                name: selectedPlan.name,
                description: selectedPlan.description
              },
              unit_amount: selectedPlan.amount,
              recurring: {
                interval: "month"
              }
            },
            quantity: 1
          }
        ],
        metadata: {
          userId: userId || "anonymous",
          plan: plan
        },
        success_url: `${baseUrl}?payment_success=true&plan=${plan}&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${baseUrl}?payment_cancelled=true`
      });

      return res.json({
        success: true,
        mode: "stripe_hosted",
        url: session.url,
        sessionId: session.id
      });
    }

    // Fallback: If Stripe key is not configured, simulate a successful upgrade flow
    if (userId && serverUsersDb.has(userId)) {
      const user = serverUsersDb.get(userId)!;
      user.plan = plan;
      serverUsersDb.set(userId, user);
    }

    return res.json({
      success: true,
      mode: "sandbox_simulation",
      message: `Plan activé avec succès (${selectedPlan.name}). Pour connecter de vrais paiements bancaires, configurez STRIPE_SECRET_KEY dans les variables d'environnement.`,
      plan: plan,
      planName: selectedPlan.name,
      amount: selectedPlan.amount / 100
    });
  } catch (err: any) {
    console.error("Error in /api/stripe/create-checkout-session:", err);
    res.status(500).json({ error: err.message || "Erreur lors de la création de la session Stripe" });
  }
});

// Stripe Webhook handler
app.post("/api/stripe/webhook", express.raw({ type: "application/json" }), (req, res) => {
  const stripe = getStripe();
  const sig = req.headers["stripe-signature"];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripe || !webhookSecret || !sig) {
    // If webhook secret isn't provided, acknowledge request
    return res.json({ received: true, simulated: true });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig as string, webhookSecret);
  } catch (err: any) {
    console.error("⚠️ Stripe Webhook signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const userId = session.metadata?.userId;
    const plan = session.metadata?.plan as "premium" | "business" | undefined;

    if (userId && plan && serverUsersDb.has(userId)) {
      const user = serverUsersDb.get(userId)!;
      user.plan = plan;
      serverUsersDb.set(userId, user);
      console.log(`[Stripe Webhook] Successfully upgraded user ${userId} to plan ${plan}`);
    }
  }

  res.json({ received: true });
});

// Start Server with Vite Integration
async function start() {
  await ensureValidPngIcons();
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Universe Server running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Fatal error starting server:", err);
  process.exit(1);
});
