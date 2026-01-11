"use client"

import { useEffect, useState } from "react"
import { AIPracticeChat } from "@/components/practice/ai-practice-chat"
import { PracticeTopics } from "@/components/practice/practice-topics"
import { usersApi } from "@/lib/api"
import { Loader2 } from "lucide-react"
import type { CEFRLevel } from "@/lib/types"

export default function PracticePage() {
  const [profile, setProfile] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true)
        const profileData = await usersApi.getMe()
        setProfile(profileData)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load profile")
        console.error("Practice error:", err)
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
        <h1 className="text-2xl font-bold text-foreground">AI Conversation Practice</h1>
        <p className="text-muted-foreground">Practice speaking with an AI tutor that adapts to your level.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AIPracticeChat
            userId={profile?.id || ""}
            currentLevel={(profile?.cefr_level as CEFRLevel) || "A1"}
            userName={profile?.full_name || "Learner"}
          />
        </div>
        <div>
          <PracticeTopics currentLevel={(profile?.cefr_level as CEFRLevel) || "A1"} />
        </div>
      </div>
    </div>
  )
}
