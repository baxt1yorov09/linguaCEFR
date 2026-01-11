"use client"

import type { Teacher } from "@/lib/types"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, Globe, Award, Calendar } from "lucide-react"

interface TeachersListProps {
  teachers: Teacher[]
  currentLevel: string
}

export function TeachersList({ teachers, currentLevel }: TeachersListProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {teachers.map((teacher) => {
        const teachesCurrentLevel = teacher.cefr_levels_taught?.includes(currentLevel as any)

        return (
          <Card key={teacher.id}>
            <CardContent className="p-5">
              <div className="flex items-start gap-4 mb-4">
                <Avatar className="h-14 w-14">
                  <AvatarImage src={teacher.avatar_url || ""} alt={teacher.full_name} />
                  <AvatarFallback>
                    {teacher.full_name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground">{teacher.full_name}</h3>
                    {teacher.is_verified && <Award className="h-4 w-4 text-primary" />}
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="font-medium">{teacher.rating}</span>
                    <span className="text-muted-foreground">({teacher.total_reviews} reviews)</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{teacher.bio}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{teacher.languages?.join(", ")}</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {teacher.cefr_levels_taught?.map((level) => (
                    <Badge key={level} variant={level === currentLevel ? "default" : "outline"} className="text-xs">
                      {level}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div>
                  <span className="text-lg font-bold text-foreground">${teacher.hourly_rate}</span>
                  <span className="text-sm text-muted-foreground">/hour</span>
                </div>
                <Button size="sm">
                  <Calendar className="mr-2 h-4 w-4" />
                  Book
                </Button>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
