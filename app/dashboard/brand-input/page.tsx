"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useAppStore } from "@/lib/store"
import { DashboardLayout } from "@/components/dashboard-layout"
import { InputPanel, FormField, StyledInput, StyledTextarea, SelectableCard, SelectableChip } from "@/components/input-panel"
import { AIPanel } from "@/components/ai-panel"
import { GradientButton } from "@/components/ui/gradient-button"
import { ProgressStep } from "@/components/ui/progress-step"
import { 
  Phone, 
  Calendar, 
  MessageCircle, 
  MapPin,
  Briefcase,
  Sparkles,
  Store,
  Scissors,
  Utensils,
  Wrench,
  Heart,
  Building2,
  Car,
  Dumbbell
} from "lucide-react"

const steps = [
  { id: "brand", title: "Brand Info" },
  { id: "visual", title: "Visual Truth" },
  { id: "generate", title: "AI Generation" },
  { id: "preview", title: "Preview" },
  { id: "edit", title: "Edit & Launch" },
]

const businessTypes = [
  { id: "salon", label: "Salon & Spa", icon: Scissors },
  { id: "restaurant", label: "Restaurant", icon: Utensils },
  { id: "contractor", label: "Contractor", icon: Wrench },
  { id: "healthcare", label: "Healthcare", icon: Heart },
  { id: "retail", label: "Retail Store", icon: Store },
  { id: "professional", label: "Professional", icon: Building2 },
  { id: "automotive", label: "Automotive", icon: Car },
  { id: "fitness", label: "Fitness", icon: Dumbbell },
]

const brandPersonalities = [
  { id: "professional", label: "Professional" },
  { id: "friendly", label: "Friendly & Warm" },
  { id: "premium", label: "Premium & Luxury" },
  { id: "modern", label: "Modern & Minimal" },
  { id: "playful", label: "Playful & Fun" },
  { id: "trustworthy", label: "Trustworthy" },
]

const conversionGoals = [
  { id: "call", label: "Phone Calls", icon: Phone, description: "Get customers to call you directly" },
  { id: "book", label: "Online Booking", icon: Calendar, description: "Let customers book appointments" },
  { id: "whatsapp", label: "WhatsApp Chat", icon: MessageCircle, description: "Start conversations on WhatsApp" },
  { id: "visit", label: "Store Visits", icon: MapPin, description: "Drive foot traffic to your location" },
]

