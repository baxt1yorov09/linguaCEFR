"use client"

import { useEffect, useState } from "react"
import { FriendsList } from "@/components/friends/friends-list"
import { FriendRequests } from "@/components/friends/friend-requests"
import { AddFriend } from "@/components/friends/add-friend"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { friendsApi } from "@/lib/api"
import { Loader2 } from "lucide-react"

export default function FriendsPage() {
  const [friends, setFriends] = useState<any[]>([])
  const [requests, setRequests] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true)
        const [friendsData, requestsData] = await Promise.all([
          friendsApi.getFriends(),
          friendsApi.getRequests(),
        ])
        setFriends(friendsData as any[])
        setRequests(requestsData as any[])
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load friends")
        console.error("Friends error:", err)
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

  const friendsList = friends.map((f: any) => ({
    id: f.id,
    profile: f.friend,
    status: f.status,
    is_requester: f.user_id !== f.friend_id,
  }))

  const pendingWithProfiles = requests.map((r: any) => ({
    ...r,
    requester: r.friend,
  }))

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Friends</h1>
          <p className="text-muted-foreground">Connect with other learners and track their progress.</p>
        </div>
        <AddFriend />
      </div>

      <Tabs defaultValue="friends" className="w-full">
        <TabsList>
          <TabsTrigger value="friends">Friends ({friendsList.length})</TabsTrigger>
          <TabsTrigger value="requests">Requests ({pendingWithProfiles.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="friends" className="mt-6">
          <FriendsList friends={friendsList} currentUserId={""} />
        </TabsContent>
        <TabsContent value="requests" className="mt-6">
          <FriendRequests requests={pendingWithProfiles} type="received" />
        </TabsContent>
      </Tabs>
    </div>
  )
}
