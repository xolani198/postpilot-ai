import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { topic, platform, tone } = await req.json();

        // 1. Get user niche
        const user = await prisma.user.findUnique({
            where: { id: session.user.id },
        });

        if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

        // 2. Check limits for free tier
        if (user.plan === "free" && user.postsGenerated >= 5) {
            return NextResponse.json({ error: "Free tier limit reached. Please upgrade to Pro." }, { status: 403 });
        }

        // 3. Construct System Prompt based on Niche
        const nicheContext = getNicheContext(user.niche || "general");

        const systemPrompt = `
      You are an expert social media manager for ${user.niche} professionals. 
      ${nicheContext}
      Your goal is to write a highly engaging ${platform} post in a ${tone} tone.
      
      RULES:
      - For LinkedIn: Professional, thought-leadership style, use line breaks.
      - For Instagram: Visual, catchy, use emojis, focus on lifestyle/results.
      - For Facebook: Community-focused, conversational, clear call-to-action.
      - Do NOT use generic placeholders like [Name]. 
      - If business name is unknown, use generic but professional phrasing.
      
      Return the output as a JSON object with:
      {
        "text": "The post content",
        "hashtags": "#hashtag1 #hashtag2 #hashtag3"
      }
    `;

        const userPrompt = `Topic: ${topic}`;

        const completion = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt },
            ],
            response_format: { type: "json_object" },
        });

        const result = JSON.parse(completion.choices[0].message.content || "{}");

        // 4. Persistence & Stats
        await prisma.$transaction([
            prisma.post.create({
                data: {
                    userId: user.id,
                    platform,
                    content: result.text,
                    hashtags: result.hashtags,
                },
            }),
            prisma.user.update({
                where: { id: user.id },
                data: { postsGenerated: { increment: 1 } },
            }),
        ]);

        return NextResponse.json(result);
    } catch (error) {
        console.error("AI Generation error:", error);
        return NextResponse.json({ error: "Failed to generate content" }, { status: 500 });
    }
}

function getNicheContext(niche: string) {
    switch (niche) {
        case "real-estate":
            return "Focus on property value, neighborhood lifestyle, trust, and luxury. Use terms like 'market value', 'investment', 'dream home', 'curb appeal'. Always sound authoritative yet approachable.";
        case "dental":
            return "Focus on oral health, confidence, pain-free experiences, and professional care. Use terms like 'smile transformation', 'hygiene', 'preventative care', 'modern technology'.";
        case "legal":
            return "Focus on protection, rights, peace of mind, and expert advocacy. Use professional, reserved, and highly trustworthy language. Avoid being overly 'salesy'.";
        case "restaurant":
            return "Focus on flavor, atmosphere, social connection, and chef-curated experiences. Use sensory language—smell, taste, texture. High energy and inviting.";
        case "fitness":
            return "Focus on results, energy, discipline, and community support. Use motivational, high-intensity language. Empower the reader.";
        case "consulting":
            return "Focus on ROI, strategy, growth, and efficiency. Sound like a thought leader. Use data-driven and logical language.";
        default:
            return "Focus on professional value, customer service, and problem-solving.";
    }
}
