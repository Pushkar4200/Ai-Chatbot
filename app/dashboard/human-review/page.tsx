"use client"

import React, { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useAppStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Send, FileCode2, Sparkles, CheckCircle2, ChevronRight, RefreshCw } from "lucide-react"

export default function HumanReviewPage() {
  const router = useRouter()
  const { generatedHtml, setGeneratedHtml } = useAppStore()
  const [localHtml, setLocalHtml] = useState("")
  const [prompt, setPrompt] = useState("")
  const [isRefining, setIsRefining] = useState(false)

  // Load the HTML on mount
  useEffect(() => {
    if (!generatedHtml) {
      router.push("/dashboard/ai-generation")
    } else {
      setLocalHtml(generatedHtml)
    }
  }, [generatedHtml, router])

  // Hot sync the textarea changes back into global state with a slight debounce
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (localHtml && localHtml !== generatedHtml) {
        setGeneratedHtml(localHtml)
      }
    }, 500)
    return () => clearTimeout(timeout)
  }, [localHtml])

  const handleRefine = async () => {
    if (!prompt.trim() || !localHtml) return
    setIsRefining(true)

    try {
      const res = await fetch("/api/refine", {
        method: "POST",
        body: JSON.stringify({
          currentHtml: localHtml,
          userPrompt: prompt
        })
      })

      const data = await res.json()
      if (data.html) {
        setLocalHtml(data.html)
        setGeneratedHtml(data.html)
        setPrompt("")
      } else {
        alert(data.error || "Failed to refine site")
      }
    } catch (err: any) {
      alert("Error reaching AI: " + err.message)
    } finally {
      setIsRefining(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="flex h-[85vh] w-full gap-4 overflow-hidden">
        
        {/* Left Side: Code Editor & AI Co-Pilot */}
        <div className="flex w-1/3 flex-col rounded-xl border border-border bg-card/50 px-4 py-4 backdrop-blur-xl">
          
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
              <FileCode2 className="h-5 w-5 text-primary" />
              Developer Sandbox
            </h2>
            <Button onClick={() => router.push("/dashboard/website-preview")} size="sm" className="gap-2">
              Finalize <CheckCircle2 className="h-4 w-4" />
            </Button>
          </div>

          <p className="mb-4 text-xs text-muted-foreground">
            You can type directly into the raw HTML here for exact changes, and the site will update instantly.
          </p>

          {/* Raw Text Editor */}
          <textarea
            className="flex-1 w-full resize-none rounded-lg border border-border bg-background p-4 font-mono text-xs text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary shadow-inner"
            value={localHtml}
            onChange={(e) => setLocalHtml(e.target.value)}
            spellCheck={false}
            placeholder="<html>..."
          />

          {/* AI Co-Pilot Chatbox */}
          <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 p-4 shadow-sm">
            <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-primary">
              <Sparkles className="h-4 w-4" />
              AI Co-Pilot Macros
            </h3>
            <p className="mb-3 text-xs text-muted-foreground">
              Tell the AI to structurally redesign or rewrite something. (e.g., "Make the site dark mode", "Change fonts to Comic Sans").
            </p>
            <div className="flex flex-col gap-2">
              <textarea
                rows={3}
                className="w-full resize-none rounded-lg border border-border bg-background p-3 text-sm text-foreground focus:border-primary focus:outline-none"
                placeholder="Ask AI to modify site..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleRefine();
                  }
                }}
              />
              <Button 
                onClick={handleRefine} 
                disabled={isRefining || !prompt}
                className="w-full gap-2 transition-all hover:bg-primary/90"
              >
                {isRefining ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {isRefining ? "AI is rewriting codebase..." : "Send to AI"}
              </Button>
            </div>
          </div>
        </div>

        {/* Right Side: Live Iframe Preview */}
        <div className="flex w-2/3 flex-col overflow-hidden rounded-xl border border-border bg-black shadow-2xl relative group">
          <div className="absolute inset-0 z-0 bg-gradient-to-tr from-primary/10 to-transparent"></div>
          {localHtml ? (
            <iframe
              title="Live Preview"
              srcDoc={localHtml}
              className="relative z-10 h-full w-full bg-white transition-opacity duration-500"
              sandbox="allow-scripts allow-same-origin"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              Initializing preview engine...
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
