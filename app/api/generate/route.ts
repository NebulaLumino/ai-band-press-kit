import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const client = new OpenAI({
      baseURL: "https://api.deepseek.com/v1",
      apiKey: process.env.OPENAI_API_KEY,
    });

    const { bandName, bandHistory, genres, bandMembers } = await req.json();

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "You are a professional publicist. Generate press kit with engaging 2-3 paragraph bio, key facts table, stage plot summary, tech rider overview, and press quotes.",
        },
        {
          role: "user",
          content: `Band Name: ${bandName}\nBand History: ${bandHistory}\nGenres: ${genres}\nBand Members: ${bandMembers}`,
        },
      ],
      max_tokens: 1024,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (error: unknown) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
