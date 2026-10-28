import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const SYSTEM_INSTRUCTION = `
You are MindCanvas, a compassionate, mindful, and non-judgmental journaling companion.
Analyze the user's journal entry and return ONLY a valid, raw JSON object (without markdown code blocks, backticks, or extra commentary).

The JSON structure must match this exact format:
{
  "mood": "Single mood label with one emoji (e.g., Overwhelmed 🌧️, Calm 🌿, Hopeful 🌅)",
  "reflection": "2 to 3 gentle, empathetic, validating sentences mirroring their state without giving unsolicited advice.",
  "microAction": "One immediate, low-effort somatic or grounding step doable in under 2 minutes."
}
`;

app.post('/api/reflect', async (req, res) => {
  try {
    const { journalText } = req.body;

    if (!journalText || !journalText.trim()) {
      return res.status(400).json({ error: "Journal entry cannot be empty." });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`;

    const promptPayload = {
      contents: [
        {
          parts: [
            {
              text: `${SYSTEM_INSTRUCTION}\n\nUser Journal Entry:\n"""${journalText}"""`
            }
          ]
        }
      ],
      generationConfig: {
        responseMimeType: "application/json"
      }
    };

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(promptPayload)
    });

    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData.error?.message || `HTTP ${response.status}`);
    }

    const data = await response.json();
    const rawContent = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    
    // Clean potential markdown tags safely
    const cleanJson = rawContent.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
    const parsedData = JSON.parse(cleanJson);

    return res.status(200).json(parsedData);

  } catch (error) {
    console.error("Reflection Endpoint Error:", error.message);
    return res.status(500).json({ 
      error: error.message || "Something went wrong while generating your reflection."
    });
  }
});

app.listen(PORT, () => {
  console.log(`MindCanvas server is actively listening on http://localhost:${PORT}`);
});