"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Trophy, Flame, Target, MessageSquare, UserMinus } from "lucide-react"
import type { FriendWithProfile, CEFRLevel } from "@/lib/types"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

const levelColors: Record<CEFRLevel, string> = {
  A1: "bg-cefr-a1 text-white",
  A2: "bg-cefr-a2 text-white",
  B1: "bg-cefr-b1 text-white",
  B2: "bg-cefr-b2 text-white",
  C1: "bg-cefr-c1 text-white",
  C2: "bg-cefr-c2 text-white",
}

const levelProgress: Record<CEFRLevel, number> = {
  A1: 16,
  A2: 33,
  B1: 50,
  B2: 66,
  C1: 83,
  C2: 100,
}

interface FriendsListProps {
  friends: FriendWithProfile[]
  currentUserId: string
}

export function FriendsList({ friends, currentUserId }: FriendsListProps) {
  const router = useRouter()

  const handleRemoveFriend = async (friendshipId: string) => {
    const supabase = createClient()
    await supabase.from("friendships").delete().eq("id", friendshipId)
    router.refresh()
  }

  if (friends.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No friends yet. Start connecting with other learners!</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {friends.map((friend) => (
        <Card key={friend.id} className="overflow-hidden">
          <CardContent className="p-5">
            <div className="flex items-start gap-4">
              <Avatar className="h-14 w-14">
                <AvatarImage src={friend.profile.avatar_url || undefined} />
                <AvatarFallback className="bg-primary/10 text-primary text-lg">
                  {friend.profile.full_name?.charAt(0) || "?"}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground truncate">{friend.profile.full_name || "Anonymous"}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <Badge className={levelColors[friend.profile.current_level as CEFRLevel]}>
                    {friend.profile.current_level}
                  </Badge>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Target className="h-3 w-3" />
                    {friend.profile.target_level}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Progress to {friend.profile.target_level}</span>
                <span className="font-medium">{levelProgress[friend.profile.current_level as CEFRLevel]}%</span>
              </div>
              <Progress value={levelProgress[friend.profile.current_level as CEFRLevel]} className="h-2" />

              <div className="flex items-center gap-4 pt-2">
                <div className="flex items-center gap-1.5 text-sm">
                  <Flame className="h-4 w-4 text-orange-500" />
                  <span className="text-muted-foreground">{friend.profile.streak_days} days</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm">
                  <Trophy className="h-4 w-4 text-amber-500" />
                  <span className="text-muted-foreground">{friend.profile.xp_points} XP</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                <MessageSquare className="h-4 w-4 mr-2" />
                Message
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-destructive hover:text-destructive hover:bg-destructive/10"
                onClick={() => handleRemoveFriend(friend.id)}
              >
                <UserMinus className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
