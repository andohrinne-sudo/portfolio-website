import { GoogleGenAI } from "@google/genai";
import "dotenv/config"; // Ensure this is installed to read your .env file

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  console.error("❌ ERROR: GEMINI_API_KEY not found in environment.");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

async function testConnection() {
  console.log("🔄 Testing Gemini API connection...");
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", // Using stable version for testing
      contents: "Say 'Connection Successful!' if you can hear me.",
    });

    console.log("✅ SUCCESS:", response.text);
  } catch (error) {
    console.error("❌ API ERROR:", error.message);
    if (error.message.includes("403")) {
      console.log("💡 TIP: Check if the 'Generative Language API' is enabled in your Google Cloud project.");
    }
  }
}

testConnection();