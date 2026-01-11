"use client"

import { useEffect, useState } from "react"
import { TeachersList } from "@/components/teachers/teachers-list"
import { TeachersFilters } from "@/components/teachers/teachers-filters"
import { teachersApi, usersApi } from "@/lib/api"
import { Loader2 } from "lucide-react"
import type { CEFRLevel, Teacher } from "@/lib/types"

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([])
  const [currentLevel, setCurrentLevel] = useState<CEFRLevel>("A1")
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true)
        const [profile, teachersData] = await Promise.all([
          usersApi.getMe(),
          teachersApi.getTeachers(),
        ])
        const level: CEFRLevel = profile.cefr_level || "A1"
        setCurrentLevel(level)
        setTeachers(teachersData)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load teachers")
        console.error("Teachers error:", err)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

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
        <h1 className="text-2xl font-bold text-foreground">Live Teachers</h1>
        <p className="text-muted-foreground">Book video sessions with certified CEFR instructors.</p>
      </div>

      <TeachersFilters />

      <TeachersList teachers={teachers} currentLevel={currentLevel} />
    </div>
  )
}
