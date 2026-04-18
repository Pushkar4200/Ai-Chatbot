// Generates unique, harmonious color palettes based on business inputs

export interface DesignTokens {
  primary: string
  secondary: string
  accent: string
  background: string
  surface: string
  text: string
  fontFamily: string
  fontFamilyHeading: string
  mood: string
  archetype: string
}

// Curated palettes per business type + personality combos
const PALETTE_PRESETS: Record<string, { primary: string; secondary: string; accent: string; bg: string; surface: string; text: string }[]> = {
  salon: [
    { primary: "#D4A574", secondary: "#E8C5A0", accent: "#8B6F4E", bg: "#FFF9F5", surface: "#FFF3EB", text: "#3D2B1F" },
    { primary: "#C77DBA", secondary: "#E4B3D8", accent: "#8B4F83", bg: "#FDF5FC", surface: "#F9EDF8", text: "#2D1B2E" },
    { primary: "#B8860B", secondary: "#DAA520", accent: "#966F00", bg: "#FFFDF5", surface: "#FFF8E7", text: "#2C2200" },
  ],
  restaurant: [
    { primary: "#C0392B", secondary: "#E74C3C", accent: "#922B21", bg: "#FFFAF9", surface: "#FFF0EE", text: "#2C1810" },
    { primary: "#D35400", secondary: "#E67E22", accent: "#A04000", bg: "#FFFCF5", surface: "#FFF4E6", text: "#2C1A00" },
    { primary: "#1B5E20", secondary: "#2E7D32", accent: "#145218", bg: "#F5FFF6", surface: "#E8F5E9", text: "#0D2E10" },
  ],
  contractor: [
    { primary: "#1565C0", secondary: "#42A5F5", accent: "#0D47A1", bg: "#F5F9FF", surface: "#E3F2FD", text: "#0D2137" },
    { primary: "#F57F17", secondary: "#FFA726", accent: "#E65100", bg: "#FFFDF5", surface: "#FFF8E1", text: "#2C2200" },
    { primary: "#37474F", secondary: "#546E7A", accent: "#263238", bg: "#F5F7F8", surface: "#ECEFF1", text: "#1A2327" },
  ],
  healthcare: [
    { primary: "#00897B", secondary: "#26A69A", accent: "#00695C", bg: "#F5FFFD", surface: "#E0F2F1", text: "#0D2E2A" },
    { primary: "#1976D2", secondary: "#42A5F5", accent: "#1565C0", bg: "#F5F9FF", surface: "#E3F2FD", text: "#0D2137" },
    { primary: "#5C6BC0", secondary: "#7986CB", accent: "#3F51B5", bg: "#F5F6FF", surface: "#E8EAF6", text: "#1A1F3A" },
  ],
  retail: [
    { primary: "#E91E63", secondary: "#F06292", accent: "#AD1457", bg: "#FFFAFC", surface: "#FCE4EC", text: "#2C0F1A" },
    { primary: "#FF6F00", secondary: "#FFA000", accent: "#E65100", bg: "#FFFCF5", surface: "#FFF3E0", text: "#2C1A00" },
    { primary: "#6A1B9A", secondary: "#AB47BC", accent: "#4A148C", bg: "#FDF5FF", surface: "#F3E5F5", text: "#1A0D20" },
  ],
  professional: [
    { primary: "#1A237E", secondary: "#3949AB", accent: "#0D1553", bg: "#F5F6FF", surface: "#E8EAF6", text: "#111333" },
    { primary: "#004D40", secondary: "#00796B", accent: "#003D33", bg: "#F5FFFD", surface: "#E0F2F1", text: "#0D2420" },
    { primary: "#37474F", secondary: "#607D8B", accent: "#263238", bg: "#F8F9FA", surface: "#ECEFF1", text: "#1A2327" },
  ],
  automotive: [
    { primary: "#D32F2F", secondary: "#EF5350", accent: "#B71C1C", bg: "#FFFAFA", surface: "#FFEBEE", text: "#2C1010" },
    { primary: "#212121", secondary: "#424242", accent: "#F57C00", bg: "#FAFAFA", surface: "#F5F5F5", text: "#1A1A1A" },
    { primary: "#0D47A1", secondary: "#1976D2", accent: "#FF6F00", bg: "#F5F9FF", surface: "#E3F2FD", text: "#0D2137" },
  ],
  fitness: [
    { primary: "#E53935", secondary: "#FF7043", accent: "#BF360C", bg: "#FFFAF9", surface: "#FBE9E7", text: "#2C1410" },
    { primary: "#00C853", secondary: "#69F0AE", accent: "#00A844", bg: "#F5FFF9", surface: "#E8F5E9", text: "#0D2E14" },
    { primary: "#6200EA", secondary: "#B388FF", accent: "#4A00B4", bg: "#FAF5FF", surface: "#EDE7F6", text: "#1A0D33" },
  ],
}

