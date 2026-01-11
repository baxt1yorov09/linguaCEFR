"use client"

import type { CEFRLevel } from "@/lib/types"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { TrendingUp } from "lucide-react"

const levelOrder: CEFRLevel[] = ["A1", "A2", "B1", "B2", "C1", "C2"]

const levelColors: Record<CEFRLevel, string> = {
  A1: "bg-green-500",
  A2: "bg-teal-500",
  B1: "bg-blue-500",
  B2: "bg-indigo-500",
  C1: "bg-purple-500",
  C2: "bg-rose-500",
}

interface LevelProgressProps {
  currentLevel: CEFRLevel
  targetLevel: CEFRLevel
  xpPoints: number
}

export function LevelProgress({ currentLevel, targetLevel, xpPoints }: LevelProgressProps) {
  const currentIndex = levelOrder.indexOf(currentLevel)
  const targetIndex = levelOrder.indexOf(targetLevel)

  // Calculate progress within current level (XP-based)
  const xpForNextLevel = (currentIndex + 1) * 1000
  const progressPercent = Math.min((xpPoints / xpForNextLevel) * 100, 100)

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-card-foreground">Your Progress</h3>
        <Badge variant="outline" className="gap-1">
          <TrendingUp className="h-3 w-3" />
          Target: {targetLevel}
        </Badge>
      </div>

      {/* Level Journey */}
      <div className="flex items-center gap-2 mb-6">
        {levelOrder.map((level, index) => {
          const isCompleted = index < currentIndex
          const isCurrent = index === currentIndex
          const isTarget = index === targetIndex
          return (
            <div key={level} className="flex-1 flex flex-col items-center gap-2">
              <div
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all
                  ${isCompleted ? `${levelColors[level]} text-white` : ""}
                  ${isCurrent ? `${levelColors[level]} text-white ring-4 ring-offset-2 ring-offset-background ring-primary/30` : ""}
                  ${!isCompleted && !isCurrent ? "bg-muted text-muted-foreground" : ""}
                  ${isTarget && !isCurrent ? "ring-2 ring-accent" : ""}
                `}
              >
                {level}
              </div>
              {index < levelOrder.length - 1 && (
                <div className={`h-1 w-full rounded ${isCompleted ? levelColors[level] : "bg-muted"}`} />
              )}
            </div>
          )
        })}
      </div>

      {/* XP Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Progress to {levelOrder[currentIndex + 1] || "Master"}</span>
          <span className="font-medium">
            {xpPoints} / {xpForNextLevel} XP
          </span>
        </div>
        <Progress value={progressPercent} className="h-2" />
      </div>
    </div>
  )
}
