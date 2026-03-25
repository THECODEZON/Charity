"use client";
import * as React from "react"
import { useAppStore, Charity } from "@/store/useAppStore"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Heart, CheckCircle2, Loader2 } from "lucide-react"
import { motion } from "framer-motion"

export default function CharitiesPage() {
  const { selectedCharity, setSelectedCharity } = useAppStore()
  const [searchTerm, setSearchTerm] = React.useState("")
  const [charitiesDB, setCharitiesDB] = React.useState<Charity[]>([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    fetch("/api/charities")
      .then(res => res.json())
      .then(data => {
        setCharitiesDB(data);
        setLoading(false);
      });
  }, []);

  const filtered = charitiesDB.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()))

  return (
    <div className="max-w-5xl mx-auto w-full space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Charity Selection</h1>
          <p className="text-muted-foreground mt-1">Choose where your subscription impact goes.</p>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
        <Input 
          placeholder="Search charities..." 
          className="pl-10 h-12 text-md"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-brand" />
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {filtered.map((charity, i) => {
            const isSelected = selectedCharity?._id === charity._id;
            return (
              <motion.div
                key={charity._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card glass className={`relative overflow-hidden transition-all duration-300 ${isSelected ? 'ring-2 ring-brand border-brand shadow-lg shadow-brand/10' : 'hover:border-border/80'}`}>
                  {isSelected && (
                    <div className="absolute top-4 right-4 text-brand">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <Heart className={`h-5 w-5 transition-colors ${isSelected ? 'text-brand fill-brand' : 'text-muted-foreground'}`} />
                      {charity.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground min-h-[48px]">{charity.description}</p>
                    <Button 
                      variant={isSelected ? "outline" : "brand"} 
                      className="w-full transition-all"
                      onClick={() => setSelectedCharity(charity)}
                    >
                      {isSelected ? "Currently Supporting" : "Support this Charity"}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      )}
      {!loading && filtered.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No charities found matching &quot;{searchTerm}&quot;
        </div>
      )}
    </div>
  )
}
