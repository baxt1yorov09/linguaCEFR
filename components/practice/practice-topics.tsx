import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plane, Briefcase, Home, ShoppingCart, Utensils, Heart, Globe, Lightbulb } from "lucide-react"

const topics = [
  { name: "Travel & Tourism", icon: Plane, levels: ["A2", "B1", "B2"] },
  { name: "Work & Career", icon: Briefcase, levels: ["B1", "B2", "C1"] },
  { name: "Daily Life", icon: Home, levels: ["A1", "A2", "B1"] },
  { name: "Shopping", icon: ShoppingCart, levels: ["A1", "A2"] },
  { name: "Food & Dining", icon: Utensils, levels: ["A1", "A2", "B1"] },
  { name: "Health & Wellness", icon: Heart, levels: ["B1", "B2"] },
  { name: "Current Events", icon: Globe, levels: ["B2", "C1", "C2"] },
  { name: "Abstract Ideas", icon: Lightbulb, levels: ["C1", "C2"] },
]

interface PracticeTopicsProps {
  currentLevel: string
}

export function PracticeTopics({ currentLevel }: PracticeTopicsProps) {
  const availableTopics = topics.filter((topic) => topic.levels.includes(currentLevel))

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Suggested Topics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {availableTopics.map((topic) => (
            <div
              key={topic.name}
              className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted cursor-pointer transition-colors"
            >
              <div className="p-2 rounded-lg bg-primary/10">
                <topic.icon className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{topic.name}</p>
                <div className="flex gap-1 mt-1">
                  {topic.levels.map((level) => (
                    <Badge
                      key={level}
                      variant={level === currentLevel ? "default" : "outline"}
                      className="text-xs px-1.5 py-0"
                    >
                      {level}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
