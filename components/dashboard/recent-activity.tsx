import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, MessageSquare, FileCheck, Trophy } from "lucide-react"

interface Activity {
  id: string
  type: "vocabulary" | "conversation" | "test" | "achievement"
  title: string
  description: string
  timestamp: string
  xpEarned?: number
}

interface RecentActivityProps {
  activities: Activity[]
}

const activityIcons = {
  vocabulary: BookOpen,
  conversation: MessageSquare,
  test: FileCheck,
  achievement: Trophy,
}

const activityColors = {
  vocabulary: "bg-blue-100 text-blue-600",
  conversation: "bg-emerald-100 text-emerald-600",
  test: "bg-amber-100 text-amber-600",
  achievement: "bg-purple-100 text-purple-600",
}

export function RecentActivity({ activities }: RecentActivityProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            No activity yet. Start learning to see your progress!
          </p>
        ) : (
          <div className="space-y-4">
            {activities.map((activity) => {
              const Icon = activityIcons[activity.type]
              return (
                <div key={activity.id} className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg ${activityColors[activity.type]}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground">{activity.title}</p>
                    <p className="text-sm text-muted-foreground truncate">{activity.description}</p>
                  </div>
                  <div className="text-right shrink-0">
                    {activity.xpEarned && (
                      <Badge variant="secondary" className="mb-1">
                        +{activity.xpEarned} XP
                      </Badge>
                    )}
                    <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
