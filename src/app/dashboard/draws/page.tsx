"use client";
import * as React from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"
import { Trophy, Sparkles } from "lucide-react"

export default function DrawsPage() {
  const [isRevealing, setIsRevealing] = React.useState(false)
  const [revealedNumbers, setRevealedNumbers] = React.useState<number[]>([])
  const [winningNumbers, setWinningNumbers] = React.useState<number[]>([])
  const [drawNumber, setDrawNumber] = React.useState<number | null>(null)
  
  React.useEffect(() => {
    fetch("/api/draws")
      .then(res => res.json())
      .then(data => {
        if (data && data.winningNumbers) {
          setWinningNumbers(data.winningNumbers);
          setDrawNumber(data.drawNumber);
        }
      })
      .catch(console.error);
  }, []);

  const startReveal = () => {
    if (winningNumbers.length !== 5) return;
    setIsRevealing(true)
    setRevealedNumbers([])
    
    winningNumbers.forEach((num, idx) => {
      setTimeout(() => {
        setRevealedNumbers(prev => [...prev, num])
      }, (idx + 1) * 800)
    })
    
    setTimeout(() => {
      setIsRevealing(false)
    }, winningNumbers.length * 800 + 500)
  }

  const isComplete = revealedNumbers.length === 5;

  return (
    <div className="max-w-4xl mx-auto w-full space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Latest Draw Results</h1>
        <p className="text-muted-foreground mt-1">Check if your scores match the weekly winning numbers.</p>
      </div>

      <Card glass animated className="overflow-hidden border-brand/20 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-brand/5 to-transparent pointer-events-none" />
        <CardHeader className="text-center pb-2 relative z-10">
          <CardTitle className="text-2xl flex items-center justify-center gap-2">
            <Trophy className="text-yellow-500 h-6 w-6" />
            Weekly Charity Lottery
          </CardTitle>
          <p className="text-muted-foreground">
             {drawNumber ? `Draw #${drawNumber}` : "Loading next draw..."}
          </p>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center py-12 relative z-10">
          
          <div className="flex gap-4 mb-12 h-24">
            {[0, 1, 2, 3, 4].map((slot) => {
              const num = revealedNumbers[slot];
              return (
                <div key={slot} className="w-16 h-20 md:w-20 md:h-24 rounded-xl border border-border bg-background flex items-center justify-center relative shadow-inner">
                  <AnimatePresence mode="popLayout">
                    {num !== undefined ? (
                      <motion.span
                        key={`num-${num}`}
                        initial={{ y: 20, opacity: 0, scale: 0.5 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="text-3xl md:text-5xl font-bold tracking-tighter absolute"
                      >
                        {num}
                      </motion.span>
                    ) : (
                      <motion.span
                        key="placeholder"
                        exit={{ y: -20, opacity: 0 }}
                        className="text-muted-foreground opacity-20 text-3xl md:text-5xl font-bold absolute"
                      >
                        ?
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          {!isComplete && !isRevealing && winningNumbers.length === 5 && (
            <Button size="lg" variant="brand" onClick={startReveal} className="animate-pulse shadow-brand/20 shadow-xl min-w-[200px]">
              <Sparkles className="mr-2 h-5 w-5" /> Reveal Winning Numbers
            </Button>
          )}

          {!winningNumbers.length && !isRevealing && (
             <p className="text-muted-foreground">Waiting for the next draw to be published by the admin.</p>
          )}

          {isRevealing && (
            <p className="text-brand font-medium animate-pulse h-[44px] flex items-center">Drawing numbers...</p>
          )}

          {isComplete && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-4"
            >
              <h3 className="text-2xl font-bold text-brand">Draw Complete!</h3>
              <p className="text-muted-foreground max-w-sm">No exact match for your recent scores this week. Better luck next time! Your subscription continues to support your charity.</p>
              <Button variant="outline" onClick={() => setRevealedNumbers([])}>
                Reset Simulation
              </Button>
            </motion.div>
          )}

        </CardContent>
      </Card>
    </div>
  )
}
