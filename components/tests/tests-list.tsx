"use client"

import Link from "next/link"
import type { MockTest } from "@/lib/types"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Clock, FileCheck, Lock, CheckCircle, XCircle, ArrowRight } from "lucide-react"

interface TestsListProps {
  tests: MockTest[]
  resultsMap: Map<string, { score: number; percentage: number; passed: boolean }>
  currentLevel: string
  isPremium: boolean
}

const typeColors: Record<string, string> = {
  reading: "bg-blue-100 text-blue-700",
  writing: "bg-purple-100 text-purple-700",
  listening: "bg-amber-100 text-amber-700",
  speaking: "bg-emerald-100 text-emerald-700",
  full: "bg-rose-100 text-rose-700",
}

export function TestsList({ tests, resultsMap, currentLevel, isPremium }: TestsListProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tests.map((test) => {
        const result = resultsMap.get(test.id)
        const isLocked = test.is_premium && !isPremium

        return (
          <Card key={test.id} className={isLocked ? "opacity-70" : ""}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <Badge variant="outline">{test.cefr_level}</Badge>
                <Badge className={typeColors[test.test_type]}>{test.test_type}</Badge>
              </div>

              <h3 className="font-semibold text-foreground mb-1">{test.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{test.description}</p>

              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {test.duration_minutes} min
                </span>
                <span className="flex items-center gap-1">
                  <FileCheck className="h-4 w-4" />
                  {test.total_questions} questions
                </span>
              </div>

              {result && (
                <div className="mb-4 p-3 rounded-lg bg-muted">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Last attempt</span>
                    <div className="flex items-center gap-1">
                      {result.passed ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-600" />
                      )}
                      <span className={`text-sm font-bold ${result.passed ? "text-green-600" : "text-red-600"}`}>
                        {result.percentage}%
                      </span>
                    </div>
                  </div>
                  <Progress value={result.percentage} className="h-2" />
                </div>
              )}

              <Button className="w-full" variant={isLocked ? "outline" : "default"} disabled={isLocked} asChild>
                {isLocked ? (
                  <span className="flex items-center gap-2">
                    <Lock className="h-4 w-4" />
                    Premium Only
                  </span>
                ) : (
                  <Link href={`/dashboard/tests/${test.id}`}>
                    {result ? "Retake Test" : "Start Test"}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                )}
              </Button>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
