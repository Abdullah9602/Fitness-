import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateWorkout(goal: string, equipment: string, fitnessLevel: string) {
  const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `Generate a highly professional, detailed workout plan for a high-performer.
  Goal: ${goal}
  Equipment Available: ${equipment}
  Fitness Level: ${fitnessLevel}
  
  Format the output in clean Markdown. Include:
  1. A catchy name for the routine.
  2. A brief overview of the strategy.
  3. The exercises with sets, reps, and rest periods.
  4. One expert tip to maximize results.
  Keep it encouraging but elite and focused.`;

  try {
    const result = await model.generateContent(prompt);
    return result.text;
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw new Error("Failed to generate workout plan. Please try again.");
  }
}
