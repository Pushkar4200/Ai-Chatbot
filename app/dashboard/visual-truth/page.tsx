"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useAppStore } from "@/lib/store"
import { DashboardLayout } from "@/components/dashboard-layout"
import { InputPanel, FormField } from "@/components/input-panel"
import { AIPanel } from "@/components/ai-panel"
import { GlassCard, GlassCardContent } from "@/components/ui/glass-card"
import { ProgressStep } from "@/components/ui/progress-step"
import {
  Upload,
  Sparkles,
  Zap,
  TrendingUp,
  Eye,
  Wand2,
  X,
  Loader,
  CheckCircle2,
  ImagePlus,
} from "lucide-react"

const steps = [
  { id: "brand", title: "Brand Info" },
  { id: "visual", title: "Visual Truth" },
  { id: "generate", title: "AI Generation" },
  { id: "preview", title: "Preview" },
  { id: "edit", title: "Edit & Launch" },
]

// Curated Unsplash photo IDs per business category
const IMAGE_LIBRARY: Record<string, string[]> = {
  salon: ["1560066984-138dadb4c035","1522337360788-8b13dee7a37e","1487412720507-e7ab37603c6f","1596462502278-27bfdc403348","1570172619644-dfd03ed5d3c7","1445205170230-053b83016050","1490481651871-ab68de25d43d","1469334031218-e382a71b716b","1503951914875-452162b0f3f1","1585747860019-024e754e8f54","1621605815971-fbc98d665033","1540555700478-4be289fbec6d"],
  restaurant: ["1504674900247-0877df9cc836","1555396273-367ea4eb4db5","1517248135467-4c7edcad34c4","1414235077428-338989a2e8c0","1476224203421-9ac39bcb3327","1552566626-98f62b96471a","1424847651672-bf20a4b0982b","1537047902294-62a40c20a6ae","1495474472287-4d71bcdd2085","1509042239860-f550ce710b93","1559496417-e7f25cb247f3","1498804103079-a6351b050096"],
  contractor: ["1503387762-592deb58ef4e","1504307651254-35680f356dfd","1541888946425-d81bb19240f5","1487958449943-2429e8be8625","1581094794329-c8112a89af12","1590644365607-1db10ee3de9e","1513467535987-fd81bc7d62f8","1504307651254-35680f356dfd","1581578731548-c64695cc6952","1527515545081-5db817172677","1558317374-067fb5f30001","1563453392212-326f5e854473"],
  healthcare: ["1576091160399-112ba8d25d1d","1505751172876-fa1923c5c528","1559757175-5700dde675bc","1532938911079-1b06ac7ceec7","1579684385127-1ef15d508118","1551190822-a9ec5186ab9f","1538108149393-fbbd81895907","1631815588090-d4bfec5b1b89","1606811971618-4486d14f3f99","1588776814546-1ffcf47267a5","1629909613654-28e377c37b09","1505751172876-fa1923c5c528"],
  retail: ["1441986300917-64674bd600d8","1515886657613-9f3515b0c78f","1558618666-fcd25c85f82e","1445205170230-053b83016050","1490481651871-ab68de25d43d","1515562141207-7a88fb7ce338","1535632066927-ab7c9ab60908","1506630448388-4e683c67ddb0","1573408301185-9146fe634ad0","1541123356219-284ebe98ae80","1617038260897-41a1f14a8ca0","1600607687939-ce8a6c25118c"],
  professional: ["1454165804606-c3d57bc86b40","1507679799987-c73779587ccf","1486406146926-c627a92ad1ab","1573164713988-8665fc963095","1556761175-5973dc0f32e7","1497366216548-37526070297c","1497366754770-54fc7d425f52","1568992688065-536aad8a12f6","1554224155-6726b3ff858f","1460925895917-afdab827c52f","1579532537598-459ecdaf39cc","1611974789855-9c2a0a7236a3"],
  automotive: ["1492144534655-ae79c964c9d7","1503376780353-7e6692767b70","1580273916550-e323be2ae537","1549317661-bd32c8ce0db2","1494976388531-d1058494cdd8","1533473359331-d2618f9ce7df","1568605117036-5fe5e7765c17","1542362567-b07ad671b4e2","1492144534655-ae79c964c9d7","1503376780353-7e6692767b70","1580273916550-e323be2ae537","1549317661-bd32c8ce0db2"],
  fitness: ["1517649763962-0c623066013b","1461896836934-bd45ba055097","1534438327276-14e5300c3a48","1552674605-db6ffd4facb5","1571019614242-c5c5dee9f50b","1549060279-7aa2d77dd74e","1581009146145-b5ef050c2e1e","1574680096145-d05b13a5fd37","1544367567-0f2fcb009e0b","1506126613332-22ea3c5e6b26","1575052814086-f385e2e2ad1b","1599447421416-3414500d18a5"],
  general: ["1454165804606-c3d57bc86b40","1556761175-5973dc0f32e7","1486406146926-c627a92ad1ab","1573164713988-8665fc963095","1497366216548-37526070297c","1507679799987-c73779587ccf","1497366754770-54fc7d425f52","1568992688065-536aad8a12f6","1518770660439-4636190af475","1461749280684-dccba630e2f6","1504384308090-c894fdcc538d","1519389950473-47ba0277781c"],
}

