import { GoogleGenAI } from "@google/genai";

// Fix: Check for API_KEY existence and initialize GoogleGenAI with it directly as per guidelines.
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateContent = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    // Fix: Re-throw the error to be handled by the UI component for better user feedback.
    if (error instanceof Error) {
        throw new Error(`Error from API: ${error.message}`);
    }
    throw new Error("An unexpected error occurred while contacting the Gemini API.");
  }
};