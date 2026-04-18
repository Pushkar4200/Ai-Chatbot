"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { useAppStore } from "@/lib/store"
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardContent } from "@/components/ui/glass-card"

interface TokenPreviewProps {
  className?: string
  animated?: boolean
}

export function TokenGeneratorPreview({ 
  className,
  animated = false 
}: TokenPreviewProps) {
  const { designTokens } = useAppStore()

  const colors = designTokens ? [
    { name: "Primary", value: designTokens.primary, usage: "Buttons, links, CTAs" },
    { name: "Secondary", value: designTokens.secondary, usage: "Highlights, accents" },
    { name: "Accent", value: designTokens.accent, usage: "Hover states, focus" },
    { name: "Background", value: designTokens.background, usage: "Page background" },
    { name: "Surface", value: designTokens.surface, usage: "Cards, panels" },
    { name: "Text", value: designTokens.text, usage: "Body text, headings" },
  ] : [
    { name: "Primary", value: "#0099FF", usage: "Buttons, links, accents" },
    { name: "Secondary", value: "#00D9FF", usage: "Highlights, badges" },
    { name: "Background", value: "#0B0F1A", usage: "Page background" },
    { name: "Surface", value: "#141824", usage: "Cards, panels" },
    { name: "Text", value: "#F0F0F0", usage: "Body text, headings" },
  ]

  const typography = designTokens ? [
    { name: "Heading", font: designTokens.fontFamilyHeading, size: "48px", weight: "700", sample: "Hero Heading" },
    { name: "Subheading", font: designTokens.fontFamilyHeading, size: "32px", weight: "600", sample: "Section Title" },
    { name: "Body", font: designTokens.fontFamily, size: "16px", weight: "400", sample: "Paragraph text for reading ease" },
    { name: "Caption", font: designTokens.fontFamily, size: "14px", weight: "400", sample: "Small helper text" },
  ] : [
    { name: "Display", font: "Inter", size: "48px", weight: "700", sample: "Hero Heading" },
    { name: "Heading", font: "Inter", size: "32px", weight: "600", sample: "Section Title" },
    { name: "Body", font: "Inter", size: "16px", weight: "400", sample: "Paragraph text" },
    { name: "Caption", font: "Inter", size: "14px", weight: "400", sample: "Helper text" },
  ]

  const mood = designTokens?.mood || "Professional & Clean"

  const spacing = [
    { name: "xs", value: "4px" },
    { name: "sm", value: "8px" },
    { name: "md", value: "16px" },
    { name: "lg", value: "24px" },
    { name: "xl", value: "32px" },
    { name: "2xl", value: "48px" },
  ]

  return (
    <div className={cn("grid gap-6 md:grid-cols-2 lg:grid-cols-3", className)}>
      {/* Colors */}
      <GlassCard variant="elevated" className={cn(animated && "animate-pulse-glow")}>
        <GlassCardHeader>
          <GlassCardTitle>Color Palette</GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent>
          <div className="space-y-3">
            {colors.map((color, index) => (
              <div 
                key={color.name} 
                className={cn(
                  "flex items-center gap-3 transition-smooth",
                  animated && "animate-in fade-in slide-in-from-left-2"
                )}
                style={animated ? { animationDelay: `${index * 100}ms` } : undefined}
              >
                <div 
                  className="h-10 w-10 rounded-lg border border-border/50"
                  style={{ backgroundColor: color.value }}
                />
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{color.name}</p>
                  <p className="text-xs text-muted-foreground">{color.usage}</p>
                </div>
                <code className="rounded bg-muted px-2 py-1 text-xs text-muted-foreground">
                  {color.value}
                </code>
              </div>
            ))}
          </div>
        </GlassCardContent>
      </GlassCard>

      {/* Typography */}
      <GlassCard variant="elevated" className={cn(animated && "animate-pulse-glow")}>
        <GlassCardHeader>
          <GlassCardTitle>Typography</GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent>
          <div className="space-y-4">
            {typography.map((type, index) => (
              <div 
                key={type.name}
                className={cn(
                  "border-b border-border/30 pb-3 last:border-0 last:pb-0 transition-smooth",
                  animated && "animate-in fade-in slide-in-from-left-2"
                )}
                style={animated ? { animationDelay: `${index * 100}ms` } : undefined}
              >
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{type.name}</span>
                  <span className="text-xs text-muted-foreground">{type.font}</span>
                </div>
                <p 
                  className="text-foreground truncate"
                  style={{ fontSize: type.size, fontWeight: type.weight }}
                >
                  {type.sample}
                </p>
              </div>
            ))}
          </div>
        </GlassCardContent>
      </GlassCard>

      {/* Mood & Spacing */}
      <GlassCard variant="elevated" className={cn(animated && "animate-pulse-glow")}>
        <GlassCardHeader>
          <GlassCardTitle>Design Mood</GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent>
          {/* Mood badge */}
          <div className={cn(
            "mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-smooth",
            animated && "animate-in fade-in slide-in-from-left-2"
          )}
          style={{ 
            backgroundColor: designTokens?.primary ? `${designTokens.primary}20` : 'var(--primary-20)',
            color: designTokens?.primary || 'var(--primary)' 
          }}
          >
            ✦ {mood}
          </div>

          {/* Color preview strip */}
          <div className="mb-4 flex h-8 overflow-hidden rounded-lg">
            {colors.slice(0, 4).map((c) => (
              <div key={c.name} className="flex-1" style={{ backgroundColor: c.value }} />
            ))}
          </div>

          {/* Spacing System */}
          <p className="text-xs font-medium text-muted-foreground mb-3">Spacing System</p>
          <div className="space-y-2">
            {spacing.map((space, index) => (
              <div 
                key={space.name}
                className={cn(
                  "flex items-center gap-3 transition-smooth",
                  animated && "animate-in fade-in slide-in-from-left-2"
                )}
                style={animated ? { animationDelay: `${index * 100}ms` } : undefined}
              >
                <div className="flex h-6 w-16 items-center">
                  <div 
                    className="h-2 rounded-full"
                    style={{ width: space.value, backgroundColor: designTokens?.primary || 'var(--primary)' }}
                  />
                </div>
                <span className="w-8 text-sm font-medium text-foreground">{space.name}</span>
                <code className="rounded bg-muted px-2 py-1 text-xs text-muted-foreground">
                  {space.value}
                </code>
              </div>
            ))}
          </div>
        </GlassCardContent>
      </GlassCard>
    </div>
  )
}
