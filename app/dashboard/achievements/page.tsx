import { createClient } from "@/lib/supabase/server"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Trophy,
  Flame,
  BookOpen,
  MessageSquare,
  FileCheck,
  Mic,
  Film,
  Users,
  TrendingUp,
  Award,
  Star,
  Crown,
} from "lucide-react"

const achievementIcons: Record<string, any> = {
  footprints: Trophy,
  "book-open": BookOpen,
  "graduation-cap": Award,
  "message-circle": MessageSquare,
  "messages-square": MessageSquare,
  "file-check": FileCheck,
  award: Award,
  flame: Flame,
  crown: Crown,
  "trending-up": TrendingUp,
  mic: Mic,
  film: Film,
  users: Users,
}

export default async function AchievementsPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: achievements } = await supabase.from("achievements").select("*")

  const { data: userAchievements } = await supabase
    .from("user_achievements")
    .select("achievement_id")
    .eq("user_id", user?.id)

  const earnedIds = new Set(userAchievements?.map((ua) => ua.achievement_id) || [])

  // Mock progress data (would be calculated from actual user data)
  const progressData: Record<string, number> = {
    lessons_completed: 3,
    words_learned: 125,
    conversations: 8,
    tests_completed: 2,
    tests_passed: 1,
    streak_days: 5,
    level_advancement: 0,
    shadowing_completed: 12,
    movies_watched: 4,
    live_lessons: 0,
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Achievements</h1>
        <p className="text-muted-foreground">Track your progress and earn rewards for your learning milestones.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements?.map((achievement) => {
          const isEarned = earnedIds.has(achievement.id)
          const IconComponent = achievementIcons[achievement.icon || "trophy"] || Trophy
          const progress = progressData[achievement.requirement_type] || 0
          const progressPercent = Math.min((progress / achievement.requirement_value) * 100, 100)

          return (
            <Card key={achievement.id} className={isEarned ? "border-primary bg-primary/5" : "opacity-75"}>
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-xl ${isEarned ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                  >
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-foreground">{achievement.name}</h3>
                      {isEarned && <Star className="h-4 w-4 fill-amber-400 text-amber-400" />}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{achievement.description}</p>
                    <Badge variant="secondary" className="mt-2">
                      +{achievement.xp_reward} XP
                    </Badge>
                  </div>
                </div>

                {!isEarned && (
                  <div className="mt-4 space-y-1">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Progress</span>
                      <span>
                        {progress} / {achievement.requirement_value}
                      </span>
                    </div>
                    <Progress value={progressPercent} className="h-2" />
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
