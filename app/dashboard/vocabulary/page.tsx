"use client"

import { useEffect, useState } from "react"
import { VocabularyList } from "@/components/vocabulary/vocabulary-list"
import { VocabularyFilters } from "@/components/vocabulary/vocabulary-filters"
import { vocabularyApi, usersApi } from "@/lib/api"
import { Loader2 } from "lucide-react"
import type { CEFRLevel } from "@/lib/types"

export default function VocabularyPage() {
  const [vocabulary, setVocabulary] = useState<any[]>([])
  const [idioms, setIdioms] = useState<any[]>([])
  const [currentLevel, setCurrentLevel] = useState<CEFRLevel>("A1")
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true)
        const profile = await usersApi.getMe()
        const level = (profile.cefr_level as CEFRLevel) || "A1"
        setCurrentLevel(level)

        const [vocabData, idiomsData] = await Promise.all([
          vocabularyApi.getVocabulary(level),
          vocabularyApi.getIdioms(level),
        ])
        setVocabulary(vocabData as any[])
        setIdioms(idiomsData as any[])
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load vocabulary")
        console.error("Vocabulary error:", err)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  const handleLevelChange = (level: CEFRLevel) => {
    setIsLoading(true)
    setCurrentLevel(level)
    Promise.all([
      vocabularyApi.getVocabulary(level),
      vocabularyApi.getIdioms(level),
    ]).then(([vocabData, idiomsData]) => {
      setVocabulary(vocabData as any[])
      setIdioms(idiomsData as any[])
    }).catch(err => {
      setError(err instanceof Error ? err.message : "Failed to load vocabulary")
    }).finally(() => {
      setIsLoading(false)
    })
  }

  if (isLoading && vocabulary.length === 0) {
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
        <h1 className="text-2xl font-bold text-foreground">Vocabulary & Idioms</h1>
        <p className="text-muted-foreground">Build your word power with curated vocabulary for your level.</p>
      </div>

      <VocabularyFilters currentLevel={currentLevel} onLevelChange={handleLevelChange} />

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
        </div>
      ) : (
        <VocabularyList vocabulary={vocabulary} idioms={idioms} />
      )}
    </div>
  )
}
