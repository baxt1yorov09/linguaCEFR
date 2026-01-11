"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search } from "lucide-react"

const specializations = [
  { value: "all", label: "All Specializations" },
  { value: "exam", label: "Exam Preparation" },
  { value: "business", label: "Business English" },
  { value: "conversation", label: "Conversation" },
  { value: "pronunciation", label: "Pronunciation" },
  { value: "grammar", label: "Grammar" },
]

export function TeachersFilters() {
  const [searchQuery, setSearchQuery] = useState("")
  const [specialization, setSpecialization] = useState("all")

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search teachers..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      <Select value={specialization} onValueChange={setSpecialization}>
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Specialization" />
        </SelectTrigger>
        <SelectContent>
          {specializations.map((spec) => (
            <SelectItem key={spec.value} value={spec.value}>
              {spec.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
