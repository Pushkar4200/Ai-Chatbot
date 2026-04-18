"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { 
  Sparkles, 
  ChevronDown,
  Globe,
  Star,
  MapPin,
  Phone,
  Clock,
  Users,
  TrendingUp,
  CheckCircle2,
  Play
} from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Background Gradient */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Top blue gradient glow */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[200%] h-[600px]"
          style={{
            background: `
              radial-gradient(ellipse 60% 50% at 50% 0%, rgba(59, 130, 246, 0.12) 0%, transparent 60%),
              radial-gradient(ellipse 80% 40% at 50% 10%, rgba(147, 197, 253, 0.15) 0%, transparent 50%)
            `
          }}
        />
        {/* Subtle flowing curves */}
        <svg 
          className="absolute top-0 left-0 w-full h-[500px] opacity-30"
          viewBox="0 0 1440 500"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(59, 130, 246, 0.1)" />
              <stop offset="50%" stopColor="rgba(147, 197, 253, 0.15)" />
              <stop offset="100%" stopColor="rgba(59, 130, 246, 0.1)" />
            </linearGradient>
          </defs>
          <path
            d="M0,150 Q360,80 720,150 T1440,150 V0 H0 Z"
            fill="url(#wave-gradient)"
          />
          <path
            d="M0,200 Q360,130 720,200 T1440,200 V0 H0 Z"
            fill="rgba(191, 219, 254, 0.08)"
          />
        </svg>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 mx-auto max-w-7xl px-6 py-5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center">
              <Image src="/logo.png" alt="SiteFlow AI Logo" width={40} height={40} className="rounded-xl object-contain" />
            </div>
            <span className="text-xl font-semibold text-foreground">SiteFlow AI</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <button className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth">
              Products
              <ChevronDown className="h-4 w-4" />
            </button>
            <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth">
              About
            </Link>
            <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth">
              Customers
            </Link>
            <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth">
              Pricing
            </Link>
          </div>

          {/* Right Side CTAs */}
          <div className="flex items-center gap-4">
            <Link 
              href="/login" 
              className="hidden sm:block text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth"
            >
              Sign in
            </Link>
            <Link href="/signup">
              <button className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-premium hover:bg-foreground/90 hover:shadow-lg">
                Get started
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10">
        <div className="mx-auto max-w-4xl px-6 pt-20 pb-16 text-center">
          {/* Icon Badge */}
          <div className="mb-8 inline-flex items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg shadow-blue-500/20">
              <Globe className="h-8 w-8 text-white" />
            </div>
          </div>

          {/* Headline with Radial Glow */}
          <div className="relative radial-glow mb-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground text-balance leading-[1.1]">
              Build a website that understands your business
            </h1>
          </div>

          {/* Subtext */}
          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-muted-foreground leading-relaxed text-pretty">
            From your services to your story, our AI creates a website that reflects how your business actually works.
          </p>

          {/* CTA Button */}
          <div className="mt-10">
            <Link href="/dashboard/brand-input">
              <button className="group inline-flex items-center gap-3 rounded-full glass-card px-8 py-4 text-base font-semibold text-foreground border border-white/20 hover:border-white/40 hover:bg-white/[0.12] transition-all duration-300 hover:-translate-y-0.5">
                <Sparkles className="h-5 w-5" />
                Generate My Website
                <svg 
                  className="h-5 w-5 transition-transform group-hover:translate-x-0.5" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor" 
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              No credit card required
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              Ready in 2 minutes
            </span>
          </div>
        </div>

        {/* Floating Glass Card Preview */}
        <div className="mx-auto max-w-5xl px-6 pb-32">
          <div className="glass-card-floating rounded-2xl p-1 animate-float">
            {/* Browser Chrome */}
            <div className="rounded-t-xl bg-white/50 border-b border-black/5 px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-400/60" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400/60" />
                  <div className="h-3 w-3 rounded-full bg-green-400/60" />
                </div>
                <div className="ml-4 flex-1">
                  <div className="mx-auto max-w-sm flex items-center gap-2 rounded-full bg-muted/50 px-4 py-1.5 text-xs text-muted-foreground">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                    </svg>
                    bellashairsalon.com
                  </div>
                </div>
              </div>
            </div>

            {/* Preview Content */}
            <div className="rounded-b-xl bg-slate-900 overflow-hidden relative aspect-video">
              <video 
                className="absolute inset-0 w-full h-full object-cover opacity-90"
                autoPlay 
                loop 
                muted 
                playsInline
                src="/demo.mp4"
                poster="/placeholder.jpg"
              >
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="rounded-full bg-white/10 backdrop-blur-md p-4 text-white">
                  <Play className="h-8 w-8 fill-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mx-auto max-w-5xl px-6 pb-20">
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { value: "10,000+", label: "Websites created", icon: Globe },
              { value: "4.9/5", label: "Average rating", icon: Star },
              { value: "2 min", label: "Average build time", icon: Clock },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-primary/10 mb-4">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="mx-auto max-w-5xl px-6 pb-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Why local businesses choose SiteFlow AI
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our AI understands what makes your business unique and builds a website that actually converts visitors into customers.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                icon: Sparkles,
                title: "AI That Gets You",
                description: "Tell us about your business in plain English. Our AI understands context, not just keywords."
              },
              {
                icon: TrendingUp,
                title: "Built to Convert",
                description: "Every element is optimized based on what actually works for local businesses like yours."
              },
              {
                icon: Users,
                title: "Your Customers First",
                description: "Clean design that builds trust and makes it easy for customers to take action."
              }
            ].map((feature) => (
              <div 
                key={feature.title}
                className="glass-card rounded-2xl p-6 hover-lift"
              >
                <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Atmospheric Background Section (Restored per user request) */}
        <section className="relative border-y border-border/50 overflow-hidden">
          <div className="marketing-section-earth relative min-h-[500px]">
            <div className="absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background" />
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="mx-auto max-w-4xl px-6 pb-24 text-center">
          <div className="glass-card-elevated rounded-3xl p-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Ready to build your website?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Join thousands of local business owners who have created beautiful, high-converting websites in minutes.
            </p>
            <Link href="/dashboard/brand-input">
              <button className="group inline-flex items-center gap-3 rounded-full glass-card px-8 py-4 text-base font-semibold text-foreground border border-white/20 hover:border-white/40 hover:bg-white/[0.12] transition-all duration-300 hover:-translate-y-0.5">
                <Sparkles className="h-5 w-5" />
                Get Started Free
                <svg 
                  className="h-5 w-5 transition-transform group-hover:translate-x-0.5" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor" 
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center">
                <Image src="/logo.png" alt="SiteFlow AI Logo" width={28} height={28} className="rounded-md object-contain" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">SiteFlow AI</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Built with AI for local businesses
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
