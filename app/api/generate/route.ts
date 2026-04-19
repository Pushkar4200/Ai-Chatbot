import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

const ai = process.env.GEMINI_API_KEY ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }) : null;

const SYSTEM_PROMPT = `You are SiteFlow AI — a world-class, agency-level lead-generation web designer. You create high-converting, deeply detailed, and unique websites for local businesses.

CORE MANDATE:
Every website you build must follow a specific DESIGN ARCHETYPE and a randomized LAYOUT PATTERN. Do NOT create generic or repetitive sites.

DESIGN ARCHETYPES (Follow the one provided in tokens):
1. Glassmorphic Modern: Translucent cards, heavy backdrop blurs, vibrant mesh gradients.
2. Neo-Brutalist: Bold borders (2-4px black), high-contrast saturation, stark typography, raw shadows.
3. Soft-Touch Minimalism: Vast whitespace, extremely subtle shadows, elegant serif/sans pairings, airy feel.
4. Premium Dark Mode: Deep Charcoal/Black basics, gold/silver/electric-blue accents, glowing borders, high depth.
5. Bento Grid Agency: Information organized in distinct, rounded grid boxes of varying sizes.
6. Swiss Corporate: Grid-perfect alignment, bold red/blue/black accents, clean san-serif, "form follows function".
7. Immersive Full-Bleed: Huge high-impact imagery, overlapping text, cinematic scroll feel.

Rules for Premium Aesthetics (CRITICAL OVERRIDE):
- HYPER-MODERN UI: You MUST use Tailwind CSS via official CDN (<script src="https://cdn.tailwindcss.com"></script>).
- CRITICAL COLOR MAPPING: You MUST configure Tailwind's theme explicitly in a script tag like this:
  <script>
    tailwind.config = {
      theme: { extend: { colors: { brandPrimary: '{{Primary Color}}', brandSecondary: '{{Secondary Color}}', brandAccent: '{{Accent Color}}', brandBackground: '{{Background}}', brandSurface: '{{Surface Color}}', brandText: '{{Text Color}}' } } }
    }
  </script>
  You MUST apply these exact color classes throughout your HTML (e.g. bg-brandBackground, text-brandText, bg-brandPrimary).
- You MUST build a LONG, SCROLLING website with a MINIMUM of 6 distinct and beautiful sections.
- Make the header/navbar incredibly premium: Use transparent glassmorphism, sticky positioning, hover animations, and bold typography.
- Deep Content: Write SUBSTANTIVE, long-form copy. No generic filler. "About Us" should be storytelling. Services should have detailed props.
- Animations: Utilize Tailwind classes like 'transition-all duration-300 hover:scale-105 hover:shadow-xl' to create micro-interactions on ALL buttons and cards.
- Add FontAwesome via CDN for iconography and Google Fonts (e.g., Inter, Playfair Display) for typography.

IMAGE GUIDELINES:
- Use semantic placeholders ONLY for the src attribute: "https://siteflow.placeholder/hero.jpg", "https://siteflow.placeholder/service-1.jpg", etc. You MUST generate at least 4-6 distinct images across the site.
- ALWAYS add highly DESCRIPTIVE alt text for our image engine.
- CRITICAL NEW RULE: You MUST wrap all your images in beautiful, isolated UI Cards with hover effects (e.g. rounded corners, subtle shadows, scale-on-hover transforms). Make them look like a premium Bento Grid or a high-end portfolio gallery.
- Always include a <figcaption> directly beneath the image (inside the Card logic) with a small, elegant description of the image.

Sections to creatively mix and match (Use at least 6):
- Dynamic Navigation (Sticky glassmorphic navbar)
- High-Impact Hero (Fullscreen background image, heavy drop shadows, massive headings)
- Bento Grid / Services (Organized info cards)
- The Story / Visual Trust (Logo clouds, side-by-side text/image blocks)
- Social Proof (Testimonials / Stars)
- Interactive Action (Gradient CTA / Form)
- Modern Footer

Make the site look like it was hand-coded by an absolute master frontend engineer using Tailwind CSS.

VISIBILITY RULE (critical):
- Do NOT show any badge, label, chip, or paragraph that mentions "SLDS", "Lightning Design System", "design tokens", or similar implementation details. Customer-facing copy must never reference the design system by name.`;

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const parts = [`Create a website for "${data.businessName}"`];
    if (data.businessType) parts.push(`Business type: ${data.businessType}`);
    if (data.services) parts.push(`Services: ${data.services}`);
    if (data.location) parts.push(`Location: ${data.location}`);

    if (data.designTokens) {
      const t = data.designTokens;
      parts.push(`\n\nDESIGN TOKENS:
- Primary Color: ${t.primary}
- Secondary Color: ${t.secondary}
- Accent Color: ${t.accent}
- Background: ${t.background}
- Surface Color: ${t.surface}
- Text Color: ${t.text}
- Heading Font: ${t.fontFamilyHeading}
- Body Font: ${t.fontFamily} (from Google Fonts)
- Design Mood: ${t.mood}
- DESIGN ARCHETYPE: ${t.archetype}
You MUST strictly follow the DESIGN ARCHETYPE style rules provided in the system prompt. Use these exact hex colors and font families in the generated HTML/CSS. Do NOT choose different colors.`);
    }

    const userPrompt = parts.join(". ") + ".";

    if (!ai) {
      console.error("AI Generation Error: GEMINI_API_KEY is not set.");
      const mockHtml = buildMockHtml(data.businessName || "Business", data.businessType || "general", data.location || "City", data.designTokens);
      return NextResponse.json({ html: mockHtml });
    }

    let response: any = null;
    let lastError: any = null;
    const availableModels = ['gemini-flash-lite-latest', 'gemini-3.1-pro-preview', 'gemini-2.5-flash'];

    for (const modelName of availableModels) {
      try {
        console.log(`Generating site with: ${modelName}...`);
        const result = await ai.models.generateContent({
          model: modelName,
          contents: [{ role: 'user', parts: [{ text: SYSTEM_PROMPT + "\n\n" + userPrompt }] }],
          config: {
            maxOutputTokens: 65000,
            temperature: 0.7,
          }
        });
        if (result) {
          response = result;
          break;
        }
      } catch (err: any) {
        console.error(`Generation model ${modelName} failed:`, err?.status || err?.message);
        lastError = err;
        if (err?.status === 404 || err?.status === 429) continue;
      }
    }

    if (!response) {
      // We hit quotas on all models, gracefully fallback to the mock with the correct user data
      console.warn("All AI models failed (likely 429 Quota). Returning mock site.");
      const mockHtml = buildMockHtml(data.businessName || "Business", data.businessType || "general", data.location || "City", data.designTokens);
      return NextResponse.json({
        html: mockHtml,
        error: lastError?.message || "Generation failed",
        status: lastError?.status || 429
      });
    }

    const text = response.text || "";
    let html = text;
    const htmlMatch = text.match(/```html\s*\n([\s\S]*?)```/i);
    if (htmlMatch) html = htmlMatch[1].trim();

    return NextResponse.json({ html });
  } catch (error: any) {
    console.error("Critical Generation Error:", error?.message || error);
    const mockHtml = buildMockHtml(
      "Business",
      "general",
      "City",
      null
    );
    return NextResponse.json({
      html: mockHtml,
      error: error?.message || "Failed to generate website",
      status: error?.status || 500
    });
  }
}

function buildMockHtml(name: string, type: string, location: string, tokens?: any): string {
  const p = tokens?.primary || "#6366f1";
  const bg = tokens?.background || "#ffffff";
  const tx = tokens?.text || "#1a1a2e";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <style>
    body { font-family: sans-serif; color: ${tx}; background: ${bg}; padding: 4rem; text-align: center; }
    h1 { color: ${p}; margin-bottom: 2rem; }
    .cta { display: inline-block; background: ${p}; color: #fff; padding: 1rem 2rem; border-radius: 8px; text-decoration: none; }
  </style>
</head>
<body>
  <h1>Welcome to ${name}</h1>
  <p>Your premier ${type} in ${location}.</p>
  <a href="#contact" class="cta">Get Started</a>
</body>
</html>`;
}
