import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function listMyModels() {
  try {
    const response = await ai.models.list();
    console.log("\n--- Models Available For Your Key ---");
    for await (const m of response) {
      if (m.name.includes("flash") || m.name.includes("gemini")) {
        console.log(m.name);
      }
    }
  } catch (err) {
    console.error("List error:", err);
  }
}

listMyModels();