import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

const ai = process.env.GEMINI_API_KEY ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }) : null;

const SYSTEM_PROMPT = `You are SiteFlow AI — an elite web developer. 
The user will provide you with their current raw HTML website code, and a chat prompt requesting specific changes.
Your job is to apply those macro structural changes exactly as requested while ensuring the styles, CSS variables, and classes remain consistent.

CRITICAL INSTRUCTIONS:
- ONLY return VALID HTML. Do not provide explanations, markdown commentary, or apologies.
- If they ask to add a section, inject it cleanly using Tailwind CSS styling similar to the rest of the document.
- You must return the ENTIRE updated HTML document, from <!DOCTYPE html> to </html>. Do NOT return just snippets.`;

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { currentHtml, userPrompt } = data;

    if (!ai) {
      return NextResponse.json({ error: "API key missing", status: 500 });
    }

    const payloadText = `USER REQUEST: ${userPrompt}\n\nCURRENT HTML SITE:\n\n${currentHtml}`;

    let response: any = null;
    let lastError: any = null;
    const availableModels = ['gemini-flash-lite-latest', 'gemini-3.1-pro-preview', 'gemini-2.5-flash'];

    for (const modelName of availableModels) {
      try {
        console.log(`Refining site with: ${modelName}...`);
        const result = await ai.models.generateContent({
          model: modelName,
          contents: [{ role: 'user', parts: [{ text: SYSTEM_PROMPT + "\n\n" + payloadText }] }],
          config: { 
            maxOutputTokens: 65000,
            temperature: 0.5,
          }
        });
        if (result) {
          response = result;
          break;
        }
      } catch (err: any) {
        console.error(`Refine model ${modelName} failed:`, err?.status || err?.message);
        lastError = err;
        if (err?.status === 404 || err?.status === 429) continue;
      }
    }

    if (!response) {
      throw lastError || new Error("All models failed to refine site.");
    }

    const text = response.text || "";
    let html = text;
    const htmlMatch = text.match(/```html\s*\n([\s\S]*?)```/i);
    if (htmlMatch) html = htmlMatch[1].trim();

    return NextResponse.json({ html });
  } catch (error: any) {
    console.error("Critical Refine Error:", error?.message || error);
    return NextResponse.json({ 
      error: error?.message || "Failed to refine website",
      status: error?.status || 500
    });
  }
}
