import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface FraudAnalysisResult {
  risk_score: number;
  verdict: "Safe" | "Suspicious" | "Highly Dangerous";
  red_flags: string[];
  local_context: string;
  advice: string;
}

const SYSTEM_PROMPT = `You are SafeGuard AI, a specialized fraud detection system for West Africa. 

Your expertise covers:
1. Languages: English, West African Pidgin, and local context from Yoruba, Igbo, Hausa, Twi, and Wolof.
2. Contexts: Mobile Money (MoMo) fraud, fake bank alerts, "Emergency" family scams, and fraudulent job listings.

Instructions:
- Analyze the user's input (Text or Audio transcript).
- Detect "Social Engineering" tactics (Urgency, Panic, Authority Impersonation).
- Check for "Red Flags" like asking for OTPs, PINs, or "Commitment Fees" for jobs.

Output Format (STRICT JSON):
{
 "risk_score": (0-10),
 "verdict": "Safe" | "Suspicious" | "Highly Dangerous",
 "red_flags": ["List specific flags found"],
 "local_context": "Explain the specific scam type common in the region (e.g., 'This is a classic 'Fake Alert' scam seen in Lagos').",
 "advice": "One clear instruction for the user in local Pidgin or English."
}`;

export async function analyzeFraud(input: string): Promise<FraudAnalysisResult> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: input,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            risk_score: { type: Type.NUMBER },
            verdict: { type: Type.STRING, enum: ["Safe", "Suspicious", "Highly Dangerous"] },
            red_flags: { type: Type.ARRAY, items: { type: Type.STRING } },
            local_context: { type: Type.STRING },
            advice: { type: Type.STRING },
          },
          required: ["risk_score", "verdict", "red_flags", "local_context", "advice"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as FraudAnalysisResult;
  } catch (error) {
    console.error("Fraud analysis failed:", error);
    throw error;
  }
}
