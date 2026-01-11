"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function LeaderboardFilters() {
  return (
    <div className="flex flex-wrap gap-4">
      <Select defaultValue="all-time">
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Time period" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all-time">All Time</SelectItem>
          <SelectItem value="this-week">This Week</SelectItem>
          <SelectItem value="this-month">This Month</SelectItem>
        </SelectContent>
      </Select>

      <Select defaultValue="xp">
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="xp">XP Points</SelectItem>
          <SelectItem value="streak">Streak Days</SelectItem>
          <SelectItem value="achievements">Achievements</SelectItem>
        </SelectContent>
      </Select>

      <Select defaultValue="all">
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Level" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Levels</SelectItem>
          <SelectItem value="A1">A1</SelectItem>
          <SelectItem value="A2">A2</SelectItem>
          <SelectItem value="B1">B1</SelectItem>
          <SelectItem value="B2">B2</SelectItem>
          <SelectItem value="C1">C1</SelectItem>
          <SelectItem value="C2">C2</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
