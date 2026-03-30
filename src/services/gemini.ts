import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.warn("GEMINI_API_KEY is not set. AI features may not work.");
}

export const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export const getModel = (modelName = "gemini-3-flash-preview") => {
  return ai.models.generateContent.bind(ai.models);
};
