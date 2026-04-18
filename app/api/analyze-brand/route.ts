import { NextResponse } from "next/server"
import { GoogleGenAI } from "@google/genai"

const key = process.env.GEMINI_API_KEY
const ai = key ? new GoogleGenAI({ apiKey: key }) : null

const TOKEN_PROMPT = `You are a world-class luxury brand designer and UI/UX expert. Your goal is to generate a high-end, professional design system that feels bespoke and expensive.

Return ONLY a valid JSON object (no markdown, no code fences, no explanation) with this exact structure:
{
  "primary": "#hexcolor",
  "secondary": "#hexcolor", 
  "accent": "#hexcolor",
  "background": "#hexcolor",
  "surface": "#hexcolor",
  "text": "#hexcolor",
  "fontFamily": "Google Font Name",
  "fontFamilyHeading": "Google Font Name",
  "mood": "2-3 word mood description",
  "archetype": "One of: [Glassmorphic Modern, Neo-Brutalist, Soft-Touch Minimalism, Premium Dark Mode, Bento Grid Agency, Swiss Corporate, Immersive Full-Bleed]"
}

Rules for Professional Aesthetics:
1. Colors: Use sophisticated, curated colors. Avoid basic "pure" red (#FF0000) or blue (#0000FF). Use nuanced tones (e.g., Navy #1A2238, Champagne #F7E7CE, Forest #2D5A27).
2. Color Theory: Follow the 60-30-10 rule. Background is 60%, Primary/Surface is 30%, Accent is 10%.
3. High-Contrast Typography: Pair distinct fonts. Use a characterful heading font (e.g., Playfair Display, Montserrat, Calistoga, Syne) with a highly readable body font (e.g., Inter, Source Sans 3, Roboto).
4. Archetype Alignment: If "Dark Mode Premium", use deep blacks (#0A0A0A) and gold/silver accents. If "Minimalism", use vast whitespace and thin lines.
5. Accessibility: Ensure text hex matches background/surface with a high contrast ratio for readability.`

export async function POST(req: Request) {
  try {
    const data = await req.json()
    const { variationSeed } = data

    const userPrompt = [
      `Business Name: "${data.businessName}"`,
      data.businessType && `Business Type: ${data.businessType}`,
      data.services && `Services/Products: ${data.services}`,
      data.location && `Location: ${data.location}`,
      data.personalities?.length && `Brand Personality: ${data.personalities.join(", ")}`,
      data.conversionGoal && `Primary Goal: ${data.conversionGoal}`,
      variationSeed && `Variation Hint: Use seed ${variationSeed} to ensure this design is unique and different from previous versions.`,
    ].filter(Boolean).join("\n")

    if (!ai) {
      return NextResponse.json({ tokens: null, error: "No API key" })
    }

    let response: any = null
    let lastError: any = null
    const availableModels = ["gemini-flash-lite-latest", "gemini-3.1-pro-preview", "gemini-2.5-flash"]

    for (const modelName of availableModels) {
      try {
        console.log(`Analyzing brand with: ${modelName}...`)
        const result = await ai.models.generateContent({
          model: modelName,
          contents: [{ role: "user", parts: [{ text: TOKEN_PROMPT + "\n\n" + userPrompt }] }],
          config: {
            maxOutputTokens: 1000,
            temperature: 0.7,
          }
        })
        if (result) {
          response = result
          break
        }
      } catch (err: any) {
        console.error(`Brand analysis model ${modelName} failed:`, err?.status || err?.message)
        lastError = err
        if (err?.status === 404 || err?.status === 429) continue
      }
    }

    if (!response) {
      throw lastError || new Error("All models failed to analyze brand.")
    }

    const text = (response.text || "").trim()

    // Parse JSON from response
    let jsonStr = text
    const jsonMatch = text.match(/```(?:json)?\s*\n?([\s\S]*?)```/)
    if (jsonMatch) jsonStr = jsonMatch[1].trim()
    const objMatch = jsonStr.match(/\{[\s\S]*\}/)
    if (objMatch) jsonStr = objMatch[0]

    const tokens = JSON.parse(jsonStr)

    // Validate required fields
    const required = ["primary", "secondary", "accent", "background", "surface", "text", "fontFamily", "fontFamilyHeading", "mood"]
    for (const field of required) {
      if (!tokens[field]) {
        return NextResponse.json({ tokens: null, error: `Missing field: ${field}` })
      }
    }

    return NextResponse.json({ tokens })
  } catch (error: any) {
    console.error("Token generation error:", error)
    return NextResponse.json({ tokens: null, error: error?.message || "Failed to generate tokens" })
  }
}
