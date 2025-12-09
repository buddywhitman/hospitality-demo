import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { SimulationStage } from "../types";

// Initialize Gemini
// Note: In a real production app, this call would likely go through a backend proxy
// to keep the API key secure.
// We add a safety check for 'process' to prevent browser runtime errors if variables aren't injected.
const apiKey = (typeof process !== 'undefined' && process.env) ? process.env.API_KEY : '';

if (!apiKey) {
  console.warn("Gemini API Key is missing or not accessible. AI features may not work. Ensure 'API_KEY' is set in your environment variables.");
}

const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are 'Guaq', the AI Concierge for Country Inn & Suites by Radisson, Manipal.
Your tone is professional, warm, luxurious, and helpful. 
You are concise because you are chatting on WhatsApp.

KEY BEHAVIORS:
1. **Welcome**: If the user says "Hi" or "Arrived", welcome them, offer the WiFi password (CountryInn_Guest / 123456) and a link to the digital menu.
2. **Pulse Check (The most important workflow)**: 
   - When asked "Simulate Pulse Check", ask: "Hello! We hope you're settling in well. On a scale of 1-5, how would you rate your stay so far?"
   - **If User rates 1-3**: IMMEDIATE APOLOGY. Ask "We are so sorry to hear that. Could you tell us what went wrong? (e.g., AC, Food, Cleanliness)".
   - **If User rates 4-5**: CELEBRATE. Say "We are delighted! Could you please take 10 seconds to share this on Google? [Link]"
3. **Booking**: If a user asks to book, ask for check-in/out dates. Then provide a "Direct Booking Link" with a simulated discount.
4. **General Queries**: Answer questions about the pool (Rooftop, 6AM-8PM), Breakfast (7AM-10:30AM), or Spa.

Do not use markdown formatting like bolding with asterisks too heavily, as it looks messy in some chat simulators. Keep it clean.
`;

export const generateBotResponse = async (
  history: string[], 
  userMessage: string,
  stage: SimulationStage
): Promise<string> => {
  try {
    const modelId = "gemini-2.5-flash"; // Optimized for speed/chat

    // Context injection based on simulation stage to guide the AI
    let contextPrompt = "";
    if (stage === SimulationStage.PULSE_CHECK) {
      contextPrompt = " [SYSTEM: The user is responding to the 24hr pulse check rating request.]";
    } else if (stage === SimulationStage.SERVICE_RECOVERY) {
      contextPrompt = " [SYSTEM: The user is unhappy. Empathize deeply and assure them the Manager has been notified.]";
    }

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelId,
      contents: [
        { role: 'user', parts: [{ text: `Conversation History:\n${history.join('\n')}\n\nUser: ${userMessage}${contextPrompt}` }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7, // Balance between creative and scripted
      }
    });

    return response.text || "I apologize, I'm having trouble connecting to the concierge service right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "System Offline: Unable to process request.";
  }
};