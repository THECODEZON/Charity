"use client";
import * as React from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, DollarSign, Activity, PlayCircle } from "lucide-react"

interface AdminStats {
  activeSubscribers: number;
  totalImpact: number;
  scoresSubmitted: number;
  recentSubscribers: { _id: string; name: string }[];
  topCharities: { name: string; percentage: number }[];
}

export default function AdminDashboard() {
  const [stats, setStats] = React.useState<AdminStats | null>(null);
  const [isRunning, setIsRunning] = React.useState(false);

  React.useEffect(() => {
    fetch("/api/admin/stats")
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(console.error);
  }, []);

  const handleRunDraw = async () => {
    setIsRunning(true);
    try {
      await fetch("/api/admin/draws", { method: "POST" });
      alert("Draw ran successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to run draw");
    } finally {
      setIsRunning(false);
    }
  };

  if (!stats) return <p className="text-center p-12 text-muted-foreground animate-pulse">Loading stats...</p>;

  return (
    <div className="max-w-6xl mx-auto w-full space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Overview</h1>
          <p className="text-muted-foreground mt-1">Platform statistics and draw management.</p>
        </div>
        <Button variant="brand" className="shadow-brand/20 shadow-lg" onClick={handleRunDraw} disabled={isRunning}>
          <PlayCircle className="mr-2 h-5 w-5" /> {isRunning ? "Running..." : "Run Weekly Draw"}
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card glass>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Subscribers</CardTitle>
            <Users className="h-4 w-4 text-brand" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeSubscribers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Real-time count</p>
          </CardContent>
        </Card>
        
        <Card glass>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Estimated Monthly Impact</CardTitle>
            <DollarSign className="h-4 w-4 text-brand" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.totalImpact.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Based on subscriptions</p>
          </CardContent>
        </Card>

        <Card glass>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Scores Submitted</CardTitle>
            <Activity className="h-4 w-4 text-brand" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.scoresSubmitted.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Total lifetime verified</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card glass>
          <CardHeader>
            <CardTitle>Recent Subscribers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.recentSubscribers.length > 0 ? stats.recentSubscribers.map(user => (
                <div key={user._id} className="flex items-center justify-between py-2 border-b last:border-0 border-border/50">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs font-medium uppercase font-bold text-brand">{user.name.charAt(0)}</div>
                    <div className="text-sm font-medium">{user.name}</div>
                  </div>
                  <div className="text-xs text-brand font-medium">Active</div>
                </div>
              )) : <p className="text-sm text-muted-foreground">No recent subscribers.</p>}
            </div>
          </CardContent>
        </Card>
        
        <Card glass>
          <CardHeader>
            <CardTitle>Top Charities by Selection</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.topCharities.length > 0 ? stats.topCharities.map((charity, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-border/50">
                  <span className="text-sm font-medium">{charity.name}</span>
                  <span className="text-sm font-bold">{charity.percentage}%</span>
                </div>
              )) : <p className="text-sm text-muted-foreground">No charity selections yet.</p>}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
