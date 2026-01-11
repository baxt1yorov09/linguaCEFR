"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const levels = ["All", "A1", "A2", "B1", "B2", "C1", "C2"]
const types = [
  { value: "all", label: "All Types" },
  { value: "reading", label: "Reading" },
  { value: "writing", label: "Writing" },
  { value: "listening", label: "Listening" },
  { value: "speaking", label: "Speaking" },
  { value: "full", label: "Full Test" },
]

interface TestsFiltersProps {
  currentLevel: string
}

export function TestsFilters({ currentLevel }: TestsFiltersProps) {
  const [selectedLevel, setSelectedLevel] = useState("All")
  const [selectedType, setSelectedType] = useState("all")
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleFilterChange = (level: string, type: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (level !== "All") params.set("level", level)
    else params.delete("level")
    if (type !== "all") params.set("type", type)
    else params.delete("type")
    router.push(`/dashboard/tests?${params.toString()}`)
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <Tabs
        value={selectedLevel}
        onValueChange={(value) => {
          setSelectedLevel(value)
          handleFilterChange(value, selectedType)
        }}
      >
        <TabsList>
          {levels.map((level) => (
            <TabsTrigger key={level} value={level}>
              {level}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <Select
        value={selectedType}
        onValueChange={(value) => {
          setSelectedType(value)
          handleFilterChange(selectedLevel, value)
        }}
      >
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Test type" />
        </SelectTrigger>
        <SelectContent>
          {types.map((type) => (
            <SelectItem key={type.value} value={type.value}>
              {type.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
