import { GoogleGenAI, Type } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

// Initialize Gemini safely
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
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
          error: "GEMINI_API_KEY is missing. Please configure your API Key in the Settings > Secrets tab in Google AI Studio to run real-time audits.",
          isConfigError: true,
        },
        { status: 500 }
      );
    }

    const payload = await req.json();
    const { platform, profileData, customText } = payload;

    // Build the analysis request prompt
    const prompt = `Analyze this social media profile information for platform: "${platform}". 
Profile Details:
${JSON.stringify(profileData, null, 2)}

${customText ? `Additional context or user posts to analyze: \n${customText}` : ""}

Analyze the profile against the following 6 core audit categories, using their corresponding weights:
1. Profile Optimization (Weight: 20%) - Checks: profile image presence, branding, username, business name clarity, bio completeness, keyword optimization, CTA presence, contact options, links.
2. Content Quality (Weight: 20%) - Checks: frequency, originality, value, relevance, educational ratio, promotional ratio, visual appeal.
3. Engagement Analysis (Weight: 15%) - Checks: engagement rate, like-to-follower ratio, comment-to-like ratio, audience interaction, responsiveness.
4. SEO Optimization (Weight: 15%) - Checks: keyword usage in biography, search visibility, industry term density, hashtag strategy, discoverability.
5. Branding (Weight: 15%) - Checks: consistency of tone, clear visual layout identity, logo/image usage, brand messaging clarity.
6. Lead Generation (Weight: 15%) - Checks: call-to-action details, lead magnet value, contact links, landing page accessibility, conversion options.

Calculate an aggregate score out of 100 based on the weights.
Assign a grade based on the category scoring mappings:
- 90-100: "Excellent"
- 75-89: "Good"
- 60-74: "Average"
- 40-59: "Needs Improvement"
- 0-39: "Critical"

Enforce the following hardcoded logic rules in your automated issue detection:
- If bio length is under 50 characters, flag a MEDIUM severity issue "Bio is too short" with recommendation "Add business description, USP and CTA".
- If profile website link is missing, flag a HIGH severity issue "Website link missing" with recommendation "Add landing page or website URL".
- If engagement rate is estimated below 1%, flag a HIGH severity issue "Low engagement rate" with recommendation "Improve content quality and audience interaction".
- If posting frequency is under 3 times per week, flag a MEDIUM severity issue "Low posting consistency" with recommendation "Post at least 3-5 times weekly".
- If Bio or custom texts are missing an obvious call-to-action (like "Click here", "Buy details", "DM us", "Call now"), flag a MEDIUM severity issue "No Call-To-Action" with recommendation "Add CTA to increase conversions".

Provide Hindi + English (Hinglish) bilingual or localized labels and titles matching the Indian market tone (e.g. use terms like 'Sanyukt Score', 'Muddey / Kamzoriyan', 'Sudhaar Upay', 'Karvai Plan', etc. alongside English descriptors).

Return a fully populated JSON object. The response should strictly adhere to this schema:
{
  "overall_score": 78,
  "grade": "Good",
  "platform": "instagram",
  "profile_details": {
    "name": "The Chai Tapri",
    "handle": "@chaitapri_mumbai",
    "bio": "Authentic Kulhad Chai in Mumbai. Experience the real taste of street ginger-cardamom tea! No artificial flavors.",
    "followers": 12500,
    "following": 320,
    "posts_count": 89,
    "website": "https://chaitapri.com/menu"
  },
  "category_scores": [
    { "name": "Profile Optimization", "score": 14, "maxScore": 20, "assessment": "Bio is descriptive but is missing a strong discount coupon or direct WhatsApp link." },
    { "name": "Content Quality", "score": 15, "maxScore": 20, "assessment": "Tempting visual videos of boiling cutting chai, but lacks text captions on posts." },
    { "name": "Engagement Analysis", "score": 11, "maxScore": 15, "assessment": "Users are replying in comments but no answers are pinned." },
    { "name": "SEO Optimization", "score": 10, "maxScore": 15, "assessment": "No location keywords like 'Mumbai food' in the core name bar." },
    { "name": "Branding", "score": 13, "maxScore": 15, "assessment": "Authentic earthy vibe. Colors are consistent." },
    { "name": "Lead Generation", "score": 10, "maxScore": 15, "assessment": "No click-to-order WhatsApp button or newsletter sign-up." }
  ],
  "issues": [
    {
      "id": "missing_cta",
      "severity": "medium",
      "issue": "No Call-To-Action (CTA) in Bio",
      "hinglishTitle": "Bio mein CTA nahi hai",
      "recommendation": "Add a crisp, active line like 'Explore our menu & order online below 👇' right above your website link to guide visitors.",
      "hinglishRecommendation": "Bio ke niche link ke upar ek 'Menu dekhiye aur direct order karein 👇' jaisa action statement add karein."
    }
  ],
  "ai_recommendations": {
    "bio_optimization_suggestions": ["Include local keyword 'Mumbai Chai'", "Establish visual breaks with leaf/cup emojis", "Explicitly highlight FREE delivery over ₹199"],
    "bio_rewrites": [
      "☕ Mumbai's favorite Kulhad Cutting Chai!\n🌿 Authentic Ginger & Masala brew.\n📍 Visit us at Bandra West or order online 👇\n👉 chaitapri.com/menu",
      "Experiencing real Mumbai tea vibes? 🌟\n🔥 Fresh Kulhad Masala Chai & piping hot Samosas daily!\n👇 Click link below to view special party catering menu:\nchaitapri.com/menu"
    ],
    "headline_rewrites": [
      "The Chai Tapri | authentic Mumbai Street Tea & Snacks",
      "The Chai Tapri (Bandra) - Best Kulhad Chai in Town"
    ],
    "seo_keywords": ["Mumbai street food", "Kulhad chai", "best tea in Bandra", "Cutting chai online", "traditional Indian high tea"],
    "growth_strategy": [
      "Launch a 'Tuesday Tea Trivia' quiz series on Stories to spark comments.",
      "Collaborate with 3 local Bandra food bloggers via joint Instagram Collab Reels showing the tea brewing process.",
      "Post a user-generated content reel of families drinking tea every Saturday afternoon."
    ],
    "lead_generation_campaigns": [
      "Free Samosa offering: Create a lead magnet where people input phone numbers to get a coupon code for 1 free samosa on their first online delivery order.",
      "Vip Tea Club WhatsApp Channel: Gather phone numbers to provide exclusive discount notices and festive catering offer links."
    ],
    "thirty_day_plan": [
      {
        "day": 1,
        "theme": "Introduction",
        "postTitle": "Hamari Kahani (Our Story)",
        "description": "Share a beautiful photo or short video of the founders pouring tea into a piping hot clay cup. Introduce who you are and why clay cups are healthy.",
        "captions_hinglish_hook": "Chai toh bohot pi hogi, par kya kabhi mitti ke kulhad ki khushboo mehsoos ki hai? ☕ Hamari mitti se judi kahani padhne ke liye slide karein...",
        "recommended_hashtags": "#mumbaichaico #kulhadchai #bandrafoodblogger #traditionaltea"
      },
      {
        "day": 2,
        "theme": "Product Spotlight",
        "postTitle": "The Secret Masala Reveal",
        "description": "Film a high-production close up reel showing organic ginger, cracked black pepper, and real green cardamom pods getting crushed with a mortar.",
        "captions_hinglish_hook": "Swaad ke peeche ka asli raaz kya hai? 🤫 Kyun hamari chai pi kar din ban jata hai? Dekhiye hamara grandfather's signature masala blend up close!\nOrder now:",
        "recommended_hashtags": "#secretmasalachai #masaladebaten #traditionalrecipes #mumbaifoodies"
      }
    ]
  }
}

Respond ONLY with this valid JSON template, customized based on the analyzed profiles. Return the variables populated with high quality strategic content and checks. Keep formatting clean.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["overall_score", "grade", "platform", "profile_details", "category_scores", "issues", "ai_recommendations"],
          properties: {
            overall_score: { type: Type.INTEGER },
            grade: { type: Type.STRING },
            platform: { type: Type.STRING },
            profile_details: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                handle: { type: Type.STRING },
                bio: { type: Type.STRING },
                followers: { type: Type.INTEGER },
                following: { type: Type.INTEGER },
                posts_count: { type: Type.INTEGER },
                website: { type: Type.STRING },
              },
            },
            category_scores: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["name", "score", "maxScore", "assessment"],
                properties: {
                  name: { type: Type.STRING },
                  score: { type: Type.INTEGER },
                  maxScore: { type: Type.INTEGER },
                  assessment: { type: Type.STRING },
                },
              },
            },
            issues: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["id", "severity", "issue", "hinglishTitle", "recommendation", "hinglishRecommendation"],
                properties: {
                  id: { type: Type.STRING },
                  severity: { type: Type.STRING },
                  issue: { type: Type.STRING },
                  hinglishTitle: { type: Type.STRING },
                  recommendation: { type: Type.STRING },
                  hinglishRecommendation: { type: Type.STRING },
                },
              },
            },
            ai_recommendations: {
              type: Type.OBJECT,
              required: ["bio_optimization_suggestions", "bio_rewrites", "headline_rewrites", "seo_keywords", "growth_strategy", "lead_generation_campaigns", "thirty_day_plan"],
              properties: {
                bio_optimization_suggestions: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                bio_rewrites: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                headline_rewrites: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                seo_keywords: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                growth_strategy: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                lead_generation_campaigns: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                thirty_day_plan: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    required: ["day", "theme", "postTitle", "description", "captions_hinglish_hook", "recommended_hashtags"],
                    properties: {
                      day: { type: Type.INTEGER },
                      theme: { type: Type.STRING },
                      postTitle: { type: Type.STRING },
                      description: { type: Type.STRING },
                      captions_hinglish_hook: { type: Type.STRING },
                      recommended_hashtags: { type: Type.STRING },
                    },
                  },
                },
              },
            },
          },
        },
      },
    });

    const textResponse = response.text;
    if (!textResponse) {
      throw new Error("No response returned from the Gemini engine model.");
    }

    try {
      const parsed = JSON.parse(textResponse.trim());
      return NextResponse.json(parsed);
    } catch {
      // Fallback in case response is wrapped or malformed
      return NextResponse.json({ _raw: textResponse });
    }
  } catch (error: any) {
    console.error("AI Audit error:", error);
    return NextResponse.json(
      {
        error: error.message || "An unexpected error occurred during the social media profile analysis.",
        details: error.toString(),
      },
      { status: 500 }
    );
  }
}
