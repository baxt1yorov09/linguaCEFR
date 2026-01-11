import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, MessageSquare, FileCheck, Flame, Trophy, Clock } from "lucide-react"

interface StatsCardsProps {
  wordsLearned: number
  conversationsCompleted: number
  testsCompleted: number
  streakDays: number
  totalXP: number
  studyMinutes: number
}

export function StatsCards({
  wordsLearned,
  conversationsCompleted,
  testsCompleted,
  streakDays,
  totalXP,
  studyMinutes,
}: StatsCardsProps) {
  const stats = [
    {
      name: "Words Learned",
      value: wordsLearned,
      icon: BookOpen,
      color: "text-blue-600 bg-blue-100",
    },
    {
      name: "AI Conversations",
      value: conversationsCompleted,
      icon: MessageSquare,
      color: "text-emerald-600 bg-emerald-100",
    },
    {
      name: "Tests Completed",
      value: testsCompleted,
      icon: FileCheck,
      color: "text-amber-600 bg-amber-100",
    },
    {
      name: "Day Streak",
      value: streakDays,
      icon: Flame,
      color: "text-orange-600 bg-orange-100",
    },
    {
      name: "Total XP",
      value: totalXP.toLocaleString(),
      icon: Trophy,
      color: "text-purple-600 bg-purple-100",
    },
    {
      name: "Study Time",
      value: `${Math.floor(studyMinutes / 60)}h ${studyMinutes % 60}m`,
      icon: Clock,
      color: "text-rose-600 bg-rose-100",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {stats.map((stat) => (
        <Card key={stat.name}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${stat.color}`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.name}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
