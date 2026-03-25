"use client";
import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { usePathname } from "next/navigation"

export function Navbar() {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith("/dashboard") || pathname.startsWith("/admin");

  if (isDashboard) return null; // Used only on public pages

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-50 glass border-b border-border/40"
    >
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <span className="font-bold text-xl tracking-tight text-brand">Fairway<span className="text-foreground">Charity</span></span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-muted-foreground">
          <Link href="#how-it-works" className="hover:text-foreground transition-colors">How it Works</Link>
          <Link href="#impact" className="hover:text-foreground transition-colors">Impact</Link>
          <Link href="#testimonials" className="hover:text-foreground transition-colors">Testimonials</Link>
        </nav>
        <div className="flex items-center space-x-4">
          <Link href="/auth">
            <Button variant="ghost" className="hidden sm:inline-flex">Log In</Button>
          </Link>
          <Link href="/auth?tab=signup">
            <Button variant="brand">Subscribe Now</Button>
          </Link>
        </div>
      </div>
    </motion.header>
  )
}
