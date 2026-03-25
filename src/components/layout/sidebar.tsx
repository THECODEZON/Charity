"use client";
import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Target, Trophy, Heart, ShieldCheck, Settings, LogOut, Sparkles } from "lucide-react"
import { useAppStore } from "@/store/useAppStore"

const SIDEBAR_LINKS = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Overview" },
  { href: "/dashboard/scores", icon: Target, label: "Scores" },
  { href: "/dashboard/draws", icon: Trophy, label: "Draws & Results" },
  { href: "/dashboard/charities", icon: Heart, label: "Charities" },
  { href: "/dashboard/impact", icon: Sparkles, label: "My Impact" },
  { href: "/dashboard/verification", icon: ShieldCheck, label: "Verification" },
]

export function Sidebar() {
  const pathname = usePathname()
  const { user } = useAppStore()
  
  return (
    <div className="w-64 border-r glass flex flex-col h-[100dvh] sticky top-0 hidden md:flex shrink-0">
      <div className="p-6">
        <Link href="/" className="flex items-center space-x-2">
          <span className="font-bold text-xl tracking-tight text-brand">Fairway<span className="text-foreground">Charity</span></span>
        </Link>
      </div>
      
      <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto">
        {SIDEBAR_LINKS.map((link) => {
          const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`)
          const Icon = link.icon
          
          return (
            <Link key={link.href} href={link.href}>
              <div className={cn(
                "group flex items-center px-3 py-2.5 text-sm font-medium rounded-md transition-all relative overflow-hidden",
                isActive ? "text-brand" : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
              )}>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-brand/10 border border-brand/20 rounded-md"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon className={cn("mr-3 h-5 w-5 relative z-10 transition-colors", isActive ? "text-brand" : "text-muted-foreground")} />
                <span className="relative z-10">{link.label}</span>
              </div>
            </Link>
          )
        })}

        {user?.role === "ADMIN" && (
          <>
            <div className="my-4 border-t px-2 py-4">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Admin</span>
            </div>
            <Link href="/admin">
              <div className={cn(
                "group flex items-center px-3 py-2.5 text-sm font-medium rounded-md transition-all relative",
                pathname.startsWith("/admin") ? "bg-brand/10 text-brand outline outline-1 outline-brand/20" : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}>
                <Settings className="mr-3 h-5 w-5" />
                <span>Admin Dashboard</span>
              </div>
            </Link>
          </>
        )}
      </nav>

      <div className="p-4 border-t shrink-0">
        <div className="flex items-center gap-3 p-3 rounded-md border bg-card/50">
          <div className="w-10 h-10 rounded-full bg-brand/20 flex items-center justify-center text-brand font-bold text-lg shrink-0">
            {user?.name.charAt(0)}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate">{user?.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.isSubscribed ? "Active Member" : "Guest"}</p>
          </div>
        </div>
        <Link href="/">
          <button className="mt-4 flex items-center w-full px-3 py-2 text-sm text-muted-foreground hover:text-destructive transition-colors rounded-md hover:bg-destructive/10">
            <LogOut className="mr-3 h-4 w-4" />
            Log Out
          </button>
        </Link>
      </div>
    </div>
  )
}
