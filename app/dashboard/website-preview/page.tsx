"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useAppStore } from "@/lib/store"
import { DashboardLayout } from "@/components/dashboard-layout"
import { ProgressStep } from "@/components/ui/progress-step"
import { GradientButton } from "@/components/ui/gradient-button"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { 
  Monitor, 
  Tablet, 
  Smartphone, 
  Edit3, 
  ExternalLink,
  Download,
  RotateCcw
} from "lucide-react"

const steps = [
  { id: "brand", title: "Brand Info" },
  { id: "generate", title: "AI Generation" },
  { id: "preview", title: "Preview" },
  { id: "edit", title: "Edit & Launch" },
]

type ViewportSize = "desktop" | "tablet" | "mobile"

const viewportSizes: { id: ViewportSize; icon: typeof Monitor; width: string }[] = [
  { id: "desktop", icon: Monitor, width: "100%" },
  { id: "tablet", icon: Tablet, width: "768px" },
  { id: "mobile", icon: Smartphone, width: "375px" },
]

export default function WebsitePreviewPage() {
  const router = useRouter()
  const [viewport, setViewport] = React.useState<ViewportSize>("desktop")
  const { generatedHtml, businessName } = useAppStore()

  const handleEditReview = () => {
    router.push("/dashboard/human-review")
  }

  const openInNewTab = () => {
    if (!generatedHtml) return
    const win = window.open("", "_blank")
    if (win) {
      win.document.write(generatedHtml)
      win.document.close()
    }
  }

  const downloadHtml = () => {
    if (!generatedHtml) return
    const blob = new Blob([generatedHtml], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${(businessName || "website").replace(/\s+/g, "-").toLowerCase()}.html`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleRegenerate = () => {
    router.push("/dashboard/ai-generation")
  }

  return (
    <DashboardLayout>
      {/* Progress indicator */}
      <div className="mb-8 flex justify-center">
        <ProgressStep steps={steps} currentStep={2} />
      </div>

      {/* Header with viewport controls */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Website Preview</h1>
          <p className="text-sm text-muted-foreground">Review your generated website before editing</p>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Viewport toggles */}
          <div className="flex items-center rounded-lg border border-border bg-muted/30 p-1">
            {viewportSizes.map((size) => (
              <button
                key={size.id}
                onClick={() => setViewport(size.id)}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-md transition-all",
                  viewport === size.id 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <size.icon className="h-4 w-4" />
              </button>
            ))}
          </div>

          <div className="w-px h-6 bg-border" />

          {/* Open in new tab */}
          <Button variant="outline" size="icon" onClick={openInNewTab} title="Open in new tab">
            <ExternalLink className="h-4 w-4" />
          </Button>

          {/* Download */}
          <Button variant="outline" size="icon" onClick={downloadHtml} title="Download HTML">
            <Download className="h-4 w-4" />
          </Button>

          {/* Regenerate */}
          <Button variant="outline" size="icon" onClick={handleRegenerate} title="Regenerate">
            <RotateCcw className="h-4 w-4" />
          </Button>

          {/* Edit */}
          <GradientButton onClick={handleEditReview}>
            <Edit3 className="h-4 w-4" />
            Edit & Review
          </GradientButton>
        </div>
      </div>

      {/* Preview container - full iframe */}
      <div className="overflow-hidden rounded-xl border border-border shadow-xl bg-muted/30">
        {/* Browser chrome bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-card/80 backdrop-blur-sm">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 flex justify-center">
            <div className="px-4 py-1 rounded-md bg-muted text-xs text-muted-foreground font-mono">
              {businessName ? `${businessName.toLowerCase().replace(/\s+/g, '-')}.com` : 'your-website.com'}
            </div>
          </div>
        </div>

        {/* Iframe area */}
        <div className="flex justify-center bg-muted/20 p-4 lg:p-6">
          <div 
            className={cn(
              "transition-all duration-300 ease-in-out overflow-hidden rounded-lg shadow-lg bg-white",
              viewport === "desktop" && "w-full",
              viewport === "tablet" && "w-[768px]",
              viewport === "mobile" && "w-[375px]"
            )}
            style={{ height: "75vh" }}
          >
            {generatedHtml ? (
              <iframe
                srcDoc={generatedHtml}
                title="Website Preview"
                className="w-full h-full border-0"
                sandbox="allow-scripts allow-same-origin"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                <div className="text-center space-y-3">
                  <Monitor className="h-12 w-12 mx-auto opacity-30" />
                  <p className="text-sm">No website generated yet.</p>
                  <Button variant="outline" onClick={() => router.push("/dashboard/brand-input")}>
                    Start Building
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
