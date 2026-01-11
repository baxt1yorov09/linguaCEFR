"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Loader2, Save, Moon, Sun, Monitor, Eye, EyeOff, Users } from "lucide-react"
import { useTheme } from "@/components/theme-provider"

const cefrLevels = ["A1", "A2", "B1", "B2", "C1", "C2"]

export default function SettingsPage() {
  const { theme, setTheme, reducedMotion, setReducedMotion } = useTheme()
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [profile, setProfile] = useState({
    full_name: "",
    current_level: "A1",
    target_level: "B2",
    native_language: "",
  })
  const [settings, setSettings] = useState({
    notification_email: true,
    notification_push: true,
    profile_visibility: "friends" as "public" | "friends" | "private",
    show_on_leaderboard: true,
  })

  useEffect(() => {
    const loadData = async () => {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (user) {
        const [profileResult, settingsResult] = await Promise.all([
          supabase.from("profiles").select("*").eq("id", user.id).single(),
          supabase.from("user_settings").select("*").eq("user_id", user.id).single(),
        ])

        if (profileResult.data) {
          setProfile({
            full_name: profileResult.data.full_name || "",
            current_level: profileResult.data.current_level || "A1",
            target_level: profileResult.data.target_level || "B2",
            native_language: profileResult.data.native_language || "",
          })
        }

        if (settingsResult.data) {
          setSettings({
            notification_email: settingsResult.data.notification_email ?? true,
            notification_push: settingsResult.data.notification_push ?? true,
            profile_visibility: settingsResult.data.profile_visibility || "friends",
            show_on_leaderboard: settingsResult.data.show_on_leaderboard ?? true,
          })
        }
      }
      setIsLoading(false)
    }

    loadData()
  }, [])

  const handleSave = async () => {
    setIsSaving(true)
    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (user) {
      await Promise.all([
        supabase
          .from("profiles")
          .update({
            full_name: profile.full_name,
            current_level: profile.current_level,
            target_level: profile.target_level,
            native_language: profile.native_language,
            updated_at: new Date().toISOString(),
          })
          .eq("id", user.id),
        supabase
          .from("user_settings")
          .upsert({
            user_id: user.id,
            theme,
            reduced_motion: reducedMotion,
            notification_email: settings.notification_email,
            notification_push: settings.notification_push,
            profile_visibility: settings.profile_visibility,
            show_on_leaderboard: settings.show_on_leaderboard,
            updated_at: new Date().toISOString(),
          })
          .eq("user_id", user.id),
      ])
    }
    setIsSaving(false)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Manage your account and learning preferences.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Update your personal information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              value={profile.full_name}
              onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="language">Native Language</Label>
            <Input
              id="language"
              value={profile.native_language}
              onChange={(e) => setProfile({ ...profile, native_language: e.target.value })}
              placeholder="e.g., Spanish, French, Chinese"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Learning Level</CardTitle>
          <CardDescription>Set your current and target CEFR levels</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Current Level</Label>
              <Select
                value={profile.current_level}
                onValueChange={(value) => setProfile({ ...profile, current_level: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {cefrLevels.map((level) => (
                    <SelectItem key={level} value={level}>
                      {level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Target Level</Label>
              <Select
                value={profile.target_level}
                onValueChange={(value) => setProfile({ ...profile, target_level: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {cefrLevels.map((level) => (
                    <SelectItem key={level} value={level}>
                      {level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>Customize how the app looks and feels</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label>Theme</Label>
            <div className="flex gap-2">
              <Button
                variant={theme === "light" ? "default" : "outline"}
                size="sm"
                onClick={() => setTheme("light")}
                className="flex-1"
              >
                <Sun className="h-4 w-4 mr-2" />
                Light
              </Button>
              <Button
                variant={theme === "dark" ? "default" : "outline"}
                size="sm"
                onClick={() => setTheme("dark")}
                className="flex-1"
              >
                <Moon className="h-4 w-4 mr-2" />
                Dark
              </Button>
              <Button
                variant={theme === "system" ? "default" : "outline"}
                size="sm"
                onClick={() => setTheme("system")}
                className="flex-1"
              >
                <Monitor className="h-4 w-4 mr-2" />
                System
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Reduce Motion</p>
              <p className="text-sm text-muted-foreground">Minimize animations throughout the app</p>
            </div>
            <Switch checked={reducedMotion} onCheckedChange={setReducedMotion} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Privacy</CardTitle>
          <CardDescription>Control who can see your profile and progress</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label>Profile Visibility</Label>
            <Select
              value={settings.profile_visibility}
              onValueChange={(value: "public" | "friends" | "private") =>
                setSettings({ ...settings, profile_visibility: value })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="public">
                  <div className="flex items-center gap-2">
                    <Eye className="h-4 w-4" />
                    Public - Anyone can see your profile
                  </div>
                </SelectItem>
                <SelectItem value="friends">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    Friends Only - Only friends can see
                  </div>
                </SelectItem>
                <SelectItem value="private">
                  <div className="flex items-center gap-2">
                    <EyeOff className="h-4 w-4" />
                    Private - Only you can see
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Show on Leaderboard</p>
              <p className="text-sm text-muted-foreground">Allow your name to appear on public leaderboards</p>
            </div>
            <Switch
              checked={settings.show_on_leaderboard}
              onCheckedChange={(checked) => setSettings({ ...settings, show_on_leaderboard: checked })}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Manage how you receive updates</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Email Notifications</p>
              <p className="text-sm text-muted-foreground">Receive progress updates via email</p>
            </div>
            <Switch
              checked={settings.notification_email}
              onCheckedChange={(checked) => setSettings({ ...settings, notification_email: checked })}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Push Notifications</p>
              <p className="text-sm text-muted-foreground">Get reminded to maintain your streak</p>
            </div>
            <Switch
              checked={settings.notification_push}
              onCheckedChange={(checked) => setSettings({ ...settings, notification_push: checked })}
            />
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleSave} disabled={isSaving}>
        {isSaving ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Saving...
          </>
        ) : (
          <>
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </>
        )}
      </Button>
    </div>
  )
}
