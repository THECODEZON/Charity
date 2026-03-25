"use client";
import * as React from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { useAppStore } from "@/store/useAppStore"

function AuthForm() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const initialTab = searchParams.get("tab") === "signup" ? "signup" : "login"
  const [tab, setTab] = React.useState<"login"|"signup">(initialTab)
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)  
  const { setUser } = useAppStore()

  const handleAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const name = formData.get("fullname") as string;
    
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name: name || "Demo User" })
      });
      
      if (res.ok) {
        const userData = await res.json();
        setUser(userData);
        router.push("/dashboard");
      } else {
        const errData = await res.json();
        setError(errData.error || "Authentication failed");
      }
    } catch (err) {
      console.error(err)
      setError("An unexpected error occurred");
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="flex justify-center mb-8">
        <div className="flex space-x-1 p-1 bg-muted rounded-lg shadow-inner">
          <button
            onClick={() => setTab("login")}
            className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${tab === "login" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            Log In
          </button>
          <button
            onClick={() => setTab("signup")}
            className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${tab === "signup" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            Sign Up
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {tab === "login" ? (
          <motion.div
            key="login"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <Card glass>
              <CardHeader>
                <CardTitle>Welcome back</CardTitle>
                <CardDescription>Enter your credentials to log in.</CardDescription>
              </CardHeader>
              <CardContent>
                {error && <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-md text-red-500 text-sm">{error}</div>}
                <form onSubmit={handleAuth} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <Input name="email" type="email" placeholder="john@example.com" required defaultValue="demo@example.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Password</label>
                    <Input name="password" type="password" required defaultValue="password" />
                  </div>
                  <Button type="submit" variant="brand" className="w-full h-11" disabled={loading}>
                    {loading ? "Logging in..." : "Log In"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="signup"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <Card glass>
              <CardHeader>
                <CardTitle>Create an account</CardTitle>
                <CardDescription>Join Fairway Charity to start making an impact.</CardDescription>
              </CardHeader>
              <CardContent>
                {error && <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-md text-red-500 text-sm">{error}</div>}
                <form onSubmit={handleAuth} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Full Name</label>
                    <Input name="fullname" type="text" placeholder="John Doe" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <Input name="email" type="email" placeholder="john@example.com" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Password</label>
                    <Input name="password" type="password" required />
                  </div>
                  <Button type="submit" variant="brand" className="w-full h-11" disabled={loading}>
                    {loading ? "Subscribing..." : "Subscribe & Join"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function AuthPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-4 min-h-screen pt-24 pb-12 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand/10 rounded-full blur-[100px] -z-10"></div>
        <React.Suspense fallback={<div className="animate-pulse w-full max-w-md h-[400px] bg-card/50 rounded-xl" />}>
          <AuthForm />
        </React.Suspense>
      </main>
      <Footer />
    </>
  )
}