function buildUrl(id: string, w = 600, h = 400) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`
}

// Business-specific image upload categories
const BUSINESS_CATEGORIES: Record<string, { id: string; label: string; icon: string; description: string; uploadHint: string }[]> = {
  salon: [
    { id: "space", label: "Salon Interior", icon: "💇", description: "Your chairs, mirrors, styling stations", uploadHint: "Upload photos of your salon space and styling stations" },
    { id: "services", label: "Hair & Treatments", icon: "✨", description: "Haircuts, coloring, treatments in action", uploadHint: "Upload before/after hair transformations or treatment photos" },
    { id: "team", label: "Your Stylists", icon: "👩‍🎨", description: "Stylists at work, team photos", uploadHint: "Upload photos of your stylists or team" },
    { id: "products", label: "Products & Tools", icon: "🧴", description: "Products you use, tools of the trade", uploadHint: "Upload photos of products or tools you use" },
  ],
  restaurant: [
    { id: "food", label: "Dishes & Menu", icon: "🍽️", description: "Your best dishes, signature items", uploadHint: "Upload photos of your best dishes and signature items" },
    { id: "space", label: "Dining Area", icon: "🏠", description: "Interior, ambiance, seating", uploadHint: "Upload photos of your dining area and ambiance" },
    { id: "kitchen", label: "Kitchen & Prep", icon: "👨‍🍳", description: "Chefs, cooking, behind the scenes", uploadHint: "Upload photos of your kitchen, chefs, or food prep" },
    { id: "drinks", label: "Drinks & Bar", icon: "🍷", description: "Cocktails, beverages, bar area", uploadHint: "Upload photos of drinks, cocktails, or bar setup" },
  ],
  fitness: [
    { id: "space", label: "Gym Floor & Equipment", icon: "🏋️", description: "Machines, weights, gym layout", uploadHint: "Upload photos of your gym space, machines, and equipment" },
    { id: "classes", label: "Classes & Training", icon: "🧘", description: "Group classes, personal training", uploadHint: "Upload photos of fitness classes or training sessions" },
    { id: "trainers", label: "Trainers & Staff", icon: "💪", description: "Your trainers and team", uploadHint: "Upload photos of your trainers and fitness team" },
    { id: "results", label: "Transformations", icon: "📈", description: "Before/after, member success stories", uploadHint: "Upload transformation photos or member success stories" },
  ],
  contractor: [
    { id: "projects", label: "Completed Projects", icon: "🏗️", description: "Finished work, renovations", uploadHint: "Upload photos of your best completed projects" },
    { id: "process", label: "Work In Progress", icon: "🔨", description: "Team at work, build process", uploadHint: "Upload photos showing your team working on projects" },
    { id: "team", label: "Your Crew", icon: "👷", description: "Team, trucks, branded gear", uploadHint: "Upload photos of your crew, vehicles, or branded equipment" },
    { id: "materials", label: "Materials & Tools", icon: "🪚", description: "Equipment, materials, specialties", uploadHint: "Upload photos of your tools, materials, or specialty equipment" },
  ],
  healthcare: [
    { id: "facility", label: "Clinic & Rooms", icon: "🏥", description: "Reception, treatment rooms, facility", uploadHint: "Upload photos of your clinic, waiting area, or treatment rooms" },
    { id: "team", label: "Medical Team", icon: "👨‍⚕️", description: "Doctors, nurses, staff portraits", uploadHint: "Upload photos of your medical team and staff" },
    { id: "equipment", label: "Equipment & Tech", icon: "🩺", description: "Medical equipment, technology", uploadHint: "Upload photos of your medical equipment or technology" },
    { id: "care", label: "Patient Care", icon: "💊", description: "Consultations, care in action", uploadHint: "Upload photos showing patient care (with consent)" },
  ],
  retail: [
    { id: "store", label: "Store & Display", icon: "🏪", description: "Storefront, interior, displays", uploadHint: "Upload photos of your store, displays, and interior design" },
    { id: "products", label: "Products", icon: "🛍️", description: "Your best products, new arrivals", uploadHint: "Upload photos of your bestselling or featured products" },
    { id: "team", label: "Staff & Service", icon: "🤝", description: "Staff helping customers", uploadHint: "Upload photos of your team and customer interactions" },
    { id: "packaging", label: "Branding & Packaging", icon: "📦", description: "Branded materials, packaging", uploadHint: "Upload photos of your branding, packaging, or bags" },
  ],
  automotive: [
    { id: "showroom", label: "Showroom & Bay", icon: "🚗", description: "Showroom, service bays, workshop", uploadHint: "Upload photos of your showroom, garage, or service bays" },
    { id: "vehicles", label: "Vehicles & Work", icon: "🔧", description: "Cars, repairs, detailing in action", uploadHint: "Upload photos of vehicles you've worked on or sold" },
    { id: "team", label: "Mechanics & Team", icon: "👨‍🔧", description: "Your mechanics and staff", uploadHint: "Upload photos of your mechanics and team" },
    { id: "equipment", label: "Tools & Equipment", icon: "⚙️", description: "Lifts, diagnostic tools, specialties", uploadHint: "Upload photos of your equipment, tools, and diagnostic tech" },
  ],
  professional: [
    { id: "office", label: "Office & Workspace", icon: "🏢", description: "Office interior, meeting rooms", uploadHint: "Upload photos of your office, meeting rooms, or workspace" },
    { id: "team", label: "Team & Leadership", icon: "👔", description: "Team portraits, headshots", uploadHint: "Upload professional headshots and team photos" },
    { id: "work", label: "Work & Projects", icon: "📊", description: "Projects, presentations, events", uploadHint: "Upload photos of your work, presentations, or events" },
    { id: "clients", label: "Client Interactions", icon: "🤝", description: "Meetings, consultations", uploadHint: "Upload photos of client meetings or consultations" },
  ],
}

const DEFAULT_CATEGORIES = [
  { id: "space", label: "Your Space", icon: "🏢", description: "Interior, storefront, workspace", uploadHint: "Upload photos of your business space" },
  { id: "services", label: "What You Offer", icon: "📦", description: "Products, services, specialties", uploadHint: "Upload photos of what you sell or offer" },
  { id: "team", label: "Your Team", icon: "👥", description: "Staff, team photos", uploadHint: "Upload photos of your team members" },
]

function getBusinessCategories(businessType: string) {
  return BUSINESS_CATEGORIES[businessType] || DEFAULT_CATEGORIES
}

// Helper to compress images before storing in base64
async function compressImage(dataUrl: string, maxWidth = 1200, quality = 0.7): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image()
    img.src = dataUrl
    img.onload = () => {
      const canvas = document.createElement("canvas")
      let width = img.width
      let height = img.height

      if (width > maxWidth) {
        height = (maxWidth / width) * height
        width = maxWidth
      }

      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext("2d")
      ctx?.drawImage(img, 0, 0, width, height)
      resolve(canvas.toDataURL("image/jpeg", quality))
    }
  })
}

const brandTones = [
  { id: "minimal", label: "Minimal" },
  { id: "premium", label: "Premium" },
  { id: "playful", label: "Playful" },
  { id: "bold", label: "Bold" },
]

interface UploadedImage {
  id: string
  category: string
  file?: File
  preview: string
  enhanced: boolean
  tone?: string
}

export default function VisualTruthPage() {
  const router = useRouter()
  const { businessType, businessName, setSelectedImages } = useAppStore()
  const [loading, setLoading] = React.useState(false)
  const [uploadMode, setUploadMode] = React.useState<"upload" | "generate">("generate")
  const [images, setImages] = React.useState<UploadedImage[]>([])
  const [selectedGenerateImages, setSelectedGenerateImages] = React.useState<Set<string>>(new Set())
  const [enhancingId, setEnhancingId] = React.useState<string | null>(null)
  const [selectedTone, setSelectedTone] = React.useState("premium")
  const [analysisComplete, setAnalysisComplete] = React.useState(false)

  // Clear large localStorage items on mount if they exist to prevent quota errors
  React.useEffect(() => {
    try {
      const stored = localStorage.getItem("siteflow-store")
      if (stored && stored.length > 2000000) { // If > 2MB, clear it once to reset
        localStorage.removeItem("siteflow-store")
        window.location.reload()
      }
    } catch (e) {
      console.error("Storage cleanup failed", e)
    }
  }, [])

  // Get images for the user's business type
  const libraryImages = React.useMemo(() => {
    const pool = IMAGE_LIBRARY[businessType || "general"] || IMAGE_LIBRARY.general
    const categories = getBusinessCategories(businessType || "general")
    // Distribute images across categories
    const perCategory = Math.ceil(pool.length / categories.length)
    return categories.map((cat, idx) => ({
      ...cat,
      photos: pool.slice(idx * perCategory, (idx + 1) * perCategory).map((id, i) => ({
        id: `${cat.id}-${i}`,
        photoId: id,
        url: buildUrl(id),
      }))
    }))
  }, [businessType])

  const toggleGenerateImage = (id: string) => {
    setSelectedGenerateImages(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const insights = [
    { icon: Zap, title: "High-Energy Environment", description: "Vibrant, dynamic space detected" },
    { icon: TrendingUp, title: "Modern & Clean Aesthetic", description: "Contemporary design with professional touches" },
    { icon: Eye, title: "Audience: Young Professionals", description: "Visual style appeals to 25-45 age group" },
    { icon: Sparkles, title: "Real Images Detected", description: "Trust signal — authentic business visuals" },
  ]

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, category: string) => {
    const files = e.currentTarget.files
    if (!files) return
    Array.from(files).forEach((file) => {
      const reader = new FileReader()
      reader.onload = async (event) => {
        const rawData = event.target?.result as string
        const compressedData = await compressImage(rawData)
        
        const newImage: UploadedImage = {
          id: `${category}-${Date.now()}-${Math.random()}`,
          category,
          file,
          preview: compressedData,
          enhanced: false,
        }
        setImages((prev) => [...prev, newImage])
      }
      reader.readAsDataURL(file)
    })
  }

  const toggleEnhance = async (id: string) => {
    setEnhancingId(id)
    await new Promise((resolve) => setTimeout(resolve, 800))
    setImages((prev) =>
      prev.map((img) =>
        img.id === id ? { ...img, enhanced: !img.enhanced, tone: selectedTone } : img
      )
    )
    setEnhancingId(null)
  }

  const removeImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id))
  }

  // Collect all selected image URLs and save to store
  const saveImagesToStore = () => {
    let urls: string[] = []

    if (uploadMode === "generate") {
      // Get full-size Unsplash URLs for selected library images
      libraryImages.forEach(category => {
        category.photos.forEach(photo => {
          if (selectedGenerateImages.has(photo.id)) {
            urls.push(buildUrl(photo.photoId, 1200, 800))
          }
        })
      })
    } else {
      // Get base64 data URIs from uploaded images
      urls = images.map(img => img.preview)
    }

    setSelectedImages(urls)
    return urls
  }

  const handleAnalyze = async () => {
    setLoading(true)
    saveImagesToStore()
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setAnalysisComplete(true)
    setLoading(false)
  }

  const handleContinue = () => {
    saveImagesToStore()
    router.push("/dashboard/ai-generation")
  }

  const totalSelected = uploadMode === "generate"
    ? selectedGenerateImages.size
    : images.length

  // Analysis results view
  if (analysisComplete) {
    return (
      <DashboardLayout>
        <div className="mb-8 flex justify-center">
          <ProgressStep steps={steps} currentStep={1} />
        </div>
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <h2 className="mb-2 text-3xl font-bold text-foreground">We analyzed your business visuals</h2>
            <p className="text-muted-foreground">
              These insights will shape your website layout, colors, and conversion strategy
            </p>
          </div>

          {/* Selected images preview */}
          {selectedGenerateImages.size > 0 && (
            <div className="mb-8">
              <h3 className="text-sm font-medium text-muted-foreground mb-3">Selected Images ({selectedGenerateImages.size})</h3>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {Array.from(selectedGenerateImages).map(id => {
                  const photo = libraryImages.flatMap(c => c.photos).find(p => p.id === id)
                  return photo ? (
                    <div key={id} className="aspect-square rounded-lg overflow-hidden">
                      <img src={photo.url} alt="" className="w-full h-full object-cover" />
                    </div>
                  ) : null
                })}
              </div>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2 mb-8">
            {insights.map((insight) => {
              const Icon = insight.icon
              return (
                <GlassCard key={insight.title} variant="elevated">
                  <GlassCardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/20">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{insight.title}</p>
                        <p className="text-sm text-muted-foreground">{insight.description}</p>
                      </div>
                    </div>
                  </GlassCardContent>
                </GlassCard>
              )
            })}
          </div>

          <div className="flex justify-center gap-4">
            <button
              onClick={() => setAnalysisComplete(false)}
              className="group inline-flex items-center gap-2 rounded-full glass-card px-6 py-3 text-sm font-semibold text-foreground border border-white/20 hover:border-white/40 hover:bg-white/[0.12] transition-all duration-300 hover:-translate-y-0.5"
            >
              Edit Images
            </button>
            <button
              onClick={handleContinue}
              className="group inline-flex items-center gap-2 rounded-full gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5"
            >
              Continue to Generation
              <Sparkles className="h-4 w-4" />
            </button>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="mb-8 flex justify-center">
        <ProgressStep steps={steps} currentStep={1} />
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        {/* Left: Input Panel */}
        <div className="lg:col-span-3">
          <InputPanel
            title="Show us your business"
            description="We use visuals to understand your space, energy, and brand — not just words."
          >
            {/* Mode toggle */}
            <div className="flex gap-2 rounded-lg bg-muted/50 p-1">
              <button
                onClick={() => setUploadMode("generate")}
                className={`flex-1 flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-all ${
                  uploadMode === "generate"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <ImagePlus className="h-4 w-4" />
                Pick from Library
              </button>
              <button
                onClick={() => setUploadMode("upload")}
                className={`flex-1 flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-all ${
                  uploadMode === "upload"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Upload className="h-4 w-4" />
                Upload Your Own
              </button>
            </div>

            {/* Generate mode - real images from library */}
            {uploadMode === "generate" && (
              <div className="space-y-6">
                <p className="text-sm text-muted-foreground">
                  Select the images that best represent
                  <span className="font-medium text-foreground"> {businessName || "your business"}</span>.
                  We&apos;ll use them in your website.
                </p>

                {selectedGenerateImages.size > 0 && (
                  <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {selectedGenerateImages.size} image{selectedGenerateImages.size !== 1 ? "s" : ""} selected
                  </div>
                )}

                {libraryImages.map((category) => (
                  <div key={category.id}>
                    <p className="mb-3 text-sm font-medium text-foreground flex items-center gap-2">
                      <span className="text-lg">{category.icon}</span>
                      {category.label}
                      <span className="text-xs text-muted-foreground font-normal">— {category.description}</span>
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {category.photos.map((photo) => {
                        const isSelected = selectedGenerateImages.has(photo.id)
                        return (
                          <button
                            key={photo.id}
                            onClick={() => toggleGenerateImage(photo.id)}
                            className={`group relative aspect-[4/3] overflow-hidden rounded-xl border-2 transition-all duration-200 ${
                              isSelected
                                ? "border-primary shadow-lg shadow-primary/20 scale-[1.02]"
                                : "border-transparent hover:border-primary/40 hover:shadow-md"
                            }`}
                          >
                            <img
                              src={photo.url}
                              alt="Business photo"
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                              loading="lazy"
                            />
                            {/* Selection overlay */}
                            <div className={`absolute inset-0 transition-all duration-200 ${
                              isSelected
                                ? "bg-primary/20"
                                : "bg-black/0 group-hover:bg-black/10"
                            }`} />
                            {/* Check badge */}
                            {isSelected && (
                              <div className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white shadow-lg">
                                <CheckCircle2 className="h-4 w-4" />
                              </div>
                            )}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Upload mode */}
            {uploadMode === "upload" && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Upload real photos of <span className="font-medium text-foreground">{businessName || "your business"}</span> to make your website authentic and personal.
                </p>
                {getBusinessCategories(businessType || "general").map((category) => {
                  const catImages = images.filter(img => img.category === category.id)
                  return (
                    <div key={category.id}>
                      <div className="mb-2 flex items-center justify-between">
                        <label className="text-sm font-medium text-foreground">
                          <span className="text-lg">{category.icon}</span> {category.label}
                        </label>
                        {catImages.length > 0 && (
                          <span className="inline-flex items-center rounded-full bg-primary/20 px-2 py-1 text-xs font-medium text-primary">
                            {catImages.length} image{catImages.length !== 1 ? "s" : ""}
                          </span>
                        )}
                      </div>
                      <p className="mb-3 text-xs text-muted-foreground">{category.uploadHint || category.description}</p>

                      <label className="group relative block cursor-pointer rounded-lg border-2 border-dashed border-border/50 bg-muted/30 p-6 text-center transition-all hover:border-primary/50 hover:bg-muted/50">
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, category.id)}
                          className="hidden"
                        />
                        <Upload className="mx-auto mb-2 h-6 w-6 text-muted-foreground group-hover:text-primary" />
                        <p className="text-sm font-medium text-foreground">Click or drag images</p>
                        <p className="text-xs text-muted-foreground">PNG, JPG up to 10MB</p>
                      </label>

                      {catImages.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {catImages.map((image) => (
                            <div
                              key={image.id}
                              className="group relative h-16 w-16 overflow-hidden rounded-lg border border-border/50 bg-muted/50"
                            >
                              <img src={image.preview} alt="upload" className="h-full w-full object-cover" />
                              <button
                                onClick={() => removeImage(image.id)}
                                className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100"
                              >
                                <X className="h-4 w-4 text-white" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })}

                {/* No-upload fallback message */}
                {images.length === 0 && (
                  <div className="rounded-lg bg-muted/30 border border-border/30 p-4 text-center">
                    <Sparkles className="mx-auto mb-2 h-5 w-5 text-primary" />
                    <p className="text-xs text-muted-foreground">
                      No images yet? No worries! We&apos;ll use <span className="font-medium text-foreground">AI-curated stock photos</span> matching your brand automatically.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Enhancement (upload mode only) */}
            {uploadMode === "upload" && images.length > 0 && (
              <div className="space-y-3">
                <FormField label="Enhance with AI" description="Improve lighting and professional appearance">
                  <select
                    value={selectedTone}
                    onChange={(e) => setSelectedTone(e.target.value)}
                    className="w-full rounded-lg border border-border/50 bg-input/50 px-4 py-2 text-sm text-foreground focus:border-primary/50 focus:outline-none"
                  >
                    {brandTones.map((tone) => (
                      <option key={tone.id} value={tone.id}>
                        Match brand tone: {tone.label}
                      </option>
                    ))}
                  </select>
                </FormField>
                <div className="space-y-2">
                  {images.map((image) => (
                    <div
                      key={image.id}
                      className="flex items-center justify-between rounded-lg border border-border/50 bg-muted/30 p-3"
                    >
                      <div className="flex items-center gap-3">
                        <img src={image.preview} alt="thumbnail" className="h-10 w-10 rounded object-cover" />
                        <div className="text-sm">
                          <p className="font-medium text-foreground">
                            {getBusinessCategories(businessType || "general").find((c) => c.id === image.category)?.label}
                          </p>
                          {image.enhanced && (
                            <p className="text-xs text-primary">Enhanced ({image.tone})</p>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => toggleEnhance(image.id)}
                        disabled={enhancingId === image.id}
                        className="flex items-center gap-2 rounded-lg px-3 py-1 text-sm font-medium text-primary hover:bg-primary/10 transition-all disabled:opacity-50"
                      >
                        {enhancingId === image.id ? (
                          <Loader className="h-4 w-4 animate-spin" />
                        ) : image.enhanced ? (
                          <>
                            <CheckIcon className="h-4 w-4" />
                            Enhanced
                          </>
                        ) : (
                          <>
                            <Wand2 className="h-4 w-4" />
                            Enhance
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Submit */}
            {totalSelected > 0 && (
              <div className="pt-4">
                <button
                  onClick={handleAnalyze}
                  disabled={loading}
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full gradient-primary px-8 py-4 text-base font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader className="h-5 w-5 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5" />
                      Analyze {totalSelected} Image{totalSelected !== 1 ? "s" : ""} & Continue
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Skip option */}
            <div className="pt-2 text-center">
              <button
                onClick={handleContinue}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors underline-offset-4 hover:underline"
              >
                Skip — I&apos;ll use AI-generated images instead
              </button>
            </div>
          </InputPanel>
        </div>

        {/* Right: AI Panel */}
        <div className="lg:col-span-2">
          <AIPanel
            title="Visual Analysis Tips"
            suggestions={[
              {
                id: "1",
                type: "tip" as const,
                title: "Better Results With Real Images",
                description:
                  "Photos of your actual business perform better than stock photos. They build trust with visitors.",
              },
              {
                id: "2",
                type: "suggestion" as const,
                title: "Pick 4-6 Images",
                description:
                  "Select images across categories: workspace, services, and people. This gives us the best variety for your sections.",
              },
              {
                id: "3",
                type: "insight" as const,
                title: businessType
                  ? `Curated for ${businessType.charAt(0).toUpperCase() + businessType.slice(1)}`
                  : "Curated Library",
                description:
                  "These images were hand-picked for your business type. Select ones that match your vibe, or upload your own.",
              },
            ]}
            loading={loading}
          />
        </div>
      </div>
    </DashboardLayout>
  )
}

// Helper component
const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
)

