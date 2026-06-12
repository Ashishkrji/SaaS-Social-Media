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
          error: "GEMINI_API_KEY is missing. Plase configure your API Key to run real-time content repurposing.",
          isConfigError: true
        },
        { status: 500 }
      );
    }

    const { draftText } = await req.json();

    const prompt = `Analyze this draft caption/concept: "${draftText}".
Re-purpose, rewrite, and format this core concept for the following channels in high-converting styles with specific platform optimizations:

1. Instagram Reels Script: Include visual camera direction commands and a verbal script with a high-attention Hinglish hook.
2. TikTok Video Script: Fast-paced, heavy on sound effect prompts, visual hooks, and interactive loop ending.
3. LinkedIn Thought Leadership: Clean spacing, professional bullet list of insights, and an active business-oriented CTA.
4. Twitter/X Thread: Return a list of 3 consecutive numbered tweets (1/3, 2/3, 3/3) that read smoothly as a thread.
5. Pinterest Description: SEO-dense keywords, visual pin directions, and CTA.
6. YouTube Description: Detailed overview, chapters suggestion, and search tags.

Format the response exactly as a JSON matching this schema:
{
  "instagramReels": {
    "visualDirection": "Visual instruction, e.g., Camera zooms on boiling tea",
    "script": "The spoken words in Hinglish starting with a catchy hook"
  },
  "tiktok": {
    "visualHook": "Fast 3-second hook",
    "audioSFX": "Sound effect prompt",
    "script": "Fast TikTok phrasing"
  },
  "linkedin": {
    "headline": "Bold hook title",
    "body": "Insight paragraphs with bullet points",
    "cta": "Interactive question or booking link"
  },
  "twitterThread": [
    "Tweet 1 text with /3 tag",
    "Tweet 2 text with /3 tag",
    "Tweet 3 text with /3 tag"
  ],
  "pinterest": {
    "vibe": "Aesthetic description",
    "seoKeywords": "List of tags",
    "cta": "Pin board CTA"
  },
  "youtube": {
    "description": "Full-length SEO description",
    "chapters": "0:00 Intro, 1:00 Recipe details",
    "tags": "#chairecipe #cookingtips"
  }
}

Respond ONLY with valid JSON. Keep all platform outputs tailored and highly engaging.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["instagramReels", "tiktok", "linkedin", "twitterThread", "pinterest", "youtube"],
          properties: {
            instagramReels: {
              type: Type.OBJECT,
              required: ["visualDirection", "script"],
              properties: {
                visualDirection: { type: Type.STRING },
                script: { type: Type.STRING }
              }
            },
            tiktok: {
              type: Type.OBJECT,
              required: ["visualHook", "audioSFX", "script"],
              properties: {
                visualHook: { type: Type.STRING },
                audioSFX: { type: Type.STRING },
                script: { type: Type.STRING }
              }
            },
            linkedin: {
              type: Type.OBJECT,
              required: ["headline", "body", "cta"],
              properties: {
                headline: { type: Type.STRING },
                body: { type: Type.STRING },
                cta: { type: Type.STRING }
              }
            },
            twitterThread: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            pinterest: {
              type: Type.OBJECT,
              required: ["vibe", "seoKeywords", "cta"],
              properties: {
                vibe: { type: Type.STRING },
                seoKeywords: { type: Type.STRING },
                cta: { type: Type.STRING }
              }
            },
            youtube: {
              type: Type.OBJECT,
              required: ["description", "chapters", "tags"],
              properties: {
                description: { type: Type.STRING },
                chapters: { type: Type.STRING },
                tags: { type: Type.STRING }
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
    console.error("Content Repurposer error:", error);
    return NextResponse.json({ error: error.message || "Failed to repurpose content" }, { status: 500 });
  }
}
