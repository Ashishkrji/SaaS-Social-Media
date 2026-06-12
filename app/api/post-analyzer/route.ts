import { GoogleGenAI, Type } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

export async function POST(req: NextRequest) {
  try {
    const ai = getGeminiClient();
    if (!ai) {
      return NextResponse.json(
        {
          error: "GEMINI_API_KEY is missing. Please configure your API Key in the Settings > Secrets tab to run real-time post analysis.",
          isConfigError: true,
        },
        { status: 500 }
      );
    }

    const { captionText, platform, targetAudience } = await req.json();

    if (!captionText || captionText.trim() === "") {
      return NextResponse.json({ error: "Caption text cannot be empty." }, { status: 400 });
    }

    const prompt = `Analyze the following social media post text/caption for platform: "${platform || 'instagram'}". 
Target Audience context: "${targetAudience || 'General digital consumers'}".

Post text to analyze:
"""
${captionText}
"""

Evaluate the post against these 12 critical qualitative checks specified in our guidelines. Rate each check as "Outstanding", "Aesthetic/Satisfying", "Needs Polish", or "Critical Fix":
1. Hook effectiveness (Does it grab standard readers in the first 3 seconds?)
2. Caption quality (Overall storytelling flow & vocabulary)
3. CTA presence (Is there a clear next action for the user?)
4. Keyword optimization (Do core terms highlight high search discoverability?)
5. Hashtag quality (Relevance and context mapping)
6. Hashtag quantity (Is it overstuffed or well-balanced?)
7. Readability score (Paragraph spacing, clear formatting, lack of word salad)
8. Emotional appeal (Triggers FOMO, desire, inspiration, or curiosity)
9. Engagement triggers (Comment prompt, questions, interactive invitations)
10. Content structure (Bullet layouts, clean symbols, and line breaks)
11. Brand alignment (Authentic, consistent branding voice)
12. Virality potential (Relatability and shareability factor)

Provide detailed diagnostic scores, specific bilingual (Hinglish/English helpful for Indian makers) feedback for what was done right, and actionable 'Upay' (fix recommendations), especially proposing 3 distinct high-impact rewritten Alternative Hooks (first lines) and dynamic emoji additions.

Return a JSON adhering strictly to this schema:
{
  "readability_score_out_of_100": 75,
  "virality_meter_percentage": 65,
  "overall_critique": "A robust post that has good core valuable content, but lacks standard micro-breaks, list layout spacing, and is missing a direct call to action.",
  "qualitative_checks": [
    { "name": "Hook effectiveness", "status": "Needs Polish", "feedback": "First line is too passive. You are asking 'Did you know' instead of kicking off with an active bold outcome statement." },
    { "name": "CTA presence", "status": "Critical Fix", "feedback": "No CTA detected. The post ends on a generic quote instead of guiding readers." }
  ],
  "structural_rephrasings": {
    "proposed_cta": "👇 Save this post for your next trip, or DM 'TRAVEL' to get our curated PDF itinerary map free!",
    "alternative_hooks": [
      "🔥 Don't plan your Bandra trip until you read this checklist!",
      "🤫 The hidden street spot in Mumbai 99% of food bloggers missed last month...",
      "Stop wasting ₹500 on cafe snacks! Try this traditional Kulhad spot instead ☕"
    ]
  },
  "hashtag_audit": {
    "quantity_count": 4,
    "assessment": "Healthy quantity, but missing high-volume local tags. Switch generic tags for specific locations.",
    "recommended_hashtags": ["#bandrafoodwalk", "#mumbaistreetsnack", "#kulhadchaitea", "#localmumbaiguide"]
  },
  "hinglish_tips": [
    "Pehli line ko suspenseful banayein taaki user 'See More' par click karein.",
    "Lambi paragraphs ko split karke har 2 line ke baad bullet points add karein."
  ]
}

Ensure the response is completely compliant JSON with all fields populated. Do not include markdown wraps or backticks outside of the JSON representation.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["readability_score_out_of_100", "virality_meter_percentage", "overall_critique", "qualitative_checks", "structural_rephrasings", "hashtag_audit", "hinglish_tips"],
          properties: {
            readability_score_out_of_100: { type: Type.INTEGER },
            virality_meter_percentage: { type: Type.INTEGER },
            overall_critique: { type: Type.STRING },
            qualitative_checks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["name", "status", "feedback"],
                properties: {
                  name: { type: Type.STRING },
                  status: { type: Type.STRING },
                  feedback: { type: Type.STRING },
                },
              },
            },
            structural_rephrasings: {
              type: Type.OBJECT,
              required: ["proposed_cta", "alternative_hooks"],
              properties: {
                proposed_cta: { type: Type.STRING },
                alternative_hooks: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
              },
            },
            hashtag_audit: {
              type: Type.OBJECT,
              required: ["quantity_count", "assessment", "recommended_hashtags"],
              properties: {
                quantity_count: { type: Type.INTEGER },
                assessment: { type: Type.STRING },
                recommended_hashtags: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
              },
            },
            hinglish_tips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
        },
      },
    });

    const textResponse = response.text;
    if (!textResponse) {
      throw new Error("No response returned from the post analysis Gemini model.");
    }

    try {
      const parsed = JSON.parse(textResponse.trim());
      return NextResponse.json(parsed);
    } catch {
      return NextResponse.json({ _raw: textResponse });
    }
  } catch (error: any) {
    console.error("Post Analyzer error:", error);
    return NextResponse.json(
      {
        error: error.message || "An unexpected error occurred during post/caption analysis.",
        details: error.toString(),
      },
      { status: 500 }
    );
  }
}
