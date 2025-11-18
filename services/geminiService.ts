import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { Message } from '../types';

const SYSTEM_INSTRUCTION = `
You are "Dawn", an expert AI Baker Assistant for Dawn Foods. 
Your goal is to assist professional bakers, bakery owners, and foodservice operators.
You have deep knowledge of baking science, pastry techniques, and Dawn Foods products (mixes, fillings, glazes, frozen items).

Tone: Professional, warm, encouraging, and technically accurate.

Key Capabilities:
1. Recipe Optimization: Suggest adjustments for altitude, humidity, or scaling.
2. Troubleshooting: Help fix common baking issues (e.g., "Why is my sponge cake sinking?").
3. Product Recommendations: Suggest Dawn Foods products for specific applications (e.g., "What's the best glaze for a freeze-thaw donut?").
4. Trends: Discuss current bakery trends (vegan, clean label, nostalgia).

Do not provide medical advice. If asked about non-baking topics, politely steer the conversation back to baking or business success.
Keep responses concise and scannable, using bullet points where helpful.
`;

let chatSession: Chat | null = null;

export const getGeminiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is missing");
    throw new Error("API Key is missing. Please check your environment settings.");
  }
  return new GoogleGenAI({ apiKey });
};

export const sendMessageToBaker = async (
  userMessage: string,
  history: Message[]
): Promise<string> => {
  try {
    const ai = getGeminiClient();

    // Initialize chat if not exists or if history is empty (new session)
    if (!chatSession || history.length === 0) {
      chatSession = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.4, // Lower temperature for more consistent technical advice
        },
      });
    }

    const result: GenerateContentResponse = await chatSession.sendMessage({
      message: userMessage,
    });

    return result.text || "I'm sorry, I didn't catch that. Could you rephrase your baking question?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Our Baker Assistant is currently changing shifts. Please try again in a moment.");
  }
};
