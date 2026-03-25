"use client";
import * as React from "react"
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { UploadCloud, FileType, CheckCircle2 } from "lucide-react"
import { motion } from "framer-motion"

export default function VerificationPage() {
  const [isDragging, setIsDragging] = React.useState(false)
  const [file, setFile] = React.useState<File | null>(null)
  const [status, setStatus] = React.useState<"idle"|"uploading"|"pending"|"approved">("idle")

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const onDragLeave = () => {
    setIsDragging(false)
  }

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0])
    }
  }

  const handleUpload = () => {
    setStatus("uploading")
    setTimeout(() => {
      setStatus("pending")
    }, 2000)
  }

  return (
    <div className="max-w-4xl mx-auto w-full space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Winner Verification</h1>
        <p className="text-muted-foreground mt-1">Upload proof of your official handicap to claim major prizes.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card glass animated>
          <CardHeader>
            <CardTitle>Upload Document</CardTitle>
            <CardDescription>Supported formats: PDF, JPG, PNG.</CardDescription>
          </CardHeader>
          <CardContent>
            {status === "idle" || status === "uploading" ? (
              <div 
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
                className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center transition-colors ${isDragging ? 'border-brand bg-brand/5' : 'border-border bg-background/50'}`}
              >
                {!file ? (
                  <>
                    <UploadCloud className="h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-sm font-medium mb-1">Drag and drop your file here</p>
                    <p className="text-xs text-muted-foreground mb-4">or click to browse</p>
                    <Button variant="outline" size="sm" className="pointer-events-none">Browse Files</Button>
                  </>
                ) : (
                  <div className="w-full">
                    <div className="flex items-center gap-3 p-3 bg-card rounded-md border mb-4 text-left">
                      <FileType className="h-8 w-8 text-brand shrink-0" />
                      <div className="overflow-hidden">
                        <p className="text-sm font-medium truncate">{file.name}</p>
                        <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(1)} KB</p>
                      </div>
                    </div>
                    <Button 
                      className="w-full" 
                      variant="brand" 
                      onClick={handleUpload}
                      disabled={status === "uploading"}
                    >
                      {status === "uploading" ? "Uploading..." : "Submit for Verification"}
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-8 text-center space-y-4"
              >
                <div className="h-16 w-16 bg-yellow-500/10 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8 text-yellow-500" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Verification Pending</h3>
                  <p className="text-sm text-muted-foreground mt-2 max-w-[250px] mx-auto">
                    Your document has been submitted and is under review by our team.
                  </p>
                </div>
                <Button variant="outline" onClick={() => { setStatus("idle"); setFile(null); }}>
                  Upload Another
                </Button>
              </motion.div>
            )}
          </CardContent>
        </Card>

        <Card glass animated>
          <CardHeader>
            <CardTitle>Current Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${status === "pending" || status === "uploading" ? 'bg-yellow-500 text-black' : 'bg-muted text-muted-foreground'}`}>
                  1
                </div>
                <div>
                  <h4 className="font-semibold">Document Submitted</h4>
                  <p className="text-sm text-muted-foreground">Waiting for admin review.</p>
                </div>
              </div>
              <div className="w-px h-8 bg-border ml-4 -my-4" />
              <div className="flex items-start gap-4">
                <div className="h-8 w-8 rounded-full flex items-center justify-center shrink-0 bg-muted text-muted-foreground">
                  2
                </div>
                <div>
                  <h4 className="font-semibold text-muted-foreground">Background Check</h4>
                  <p className="text-sm text-muted-foreground">Validating handicap index accuracy.</p>
                </div>
              </div>
              <div className="w-px h-8 bg-border ml-4 -my-4" />
              <div className="flex items-start gap-4">
                <div className="h-8 w-8 rounded-full flex items-center justify-center shrink-0 bg-muted text-muted-foreground">
                  3
                </div>
                <div>
                  <h4 className="font-semibold text-muted-foreground">Approved</h4>
                  <p className="text-sm text-muted-foreground">You are cleared to receive winnings.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
