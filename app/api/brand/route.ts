import { GoogleGenAI, Type } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: { 'User-Agent': 'aistudio-build' }
    }
  });
};

export async function POST(req: NextRequest) {
  try {
    const ai = getGeminiClient();
    if (!ai) {
      return NextResponse.json(
        {
          error: "GEMINI_API_KEY is missing. Plase configure your API Key to run real Brand Identity Generation.",
          isConfigError: true
        },
        { status: 500 }
      );
    }

    const { brandName, brandVoice, brandPillars, primaryPlatform } = await req.json();

    const prompt = `Create a comprehensive and localized strategic Brand Identity Book for:
- Brand Name: "${brandName}"
- Voice / Persona Target: "${brandVoice}"
- Input Content Pillars hint: "${brandPillars}"
- Primary Platform: "${primaryPlatform}"

Generate localized Indian context mixed with global SaaS standards. Return a valid JSON adhering to this schema:
{
  "brandIdentityStatement": "A highly premium brand elevator statement.",
  "voiceDescription": "Detailed tone notes (Hinglish/English mix guidelines).",
  "colors": [
    { "hex": "#FF6B00", "name": "Cozy Marigold", "description": "Used to spark warm feelings." },
    { "hex": "#1A1A2E", "name": "Navy Midnight", "description": "Provides luxurious visual anchors." },
    { "hex": "#00C853", "name": "Mint Leaf", "description": "Represents organic freshness." }
  ],
  "pillars": [
    { "name": "Product Rituals", "description": "Post detailed reels about raw sourcing." },
    { "name": "Street Aesthetics", "description": "Focus on evening vibes." }
  ],
  "personas": [
    {
      "name": "Rohan, The PGE Cohort Student",
      "demographics": "22, lives in PG hostel, drinks tea twice daily",
      "painPoints": "Needs affordable high-quality comfort drinks after classes.",
      "contentAngle": "Meme reels around surviving assignments with cutting chai."
    }
  ],
  "competitors": [
    {
      "name": "Local Franchise competitors",
      "followers": 15000,
      "strategy": "Static feed pictures of products.",
      "gapOpportunity": "Fails to post raw conversational video walkthroughs; focus on showing behind-the-scenes craft."
    }
  ]
}

Ensure all colors are real Hex codes (like #FF6B00, #6C3483, etc.) representing warm, modern tech and traditional styles. Make all generated texts rich and professionally tailored. Respond ONLY with raw JSON matching the schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["brandIdentityStatement", "voiceDescription", "colors", "pillars", "personas", "competitors"],
          properties: {
            brandIdentityStatement: { type: Type.STRING },
            voiceDescription: { type: Type.STRING },
            colors: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["hex", "name", "description"],
                properties: {
                  hex: { type: Type.STRING },
                  name: { type: Type.STRING },
                  description: { type: Type.STRING }
                }
              }
            },
            pillars: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["name", "description"],
                properties: {
                  name: { type: Type.STRING },
                  description: { type: Type.STRING }
                }
              }
            },
            personas: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["name", "demographics", "painPoints", "contentAngle"],
                properties: {
                  name: { type: Type.STRING },
                  demographics: { type: Type.STRING },
                  painPoints: { type: Type.STRING },
                  contentAngle: { type: Type.STRING }
                }
              }
            },
            competitors: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["name", "followers", "strategy", "gapOpportunity"],
                properties: {
                  name: { type: Type.STRING },
                  followers: { type: Type.INTEGER },
                  strategy: { type: Type.STRING },
                  gapOpportunity: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from AI generation system.");
    }

    return NextResponse.json(JSON.parse(text.trim()));

  } catch (error: any) {
    console.error("Brand Gen error:", error);
    return NextResponse.json({ error: error.message || "Failed to generate brand map" }, { status: 500 });
  }
}
