"use client"

import { useEffect, useState } from "react"
import { TestsList } from "@/components/tests/tests-list"
import { TestsFilters } from "@/components/tests/tests-filters"
import { testsApi, usersApi } from "@/lib/api"
import { Loader2 } from "lucide-react"
import type { CEFRLevel } from "@/lib/types"

export default function TestsPage() {
  const [tests, setTests] = useState<any[]>([])
  const [results, setResults] = useState<any[]>([])
  const [currentLevel, setCurrentLevel] = useState<CEFRLevel>("A1")
  const [isPremium, setIsPremium] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true)
        const [profile, testsData, resultsData] = await Promise.all([
          usersApi.getMe(),
          testsApi.getTests(),
          testsApi.getMyResults(),
        ])
        const level = (profile.cefr_level as CEFRLevel) || "A1"
        setCurrentLevel(level)
        setIsPremium(profile.subscription_tier !== "free")
        setTests(testsData as any[])
        setResults(resultsData as any[])
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load tests")
        console.error("Tests error:", err)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  const resultsMap = new Map(results.map((r: any) => [r.test_id, r]))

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
        <h1 className="text-2xl font-bold text-foreground">Mock Tests</h1>
        <p className="text-muted-foreground">Practice with CEFR-style exams and track your progress.</p>
      </div>

      <TestsFilters currentLevel={currentLevel} />

      <TestsList
        tests={tests}
        resultsMap={resultsMap}
        currentLevel={currentLevel}
        isPremium={isPremium}
      />
    </div>
  )
}
