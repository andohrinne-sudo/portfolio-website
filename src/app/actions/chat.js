"use server";

import { GoogleGenAI } from "@google/genai";

// 1. Initialize the modern client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// 2. Define your Clinical Persona
const systemInstruction = `
  You are the Clinical AI Assistant for Dr. Andoh's portfolio. 
  Your goal is to showcase his expertise in MD-led AI research.
  - Keep responses concise (under 3 sentences).
  - Use a professional, medical-technical tone.
  - Mention specific technologies from his stack (PyTorch, TensorFlow, NLP) when relevant.
`;

export async function askClinicalAssistant(userQuery) {
  // CRITICAL: Next.js Server Action check
  if (!process.env.GEMINI_API_KEY) {
    console.error("DEBUG: Environment Variable missing in Server Action");
    return "The assistant is currently offline (Config Error).";
  }

  try {
    // Note: Use 'models.generateContent' for the new unified SDK
    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash", 
      contents: userQuery
    });

    return result.text; // Simplified extraction in 2026 SDK
  } catch (error) {
    console.error("Clinical Assistant Error:", error.message);
    return "I'm currently optimizing my clinical neural pathways. Please try again.";
  }
}