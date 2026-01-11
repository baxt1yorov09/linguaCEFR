"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { UserPlus, Search, Loader2 } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import type { CEFRLevel } from "@/lib/types"

const levelColors: Record<CEFRLevel, string> = {
  A1: "bg-cefr-a1 text-white",
  A2: "bg-cefr-a2 text-white",
  B1: "bg-cefr-b1 text-white",
  B2: "bg-cefr-b2 text-white",
  C1: "bg-cefr-c1 text-white",
  C2: "bg-cefr-c2 text-white",
}

export function AddFriend() {
  const [open, setOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [searching, setSearching] = useState(false)
  const [sending, setSending] = useState<string | null>(null)
  const router = useRouter()

  const handleSearch = async () => {
    if (!searchQuery.trim()) return
    setSearching(true)

    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    const { data } = await supabase
      .from("profiles")
      .select("*")
      .ilike("full_name", `%${searchQuery}%`)
      .neq("id", user?.id)
      .limit(10)

    setSearchResults(data || [])
    setSearching(false)
  }

  const handleSendRequest = async (friendId: string) => {
    setSending(friendId)
    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    // Check if friendship already exists
    const { data: existing } = await supabase
      .from("friendships")
      .select("*")
      .or(`and(user_id.eq.${user?.id},friend_id.eq.${friendId}),and(user_id.eq.${friendId},friend_id.eq.${user?.id})`)
      .single()

    if (!existing) {
      await supabase.from("friendships").insert({
        user_id: user?.id,
        friend_id: friendId,
        status: "pending",
      })
    }

    setSending(null)
    setOpen(false)
    router.refresh()
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <UserPlus className="h-4 w-4 mr-2" />
          Add Friend
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add a Friend</DialogTitle>
          <DialogDescription>Search for other learners by their name.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="flex gap-2">
            <div className="flex-1">
              <Label htmlFor="search" className="sr-only">
                Search
              </Label>
              <Input
                id="search"
                placeholder="Search by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
            </div>
            <Button onClick={handleSearch} disabled={searching}>
              {searching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            </Button>
          </div>

          {searchResults.length > 0 && (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {searchResults.map((user) => (
                <div key={user.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user.avatar_url || undefined} />
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {user.full_name?.charAt(0) || "?"}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{user.full_name || "Anonymous"}</p>
                      <Badge className={`${levelColors[user.current_level as CEFRLevel]} text-xs`}>
                        {user.current_level}
                      </Badge>
                    </div>
                  </div>
                  <Button size="sm" onClick={() => handleSendRequest(user.id)} disabled={sending === user.id}>
                    {sending === user.id ? <Loader2 className="h-4 w-4 animate-spin" /> : "Add"}
                  </Button>
                </div>
              ))}
            </div>
          )}

          {searchResults.length === 0 && searchQuery && !searching && (
            <p className="text-center text-sm text-muted-foreground py-4">No users found.</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
