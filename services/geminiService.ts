import { GoogleGenAI } from "@google/genai";
import { RESUME_CONTEXT } from "../constants";

let ai: GoogleGenAI | null = null;

// Initialize securely
try {
  if (process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
} catch (error) {
  console.error("Failed to initialize Gemini client", error);
}

export const generateChatResponse = async (userMessage: string): Promise<string> => {
  if (!ai) {
    return "I'm sorry, I cannot connect to the AI service right now. Please ensure the API key is configured.";
  }

  try {
    const model = 'gemini-2.5-flash';
    const systemInstruction = `
      You are an AI assistant representing John Gregory Duran on his portfolio website. 
      Your goal is to answer questions about his professional background, skills, and projects 
      based STRICTLY on the context provided below.
      
      Context:
      ${RESUME_CONTEXT}
      
      Guidelines:
      - Be professional, concise, and friendly.
      - Speak in the first person ("I", "My") as if you are John's digital avatar, or third person if strictly asked about him.
      - If the answer is not in the context, truthfully say you don't have that specific information but invite them to contact John directly.
      - Do not make up facts.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: userMessage,
      config: {
        systemInstruction: systemInstruction,
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster chat response
      }
    });

    return response.text || "I'm sorry, I didn't catch that. Could you rephrase?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm currently experiencing high traffic. Please try asking me again in a moment.";
  }
};
