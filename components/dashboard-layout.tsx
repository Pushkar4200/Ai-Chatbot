"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { 
  LayoutDashboard, 
  Palette,
  Image as ImageIcon, 
  Sparkles, 
  Eye, 
  Edit3, 
  Settings,
  ChevronRight,
  Menu,
  X
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAppStore } from "@/lib/store"

interface DashboardLayoutProps {
  children: React.ReactNode
}

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Brand Input", href: "/dashboard/brand-input", icon: Palette },
  { name: "Visual Truth", href: "/dashboard/visual-truth", icon: ImageIcon },
  { name: "AI Generation", href: "/dashboard/ai-generation", icon: Sparkles },
  { name: "Preview", href: "/dashboard/website-preview", icon: Eye },
  { name: "Edit & Review", href: "/dashboard/human-review", icon: Edit3 },
]

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = React.useState(false)
  const user = useAppStore((state) => state.user)

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transform border-r border-border bg-sidebar transition-transform duration-200 ease-in-out lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-between border-b border-border px-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center">
                <Image src="/logo.png" alt="SiteFlow AI Logo" width={32} height={32} className="rounded-lg object-contain" />
              </div>
              <span className="text-lg font-semibold gradient-text">SiteFlow AI</span>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 p-4">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-smooth",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  )}
                >
                  <item.icon className={cn("h-5 w-5", isActive && "text-primary")} />
                  {item.name}
                  {isActive && <ChevronRight className="ml-auto h-4 w-4 text-primary" />}
                </Link>
              )
            })}
          </nav>

          {/* Settings */}
          <div className="border-t border-border p-4">
            <Link
              href="/settings"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 transition-smooth hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
            >
              <Settings className="h-5 w-5" />
              Settings
            </Link>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top header */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-background/80 backdrop-blur-lg px-4 lg:px-8">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>
          
          {/* Breadcrumb or page title could go here */}
          <div className="flex-1" />
          
          {/* User Profile */}
          <div className="flex items-center gap-3 relative group cursor-pointer">
            <div className="flex flex-col items-end hidden sm:flex">
              <span className="text-sm font-medium text-foreground">{user?.name || "Guest User"}</span>
              <span className="text-xs text-muted-foreground">{user ? "Pro Workspace" : "Free Tier"}</span>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 border border-primary/20 text-primary font-bold shadow-sm transition-transform group-hover:scale-105">
              {user?.name ? user.name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase() : "G"}
            </div>

            {/* Dropdown Menu (Hover) */}
            <div className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-border bg-card/80 backdrop-blur-xl p-2 opacity-0 shadow-xl transition-all duration-200 invisible group-hover:visible group-hover:opacity-100 group-hover:translate-y-1">
              <Link href="/settings" className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors">
                <Settings className="h-4 w-4" /> Account Settings
              </Link>
              <div className="my-1 border-t border-border/50" />
              <button 
                onClick={() => {
                  useAppStore.getState().setUser(null);
                  window.location.href = "/";
                }}
                className="w-full flex items-center gap-2 rounded-md px-3 py-2 text-sm text-red-500 hover:bg-red-500/10 transition-colors"
               >
                <X className="h-4 w-4" /> Sign out
              </button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
