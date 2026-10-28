import dotenv from 'dotenv';
dotenv.config();

const API_KEY = process.env.GEMINI_API_KEY;

// Testing gemini-2.5-flash-lite via direct HTTP REST
const URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${API_KEY}`;

async function testDirect() {
  console.log("Sending direct HTTP request to gemini-2.5-flash-lite...");
  try {
    const res = await fetch(URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          { 
            parts: [{ text: "Return only raw JSON: {\"mood\": \"Grounded 🌿\", \"reflection\": \"Taking one step at a time builds real clarity.\", \"microAction\": \"Roll your shoulders back.\"}" }] 
          }
        ]
      })
    });

    const data = await res.json();
    console.log("Raw Response Status:", res.status);
    console.log("Response Body:\n", JSON.stringify(data, null, 2));
  } catch (err) {
    console.error("Direct fetch failed:", err);
  }
}

testDirect();