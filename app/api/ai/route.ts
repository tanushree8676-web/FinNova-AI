import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    // Mocking Ollama / DeepSeek call
    // In production, you would use:
    // fetch('http://ollama:11434/api/generate', { ... })
    
    const mockInsight = "Based on your spending analysis, you can save 15% more this month if you cut down on dining out.";
    
    return NextResponse.json({ insight: mockInsight }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to generate AI insight." }, { status: 500 });
  }
}