export default function BrandInputPage() {
  const router = useRouter()
  const [loading, setLoading] = React.useState(false)
  
  // Form state from global store
  const {
    businessName, businessType, services, location, personalities, conversionGoal, setBrandInfo
  } = useAppStore()

  const setBusinessName = (val: string) => setBrandInfo({ businessName: val })
  const setBusinessType = (val: string) => setBrandInfo({ businessType: val })
  const setServices = (val: string) => setBrandInfo({ services: val })
  const setLocation = (val: string) => setBrandInfo({ location: val })
  const setConversionGoal = (val: string) => setBrandInfo({ conversionGoal: val })

  const togglePersonality = (id: string) => {
    setBrandInfo({
      personalities: personalities.includes(id) 
        ? personalities.filter(p => p !== id)
        : personalities.length < 3 ? [...personalities, id] : personalities
    })
  }

  // Dynamic AI suggestions based on form input
  const aiSuggestions = React.useMemo(() => {
    const suggestions = []
    
    if (businessType && !businessName) {
      suggestions.push({
        id: "1",
        type: "suggestion" as const,
        title: "Add your business name",
        description: `Great choice! Now add your ${businessTypes.find(b => b.id === businessType)?.label.toLowerCase()} business name to help us create your brand identity.`
      })
    }
    
    if (businessName && businessType) {
      suggestions.push({
        id: "2",
        type: "insight" as const,
        title: "Brand Identity",
        description: `"${businessName}" sounds ${personalities.includes("premium") ? "premium and upscale" : personalities.includes("friendly") ? "warm and approachable" : "professional"}. We&apos;ll design your website to match this vibe.`
      })
    }
    
    if (businessType === "salon" || businessType === "healthcare") {
      suggestions.push({
        id: "3",
        type: "tip" as const,
        title: "Online Booking Recommended",
        description: "Businesses like yours see 40% more conversions with online booking integration."
      })
    }
    
    if (location) {
      suggestions.push({
        id: "4",
        type: "insight" as const,
        title: "Local SEO Ready",
        description: `We&apos;ll optimize your site for "${location}" searches to help locals find you.`
      })
    }

    if (conversionGoal) {
      const goal = conversionGoals.find(g => g.id === conversionGoal)
      suggestions.push({
        id: "5",
        type: "suggestion" as const,
        title: "Conversion Strategy",
        description: `Your site will prominently feature ${goal?.label.toLowerCase()} CTAs above the fold and throughout key sections.`
      })
    }
    
    return suggestions
  }, [businessName, businessType, services, location, personalities, conversionGoal])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate processing and navigate
    await new Promise(resolve => setTimeout(resolve, 500))
    router.push("/dashboard/visual-truth")
  }

  const isFormValid = businessName && businessType && services && location && personalities.length > 0 && conversionGoal

  return (
    <DashboardLayout>
      {/* Progress indicator */}
      <div className="mb-8 flex justify-center">
        <ProgressStep steps={steps} currentStep={0} />
      </div>

      {/* Main content */}
      <form onSubmit={handleSubmit}>
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Left: Input Panel (60%) */}
          <div className="lg:col-span-3">
            <InputPanel 
              title="Tell us about your business"
              description="Help our AI understand your brand to create the perfect website"
            >
              {/* Business Type */}
              <FormField label="What type of business do you run?">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {businessTypes.map((type) => (
                    <SelectableCard
                      key={type.id}
                      selected={businessType === type.id}
                      onClick={() => setBusinessType(type.id)}
                    >
                      <div className="flex flex-col items-center gap-2 py-2">
                        <type.icon className="h-6 w-6 text-primary" />
                        <span className="text-xs font-medium text-center">{type.label}</span>
                      </div>
                    </SelectableCard>
                  ))}
                </div>
              </FormField>

              {/* Business Name */}
              <FormField 
                label="Business Name" 
                description="This will be used for your logo and branding"
              >
                <StyledInput
                  placeholder="e.g., Bella's Hair Studio"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                />
              </FormField>

              {/* Services */}
              <FormField 
                label="What services do you offer?" 
                description="List your main services - we'll create sections for each"
              >
                <StyledTextarea
                  placeholder="e.g., Haircuts, Color treatments, Styling, Bridal packages..."
                  value={services}
                  onChange={(e) => setServices(e.target.value)}
                />
              </FormField>

              {/* Location */}
              <FormField 
                label="Service Area / Location" 
                description="Where do you serve customers?"
              >
                <StyledInput
                  placeholder="e.g., Downtown Austin, TX"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </FormField>

              {/* Brand Personality */}
              <FormField 
                label="Brand Personality" 
                description="Select up to 3 traits that describe your brand"
              >
                <div className="flex flex-wrap gap-2">
                  {brandPersonalities.map((personality) => (
                    <SelectableChip
                      key={personality.id}
                      selected={personalities.includes(personality.id)}
                      onClick={() => togglePersonality(personality.id)}
                    >
                      {personality.label}
                    </SelectableChip>
                  ))}
                </div>
              </FormField>

              {/* Conversion Goal */}
              <FormField 
                label="Primary Conversion Goal" 
                description="What action do you want visitors to take?"
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  {conversionGoals.map((goal) => (
                    <SelectableCard
                      key={goal.id}
                      selected={conversionGoal === goal.id}
                      onClick={() => setConversionGoal(goal.id)}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/20">
                          <goal.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{goal.label}</p>
                          <p className="text-xs text-muted-foreground">{goal.description}</p>
                        </div>
                      </div>
                    </SelectableCard>
                  ))}
                </div>
              </FormField>

              {/* Submit */}
              <div className="pt-4">
                <GradientButton 
                  type="submit" 
                  size="lg" 
                  className="w-full sm:w-auto"
                  loading={loading}
                  disabled={!isFormValid}
                >
                  <Sparkles className="h-5 w-5" />
                  Generate My Website
                </GradientButton>
              </div>
            </InputPanel>
          </div>

          {/* Right: AI Panel (40%) */}
          <div className="lg:col-span-2">
            <AIPanel 
              title="AI Assistant"
              suggestions={aiSuggestions}
              loading={false}
            />
          </div>
        </div>
      </form>
    </DashboardLayout>
  )
}
