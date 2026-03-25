"use client";
import * as React from "react"
import { useAppStore } from "@/store/useAppStore"
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { motion, AnimatePresence } from "framer-motion"
import { UploadCloud, CheckCircle2, Loader2, ScanFace, ShieldCheck, X } from "lucide-react"

export default function ScoresPage() {
  const { scores, addScore } = useAppStore()
  const [newScore, setNewScore] = React.useState("")
  const [error, setError] = React.useState("")
  const [isScanning, setIsScanning] = React.useState(false)
  const [fraudAlert, setFraudAlert] = React.useState(false)
  
  // Real Upload State
  const [imagePreview, setImagePreview] = React.useState<string | null>(null)
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setImagePreview(url)
    }
  }

  const handleImageDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith("image/")) {
      const url = URL.createObjectURL(file)
      setImagePreview(url)
    } else {
      setError("Please drop a valid image file.")
    }
  }

  const handleImageClick = () => {
    if (!imagePreview) {
      fileInputRef.current?.click()
    }
  }

    const handleRemoveImage = (e: React.MouseEvent) => {
    e.stopPropagation()
    setImagePreview(null)
    setFraudAlert(false)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const val = parseInt(newScore, 10)
    if (isNaN(val) || val < 1 || val > 45) {
      setError("Score must be between 1 and 45 (Stableford format).")
      return;
    }
    const file = fileInputRef.current?.files?.[0];
    if (!file && !imagePreview) {
      setError("Please upload a scorecard photo for AI verification.")
      return;
    }
    setError("")
    setFraudAlert(false)
    setIsScanning(true)

    try {
      // Process the image into base64 for backend AI validation
      let base64String = "";
      if (file) {
        base64String = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      } else if (imagePreview && imagePreview.startsWith("data:")) {
        base64String = imagePreview; // Support drag-and-drop cached strings if any
      } else {
        // Fallback for demo if just a blob URL (for a real app we'd upload the File natively via FormData)
        base64String = "data:image/png;base64,mockbase64data"; 
      }

      // We still simulate a little visual delay for the "scan animation" to look cool
      await new Promise(r => setTimeout(r, 1500));

      const result = await addScore(val, base64String);
      
      if (result.success) {
        setNewScore("")
        setImagePreview(null)
        if (fileInputRef.current) fileInputRef.current.value = ""
      } else {
        setFraudAlert(true)
        setError(result.error || "Score verification failed.")
      }
    } catch (err) {
      setFraudAlert(true)
      setError("Verification service unavailable. Please try again later.")
    } finally {
      setIsScanning(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto w-full space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Smart Score Validator</h1>
        <p className="text-muted-foreground mt-1">Submit your 18-hole score with photographic proof for automated AI verification.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <Card glass animated className="md:col-span-1 h-fit border-brand/20 shadow-xl shadow-brand/5 relative overflow-hidden">
          {/* Decorative scanning line bg */}
          <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(var(--brand),0.03)_50%)] bg-[length:100%_4px] pointer-events-none" />
          
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ScanFace className="h-5 w-5 text-brand" />
              Submit & Verify
            </CardTitle>
            <CardDescription className="relative z-10">Anti-fraud GPS/Image scan</CardDescription>
          </CardHeader>
          <CardContent className="relative z-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div 
                className={`relative border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center transition-all cursor-pointer min-h-[220px] overflow-hidden ${
                  fraudAlert ? 'border-destructive bg-destructive/5' : imagePreview ? 'border-brand bg-black' : 'border-border/60 hover:border-brand/50 hover:bg-muted/50'
                }`}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleImageDrop}
                onClick={handleImageClick}
              >
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  ref={fileInputRef}
                  onChange={handleFileChange} 
                />

                <AnimatePresence mode="wait">
                  {imagePreview ? (
                    <motion.div key="preview" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="absolute inset-0 w-full h-full flex flex-col">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={imagePreview} alt="Scorecard Preview" className={`w-full h-full object-cover transition-opacity duration-300 ${isScanning ? 'opacity-40 grayscale blur-[1px]' : 'opacity-80 hover:opacity-100'} ${fraudAlert ? 'sepia hue-rotate-[-50deg] saturate-200 opacity-60' : ''}`} />
                      
                      {!isScanning && (
                        <div className="absolute inset-x-0 top-0 p-2 flex justify-end">
                          <button 
                            type="button" 
                            onClick={handleRemoveImage} 
                            className="bg-black/50 hover:bg-black/80 text-white p-1.5 rounded-full backdrop-blur-sm transition-colors"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      )}

                      {/* Visual Scanner Overlay */}
                      {isScanning && (
                        <>
                          <motion.div 
                            initial={{ top: "0%" }}
                            animate={{ top: "100%" }}
                            transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                            className="absolute left-0 right-0 h-1 bg-brand shadow-[0_0_20px_4px_rgba(var(--brand),1)] z-20 pointer-events-none"
                          />
                          <div className="absolute inset-0 border-4 border-brand/50 animate-pulse pointer-events-none rounded-xl" />
                          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-md px-4 py-2 rounded-full border border-brand/50 flex flex-col items-center">
                            <span className="text-brand text-xs font-bold tracking-widest uppercase">Analyzing...</span>
                          </div>
                        </>
                      )}

                      {/* Fraud Alert Overlay */}
                      {fraudAlert && (
                        <div className="absolute inset-0 border-4 border-destructive/80 pointer-events-none rounded-xl flex items-center justify-center bg-destructive/10 backdrop-blur-[2px]">
                           <div className="bg-destructive text-white px-4 py-2 rounded-full flex items-center shadow-lg font-bold tracking-widest text-sm uppercase">
                             <X className="w-5 h-5 mr-2" /> Fraud Detected
                           </div>
                        </div>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div key="upload" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center text-muted-foreground">
                      <UploadCloud className="h-10 w-10 mb-3 opacity-50" />
                      <span className="text-sm text-center font-medium">Click or Drag Image proof</span>
                      <span className="text-[10px] text-center mt-2 opacity-60 uppercase tracking-widest">PNG, JPG up to 10MB</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">Total Points</span>
                  <span className="text-[10px] text-brand uppercase tracking-widest font-bold bg-brand/10 px-2 rounded-md">Try 42 to trigger AI Alert</span>
                </div>
                <Input
                  type="number"
                  placeholder="Total Points (e.g. 36)"
                  value={newScore}
                  onChange={(e) => setNewScore(e.target.value)}
                  className="text-lg py-6 bg-background/50 backdrop-blur-sm"
                  disabled={isScanning}
                />
                {error && <p className="text-xs text-destructive font-medium">{error}</p>}
              </div>

              <Button type="submit" variant="brand" className="w-full h-12 text-md transition-all relative overflow-hidden group shadow-lg shadow-brand/20" disabled={isScanning || !imagePreview}>
                <AnimatePresence mode="wait">
                  {isScanning ? (
                    <motion.div key="scanning" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center">
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Verifying...
                    </motion.div>
                  ) : (
                    <motion.div key="submit" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center">
                      <ShieldCheck className="mr-2 h-5 w-5" /> Submit & Verify
                    </motion.div>
                  )}
                </AnimatePresence>
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card glass animated className="md:col-span-2">
          <CardHeader>
            <CardTitle>Verified History</CardTitle>
            <CardDescription>Only your last 5 verified scores dictate your draw chances.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <AnimatePresence initial={false}>
                {scores.map((score) => (
                  <motion.div
                    key={score._id}
                    layout
                    initial={{ opacity: 0, x: -20, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                    whileHover={{ scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className="flex items-center justify-between p-4 rounded-xl border border-brand/10 bg-gradient-to-r from-background to-brand/5 hover:from-card hover:to-brand/10 transition-colors shadow-sm"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand font-bold text-xl border border-brand/20 shadow-inner">
                        {score.value}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">Stableford Round</p>
                          <span className="flex items-center text-[10px] uppercase tracking-wider font-bold text-brand bg-brand/10 px-2 py-0.5 rounded-full border border-brand/20">
                            <ShieldCheck className="w-3 h-3 mr-1" />
                            AI Verified
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {new Date(score.date).toLocaleDateString(undefined, {
                            weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {scores.length === 0 && (
                <div className="py-16 text-center text-muted-foreground flex flex-col items-center">
                  <ShieldCheck className="h-12 w-12 mb-4 opacity-20" />
                  <p>No verified scores submitted yet.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
