"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Trophy, Flame, Check } from "lucide-react"
import type { LeaderboardEntry, CEFRLevel } from "@/lib/types"

const levelColors: Record<CEFRLevel, string> = {
  A1: "bg-cefr-a1 text-white",
  A2: "bg-cefr-a2 text-white",
  B1: "bg-cefr-b1 text-white",
  B2: "bg-cefr-b2 text-white",
  C1: "bg-cefr-c1 text-white",
  C2: "bg-cefr-c2 text-white",
}

interface LeaderboardTableProps {
  data: LeaderboardEntry[]
}

export function LeaderboardTable({ data }: LeaderboardTableProps) {
  const [filter, setFilter] = useState<"all" | "friends">("all")

  const filteredData = filter === "friends" ? data.filter((u) => u.is_friend || u.is_current_user) : data

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Button variant={filter === "all" ? "default" : "outline"} size="sm" onClick={() => setFilter("all")}>
          All Users
        </Button>
        <Button variant={filter === "friends" ? "default" : "outline"} size="sm" onClick={() => setFilter("friends")}>
          Friends Only
        </Button>
      </div>

      <div className="rounded-lg border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">Rank</TableHead>
              <TableHead>User</TableHead>
              <TableHead className="hidden sm:table-cell">Level</TableHead>
              <TableHead className="text-right">XP</TableHead>
              <TableHead className="hidden md:table-cell text-right">Streak</TableHead>
              <TableHead className="hidden lg:table-cell text-right">Achievements</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.slice(3).map((entry) => (
              <TableRow key={entry.user_id} className={entry.is_current_user ? "bg-primary/5" : ""}>
                <TableCell className="font-medium">#{entry.rank}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={entry.avatar_url || undefined} />
                      <AvatarFallback className="bg-primary/10 text-primary text-xs">
                        {entry.full_name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex items-center gap-2">
                      <span className="font-medium truncate max-w-32">{entry.full_name}</span>
                      {entry.is_friend && <Check className="h-4 w-4 text-primary" />}
                      {entry.is_current_user && (
                        <Badge variant="secondary" className="text-xs">
                          You
                        </Badge>
                      )}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  <Badge className={levelColors[entry.current_level as CEFRLevel]}>{entry.current_level}</Badge>
                </TableCell>
                <TableCell className="text-right font-semibold">{entry.xp_points.toLocaleString()}</TableCell>
                <TableCell className="hidden md:table-cell text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Flame className="h-4 w-4 text-orange-500" />
                    {entry.streak_days}
                  </div>
                </TableCell>
                <TableCell className="hidden lg:table-cell text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Trophy className="h-4 w-4 text-amber-500" />
                    {entry.achievements_count}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {filteredData.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            {filter === "friends" ? "No friends on the leaderboard yet." : "No users found."}
          </p>
        </div>
      )}
    </div>
  )
}
