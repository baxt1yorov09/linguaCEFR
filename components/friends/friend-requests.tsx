"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Check, X, Clock } from "lucide-react"
import type { CEFRLevel } from "@/lib/types"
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

interface FriendRequestsProps {
  requests: any[]
  type: "received" | "sent"
}

export function FriendRequests({ requests, type }: FriendRequestsProps) {
  const router = useRouter()

  const handleAccept = async (requestId: string) => {
    const supabase = createClient()
    await supabase
      .from("friendships")
      .update({ status: "accepted", accepted_at: new Date().toISOString() })
      .eq("id", requestId)
    router.refresh()
  }

  const handleReject = async (requestId: string) => {
    const supabase = createClient()
    await supabase.from("friendships").delete().eq("id", requestId)
    router.refresh()
  }

  const handleCancel = async (requestId: string) => {
    const supabase = createClient()
    await supabase.from("friendships").delete().eq("id", requestId)
    router.refresh()
  }

  if (requests.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">
          {type === "received" ? "No pending friend requests." : "No sent requests."}
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {requests.map((request) => {
        const profile = type === "received" ? request.requester : request.friend
        return (
          <Card key={request.id}>
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={profile?.avatar_url || undefined} />
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {profile?.full_name?.charAt(0) || "?"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground truncate">{profile?.full_name || "Anonymous"}</h3>
                  <Badge className={levelColors[(profile?.current_level || "A1") as CEFRLevel]}>
                    {profile?.current_level || "A1"}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
                {type === "received" ? (
                  <>
                    <Button size="sm" className="flex-1" onClick={() => handleAccept(request.id)}>
                      <Check className="h-4 w-4 mr-2" />
                      Accept
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 bg-transparent"
                      onClick={() => handleReject(request.id)}
                    >
                      <X className="h-4 w-4 mr-2" />
                      Decline
                    </Button>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground flex-1">
                      <Clock className="h-4 w-4" />
                      Pending...
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => handleCancel(request.id)}>
                      Cancel
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
