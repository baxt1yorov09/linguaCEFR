"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search } from "lucide-react"
import type { CEFRLevel } from "@/lib/types"

const levels: CEFRLevel[] = ["A1", "A2", "B1", "B2", "C1", "C2"]

interface VocabularyFiltersProps {
  currentLevel: CEFRLevel
  onLevelChange?: (level: CEFRLevel) => void
}

export function VocabularyFilters({ currentLevel, onLevelChange }: VocabularyFiltersProps) {
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel>(currentLevel)
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleLevelChange = (level: string) => {
    const cefrLevel = level as CEFRLevel
    setSelectedLevel(cefrLevel)
    if (onLevelChange) {
      onLevelChange(cefrLevel)
    } else {
      const params = new URLSearchParams(searchParams.toString())
      params.set("level", level)
      router.push(`/dashboard/vocabulary?${params.toString()}`)
    }
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search words or phrases..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <Tabs value={selectedLevel} onValueChange={handleLevelChange}>
        <TabsList>
          {levels.map((level) => (
            <TabsTrigger key={level} value={level} className="px-4">
              {level}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  )
}
