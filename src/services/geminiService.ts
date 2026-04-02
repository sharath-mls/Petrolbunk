import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function getFuelTips(vehicleType: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide 3 short, practical fuel-saving and maintenance tips for a ${vehicleType}. Keep each tip under 20 words. Format as a JSON array of strings.`,
      config: {
        responseMimeType: "application/json",
      }
    });
    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Error fetching AI tips:", error);
    return [
      "Maintain optimal tire pressure for better mileage.",
      "Avoid sudden acceleration and heavy braking.",
      "Regularly service your vehicle and change engine oil."
    ];
  }
}
