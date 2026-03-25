"use client";
import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Quote, X, PlayCircle } from "lucide-react"

const TESTIMONIALS = [
  { id: 1, name: "Marcus T.", role: "Amateur Golfer", quote: "I've never felt better about my bogeys. Donating through my scores is incredible.", fullStory: "Marcus joined Fairway Charity in 2024 and has already funded 140 gallons of clean water. His monthly subscriptions have completely transformed how he views his weekend rounds.", image: "bg-blue-500/20" },
  { id: 2, name: "Sarah J.", role: "Club Champion", quote: "Winning new gear while supporting Green Earth Golf is the ultimate win-win.", fullStory: "Sarah directed her winnings to Green Earth Golf, resulting in 500+ trees planted. Her club now hosts dedicated Fairway charity days to multiply their impact.", image: "bg-green-500/20" },
  { id: 3, name: "David L.", role: "Weekend Warrior", quote: "Connecting my passion to real-world change keeps me coming back to the course.", fullStory: "David uses the platform to support Youth Links. He recently won a custom driver in the weekly draw and matched the value in physical donations.", image: "bg-orange-500/20" }
]

export function Testimonials() {
  const [selected, setSelected] = React.useState<typeof TESTIMONIALS[0] | null>(null);

  // Close modal on escape
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Prevent body scroll when modal is open
  React.useEffect(() => {
    if (selected) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [selected]);

  return (
    <section className="py-32 bg-muted/20 relative">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Stories of Impact</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Click on a member to hear how they are changing the world through golf.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative z-10">
          {TESTIMONIALS.map((t) => (
            <motion.div
              key={t.id}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelected(t)}
              className="glass p-8 rounded-2xl border border-white/5 cursor-pointer hover:border-brand/50 transition-colors shadow-lg shadow-black/5"
            >
              <Quote className="h-10 w-10 text-brand/40 mb-6" />
              <p className="text-xl italic text-foreground/90 mb-8">&quot;{t.quote}&quot;</p>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full ${t.image} flex items-center justify-center font-bold text-lg border border-white/10`}>
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold">{t.name}</h4>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-md"
            />
            <motion.div
              layoutId={`modal-${selected.id}`}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-card border border-border/50 shadow-2xl rounded-2xl overflow-hidden z-10 flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 z-20 p-2 bg-black/20 hover:bg-black/40 rounded-full text-white backdrop-blur-sm transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className={`w-full md:w-2/5 p-8 ${selected.image} flex flex-col items-center justify-center relative group min-h-[200px]`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors pointer-events-none" />
                <PlayCircle className="w-16 h-16 text-white mb-4 drop-shadow-lg group-hover:scale-110 transition-transform cursor-pointer relative z-10" />
                <p className="text-white font-medium relative z-10 tracking-wider text-sm uppercase">Watch Story</p>
              </div>

              <div className="p-8 w-full md:w-3/5">
                <Quote className="h-8 w-8 text-brand/30 mb-4" />
                <h3 className="text-2xl font-bold mb-2">{selected.name}</h3>
                <p className="text-brand text-sm font-medium mb-6 uppercase tracking-wider">{selected.role}</p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {selected.fullStory}
                </p>
                <p className="text-foreground italic font-medium border-l-2 border-brand pl-4">
                  &quot;{selected.quote}&quot;
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
