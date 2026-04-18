"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Sparkles, ArrowRight, Loader2, Mail, Lock, User } from "lucide-react"
import { useAppStore } from "@/lib/store"

export default function SignupPage() {
  const router = useRouter()
  const setUser = useAppStore((state) => state.setUser)
  const [loading, setLoading] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate network authentication and account creation
    setTimeout(() => {
      setUser({ name, email })
      router.push("/dashboard/brand-input")
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center relative overflow-hidden">
      
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[200%] h-[600px] opacity-60"
          style={{
            background: `
              radial-gradient(ellipse 60% 50% at 50% 0%, rgba(59, 130, 246, 0.12) 0%, transparent 60%),
              radial-gradient(ellipse 80% 40% at 50% 10%, rgba(147, 197, 253, 0.15) 0%, transparent 50%)
            `
          }}
        />
      </div>

      <div className="z-10 w-full max-w-[400px] p-6">
        <div className="mb-8 text-center flex flex-col items-center">
          <Link href="/" className="flex items-center gap-2 mb-6">
            <div className="flex h-12 w-12 items-center justify-center">
              <Image src="/logo.png" alt="SiteFlow AI Logo" width={48} height={48} className="rounded-xl object-contain shadow-lg" />
            </div>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Create an account</h1>
          <p className="text-sm text-muted-foreground mt-2">Start generating powerful websites instantly</p>
        </div>

        <div className="rounded-2xl border border-border/50 bg-card/40 backdrop-blur-xl shadow-2xl p-8">
          <form onSubmit={handleSignup} className="space-y-4">
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <input 
                  type="text" 
                  required
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background/50 pl-10 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <input 
                  type="email" 
                  required
                  placeholder="you@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background/50 pl-10 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  minLength={8}
                  className="w-full rounded-lg border border-border bg-background/50 pl-10 pr-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary mt-6 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 disabled:opacity-70 disabled:cursor-not-allowed shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                <>
                  Sign up
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>

          </form>

          <div className="mt-8 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-primary hover:underline">
              Sign in
            </Link>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-muted-foreground flex items-center justify-center gap-1.5">
            <Sparkles className="h-3 w-3 text-primary/70" />
            Join 10,000+ businesses using SiteFlow AI
          </p>
        </div>
      </div>
    </div>
  )
}
