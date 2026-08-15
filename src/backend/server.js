import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { register, login, me } from "./routes/auth.js";


import { aiResourceHandler } from "./routes/aiResources.js";
import { rankCareers } from "./logic/ranking.js";
import { calculateRiasecScores } from "./logic/personality.js";

/* =========================
   FIX __dirname
========================= */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* =========================
   ENV
========================= */
dotenv.config({ path: path.join(__dirname, ".env") });
console.log("GROQ KEY LOADED:", !!process.env.GROQ_API_KEY);

/* =========================
   APP
========================= */
const app = express();
app.use(cors());
app.use(express.json());

/* =========================
   DATA
========================= */
const careers = JSON.parse(
  fs.readFileSync(path.join(__dirname, "data", "careers.json"), "utf-8")
);

const institutes = JSON.parse(
  fs.readFileSync(path.join(__dirname, "data", "institutes.json"), "utf-8")
);

/* =========================
   ROUTES
========================= */
app.get("/", (req, res) => {
  res.json({ status: "Backend running" });
});

app.post("/api/recommend", (req, res) => {
  const { selectedInterest, selectedSubjects, quizAnswers } = req.body;

  const riasecScores = calculateRiasecScores(quizAnswers || []);
  const ranked = rankCareers(careers, selectedInterest, selectedSubjects, riasecScores);

  res.json(ranked.slice(0, 10));
});

app.post("/api/ai/resources", aiResourceHandler);

app.post("/api/auth/register", register);
app.post("/api/auth/login", login);
app.get("/api/auth/me", me);

/* =========================
   START
========================= */
app.listen(5000, () => {
  console.log("✅ Backend running on http://localhost:5000");
});
