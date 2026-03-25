"use client";
import { useAppStore } from "@/store/useAppStore"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trophy, Target, ShieldCheck, Heart } from "lucide-react"

export default function DashboardOverview() {
  const { user, scores, selectedCharity } = useAppStore()

  const averageScore = scores.length > 0
    ? Math.round(scores.reduce((a, b) => a + b.value, 0) / scores.length)
    : 0;

  return (
    <div className="space-y-8 max-w-5xl mx-auto w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.name.split(" ")[0]}</h1>
          <p className="text-muted-foreground mt-1">Here is what is happening with your charity golf account today.</p>
        </div>
        {!user?.isSubscribed && (
          <Button variant="brand" className="animate-pulse shadow-lg shadow-brand/20" onClick={() => {
            useAppStore.getState().setSubscribed(true)
          }}>
            Activate Subscription
          </Button>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card glass animated>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Subscription</CardTitle>
            <ShieldCheck className={`h-4 w-4 ${user?.isSubscribed ? "text-brand" : "text-muted-foreground"}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{user?.isSubscribed ? "Active" : "Inactive"}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {user?.isSubscribed ? "Auto-renews next month" : "Subscribe to enter draws"}
            </p>
          </CardContent>
        </Card>
        
        <Card glass animated>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Overall Winnings</CardTitle>
            <Trophy className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${user?.winnings}</div>
            <p className="text-xs text-muted-foreground mt-1">Lifetime total from draws</p>
          </CardContent>
        </Card>

        <Card glass animated>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Avg Score</CardTitle>
            <Target className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageScore || "N/A"}</div>
            <p className="text-xs text-muted-foreground mt-1">Based on last {scores.length} rounds</p>
          </CardContent>
        </Card>

        <Card glass animated>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Selected Charity</CardTitle>
            <Heart className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold truncate" title={selectedCharity?.name || "None"}>
              {selectedCharity?.name || "Not selected"}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {selectedCharity ? "Receiving 100% of your impact" : "Select a charity to support"}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card glass animated>
          <CardHeader>
            <CardTitle>Recent Scores</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {scores.slice(0, 3).map((score) => (
                <div key={score._id} className="flex items-center justify-between p-3 rounded-lg bg-background/40 border">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-brand/10 flex items-center justify-center text-brand font-bold text-sm">
                      {score.value}
                    </div>
                    <div className="text-sm font-medium">18 Holes</div>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(score.date).toLocaleDateString()}
                  </div>
                </div>
              ))}
              {scores.length === 0 && (
                <div className="text-center text-sm text-muted-foreground py-4">
                  No scores submitted yet.
                </div>
              )}
            </div>
            <Button variant="outline" className="w-full mt-4" asChild>
              <a href="/dashboard/scores">View All Scores</a>
            </Button>
          </CardContent>
        </Card>

        <Card glass animated>
          <CardHeader>
            <CardTitle>Upcoming Draw</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-6">
            <div className="text-center space-y-2">
              <h3 className="text-lg font-semibold">Weekly Charity Lottery</h3>
              <p className="text-sm text-muted-foreground">Estimated Jackpot: $1,250</p>
              <div className="text-4xl font-bold tracking-tighter text-brand my-6">
                Thursday, 8PM
              </div>
            </div>
            <Button className="w-full shadow-lg" variant="brand" disabled={!user?.isSubscribed}>
              {user?.isSubscribed ? "You are entered!" : "Subscribe to Enter"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
