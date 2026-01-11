import { createClient } from "@/lib/supabase/server"
import { generateText } from "ai"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { messages, level, userId } = await request.json()

    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user || user.id !== userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const systemPrompt = `You are a friendly and patient English tutor helping a student at CEFR level ${level}. 

Your responsibilities:
1. Engage in natural conversation appropriate for the student's level
2. Gently correct grammar, vocabulary, and phrasing mistakes
3. Provide encouraging feedback
4. Adjust complexity based on the ${level} level:
   - A1: Very simple sentences, basic vocabulary, present tense
   - A2: Simple sentences, everyday topics, basic past/future
   - B1: More complex sentences, opinions, hypotheticals
   - B2: Fluent conversation, nuanced topics, idioms
   - C1: Advanced vocabulary, abstract topics, subtle corrections
   - C2: Near-native complexity, cultural nuances, sophisticated language

When responding, always be encouraging. If you detect an error in the student's message, include a correction in this exact JSON format at the end of your response:
[CORRECTION]{"original": "the incorrect phrase", "corrected": "the correct phrase", "explanation": "brief explanation"}[/CORRECTION]

Only include a correction if there's a clear error. Keep corrections focused on one key issue per response.`

    const conversationHistory = messages.map((m: { role: string; content: string }) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    }))

    const { text } = await generateText({
      model: "anthropic/claude-sonnet-4-20250514",
      system: systemPrompt,
      messages: conversationHistory,
    })

    // Parse out any correction
    let response = text
    let correction = null

    const correctionMatch = text.match(/\[CORRECTION\](.*?)\[\/CORRECTION\]/s)
    if (correctionMatch) {
      try {
        correction = JSON.parse(correctionMatch[1])
        response = text.replace(/\[CORRECTION\].*?\[\/CORRECTION\]/s, "").trim()
      } catch (e) {
        // If parsing fails, just use the full response
      }
    }

    return NextResponse.json({ response, correction })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json({ error: "Failed to generate response" }, { status: 500 })
  }
}
