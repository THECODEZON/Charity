"use client"
import * as React from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { useAppStore } from "@/store/useAppStore"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { initializeUser } = useAppStore()

  React.useEffect(() => {
    // Attempt to initialize session from the HttpOnly cookie
    initializeUser();
  }, [initializeUser]);

  return (
    <div className="flex h-[100dvh]">
      <Sidebar />
      <main className="flex-1 flex flex-col p-4 md:p-8 overflow-y-auto w-full relative">
        {children}
      </main>
    </div>
  )
}

