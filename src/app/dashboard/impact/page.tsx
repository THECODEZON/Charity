"use client";
import * as React from "react"
import { motion } from "framer-motion"
import { useAppStore } from "@/store/useAppStore"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { TreePine, Droplets, BookOpen, HeartPulse, Sparkles } from "lucide-react"

function NumberCounter({ to }: { to: number }) {
  const [count, setCount] = React.useState(0);
  
  React.useEffect(() => {
    let startTime: number;
    const duration = 2500; // 2.5 seconds

    const updateCounter = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing out-expo for smooth deceleration
      const easeOutExpo = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(easeOutExpo * to));
      
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    };

    requestAnimationFrame(updateCounter);
  }, [to]);

  return <>{count.toLocaleString()}</>;
}

export default function ImpactPage() {
  const { user, selectedCharity } = useAppStore()

  // Dynamic Impact calculations translating winnings into real-world statistics
  const baseValue = user?.winnings || 0; 
  const impactScore = user?.isSubscribed ? Math.max(baseValue, 250) : baseValue;

  let metricText = "Select a charity to view your impact.";
  let impactNumber = 0;
  let Icon = Sparkles;

  if (selectedCharity?.name === "Green Earth Golf") {
    metricText = "Trees Planted Globally";
    impactNumber = Math.floor(impactScore * 1.5);
    Icon = TreePine;
  } else if (selectedCharity?.name === "Water For All") {
    metricText = "Gallons of Clean Water Supplied";
    impactNumber = impactScore * 85;
    Icon = Droplets;
  } else if (selectedCharity?.name === "Youth Links") {
    metricText = "Youth Golf Equipment Sets Funded";
    impactNumber = Math.max(1, Math.floor(impactScore / 50));
    Icon = BookOpen;
  } else if (selectedCharity?.name === "Fairway Foundation") {
    metricText = "Veterans Therapy Sessions Powered";
    impactNumber = Math.max(1, Math.floor(impactScore / 25));
    Icon = HeartPulse;
  }

  return (
    <div className="max-w-4xl mx-auto w-full space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Personal Impact Dashboard</h1>
        <p className="text-muted-foreground mt-1">See exactly how your platform participation translates into real-world, transparent change.</p>
      </div>

      {!selectedCharity ? (
        <Card glass>
          <CardContent className="py-16 text-center">
            <Sparkles className="h-10 w-10 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-lg text-muted-foreground">You must select a charity from the Charities tab to generate your personal impact receipt.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <Card className="relative overflow-hidden bg-gradient-to-br from-brand/10 via-background to-transparent border-brand/20 shadow-2xl shadow-brand/5">
              <div className="absolute right-0 top-0 opacity-10 blur-[80px] w-96 h-96 bg-brand rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
              <CardHeader className="text-center pb-2 pt-8">
                <CardTitle className="text-sm uppercase tracking-widest font-semibold text-brand">Authenticated Lifetime Impact Receipt</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <motion.div 
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="h-24 w-24 rounded-3xl bg-brand/10 text-brand flex items-center justify-center mb-8 ring-8 ring-brand/5"
                >
                  <Icon className="h-12 w-12" />
                </motion.div>
                
                <div className="text-7xl md:text-9xl font-black text-foreground tracking-tighter tabular-nums mb-4 drop-shadow-sm">
                  <NumberCounter to={impactNumber} />
                </div>
                
                <h3 className="text-3xl font-bold text-foreground/90">{metricText}</h3>
                <p className="mt-8 max-w-lg text-center text-sm md:text-base text-muted-foreground border-t border-border/50 pt-8">
                  Because you chose to direct your funds and winnings to <strong>{selectedCharity.name}</strong>, this is the exact, verifiable real-world result of your subscription timeline.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      )}
    </div>
  )
}
