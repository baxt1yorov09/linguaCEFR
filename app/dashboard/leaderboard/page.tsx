"use client"

import { useEffect, useState } from "react"
import { leaderboardApi } from "@/lib/api"
import { Loader2 } from "lucide-react"
import { LeaderboardTable } from "@/components/leaderboard/leaderboard-table"
import { LeaderboardFilters } from "@/components/leaderboard/leaderboard-filters"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Trophy, Medal, Award } from "lucide-react"

export default function LeaderboardPage() {
  const [leaderboardData, setLeaderboardData] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true)
        const data = await leaderboardApi.getLeaderboard()
        setLeaderboardData(data as any[])
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load leaderboard")
        console.error("Leaderboard error:", err)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 bg-destructive/10 text-destructive rounded-lg">
        {error}
      </div>
    )
  }

  const currentUserRank = leaderboardData.find((u: any) => u.is_current_user)?.rank || 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Leaderboard</h1>
        <p className="text-muted-foreground">See how you rank against other learners.</p>
      </div>

      {/* Top 3 Podium */}
      <div className="grid gap-4 sm:grid-cols-3">
        {leaderboardData.slice(0, 3).map((user: any, index: number) => {
          const icons = [Trophy, Medal, Award]
          const colors = ["text-amber-500", "text-slate-400", "text-amber-700"]
          const Icon = icons[index]
          return (
            <Card key={user.user_id} className={user.is_current_user ? "border-primary bg-primary/5" : ""}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <Icon className={`h-6 w-6 ${colors[index]}`} />
                  <span className="text-2xl font-bold text-muted-foreground">#{user.rank}</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="font-semibold text-lg truncate">{user.full_name}</div>
                  <div className="text-sm text-muted-foreground">{user.current_level}</div>
                  <div className="text-2xl font-bold text-primary mt-2">{user.xp_points.toLocaleString()} XP</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {user.streak_days} day streak | {user.achievements_count} achievements
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {currentUserRank > 3 && (
        <Card className="border-primary bg-primary/5">
          <CardContent className="py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-xl font-bold">#{currentUserRank}</span>
                <span className="font-medium">Your Rank</span>
              </div>
              <span className="text-primary font-semibold">
                {leaderboardData.find((u) => u.is_current_user)?.xp_points.toLocaleString()} XP
              </span>
            </div>
          </CardContent>
        </Card>
      )}

      <LeaderboardFilters />
      <LeaderboardTable data={leaderboardData} />
    </div>
  )
}
