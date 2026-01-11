"use client"

import { useEffect, useState } from "react"
import { LevelProgress } from "@/components/dashboard/level-progress"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { usersApi, dashboardApi } from "@/lib/api"
import type { CEFRLevel } from "@/lib/types"
import { Loader2 } from "lucide-react"

export default function DashboardPage() {
  const [profile, setProfile] = useState<any>(null)
  const [stats, setStats] = useState<any>(null)
  const [recentActivities, setRecentActivities] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  // useEffect(() => {
  //   console.log("TOKEN:", localStorage.getItem("access_token"));
  //   console.log("PROFILE DATA:", profile);
  // }, [profile]);

  useEffect(() => {
  const token = localStorage.getItem("access_token")
  console.log("DASHBOARD TOKEN:", token)
  if (!token) {
    window.location.href = "/auth/login"
    return
  }

  const fetchData = async () => {
    try {
      setIsLoading(true)
      const [profileData, statsData, activitiesData] = await Promise.all([
        usersApi.getMe(),
        dashboardApi.getStats(),
        dashboardApi.getRecentActivity(),
      ])
      setProfile(profileData)
      setStats(statsData)
      setRecentActivities(Array.isArray(activitiesData) ? activitiesData : [])
    } catch (err) {
      console.error("Dashboard error:", err)
      localStorage.removeItem("access_token")
      window.location.href = "/auth/login"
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Welcome back{profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}!
        </h1>
        <p className="text-muted-foreground">Continue your learning journey where you left off.</p>
      </div>

      <LevelProgress
        currentLevel={(profile?.cefr_level as CEFRLevel) || "A1"}
        targetLevel={(profile?.target_level as CEFRLevel) || "B2"}
        xpPoints={profile?.xp_points || 0}
      />

      {stats && (
        <StatsCards
          wordsLearned={stats.words_learned || 0}
          conversationsCompleted={stats.conversations_completed || 0}
          testsCompleted={stats.tests_completed || 0}
          streakDays={stats.streak_days || 0}
          totalXP={stats.total_xp || 0}
          studyMinutes={stats.study_minutes || 0}
        />
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <QuickActions />
        <RecentActivity activities={recentActivities} />
      </div>
    </div>
  )
}