// Fonts mapped to personality
const FONT_MAP: Record<string, { body: string; heading: string }> = {
  professional: { heading: "Playfair Display", body: "Source Sans 3" },
  friendly: { heading: "Nunito", body: "Open Sans" },
  premium: { heading: "Cormorant Garamond", body: "Lato" },
  modern: { heading: "Inter", body: "Inter" },
  playful: { heading: "Quicksand", body: "Nunito" },
  trustworthy: { heading: "Merriweather", body: "Source Sans 3" },
  default: { heading: "Inter", body: "Inter" },
}

const MOOD_MAP: Record<string, string[]> = {
  salon: ["Warm & Inviting", "Elegant & Refined", "Soft & Luxurious"],
  restaurant: ["Appetizing & Bold", "Cozy & Rustic", "Fresh & Modern"],
  contractor: ["Strong & Reliable", "Industrial & Clean", "Professional & Trustworthy"],
  healthcare: ["Calm & Reassuring", "Clinical & Clean", "Caring & Warm"],
  retail: ["Vibrant & Trendy", "Bold & Exciting", "Chic & Sophisticated"],
  professional: ["Corporate & Sleek", "Authoritative & Classic", "Modern & Clean"],
  automotive: ["Powerful & Dynamic", "Sleek & Premium", "Bold & Energetic"],
  fitness: ["Energetic & Intense", "Fresh & Active", "Bold & Motivating"],
}

function hashString(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash |= 0
  }
  return Math.abs(hash)
}

export function generateDesignTokens(
  businessName: string,
  businessType: string,
  personalities: string[],
  seed?: number
): DesignTokens {
  // Pick a palette variation based on the business name hash + seed
  const presets = PALETTE_PRESETS[businessType] || PALETTE_PRESETS.professional
  const baseHash = hashString(businessName || "default")
  const combinedHash = baseHash + (seed || 0)
  const paletteIndex = combinedHash % presets.length
  const palette = presets[paletteIndex]

  // Pick fonts based on the first personality trait
  // Also shift fonts based on seed for more variety
  const personalitiesPool = [...personalities, "default"]
  const primaryPersonality = personalitiesPool[combinedHash % personalitiesPool.length]
  const fonts = FONT_MAP[primaryPersonality] || FONT_MAP.default

  // Pick mood
  const moods = MOOD_MAP[businessType] || MOOD_MAP.professional
  const moodIndex = combinedHash % moods.length
  const mood = moods[moodIndex]

  const archetypes = [
    "Glassmorphic Modern",
    "Bold High-Contrast",
    "Soft Pastel Minimalism",
    "Dark Mode Premium",
    "Bento Grid Layout",
    "Clean Corporate",
    "Neo-Brutalist Tech"
  ]
  const archetype = archetypes[combinedHash % archetypes.length]

  return {
    primary: palette.primary,
    secondary: palette.secondary,
    accent: palette.accent,
    background: palette.bg,
    surface: palette.surface,
    text: palette.text,
    fontFamily: fonts.body,
    fontFamilyHeading: fonts.heading,
    mood,
    archetype,
  }
}

