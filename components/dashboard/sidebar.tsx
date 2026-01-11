"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  MessageSquare,
  FileCheck,
  Film,
  Mic,
  Users,
  Settings,
  LogOut,
  Trophy,
  Flame,
  UserPlus,
  Medal,
  User,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { ThemeToggle } from "@/components/theme-toggle"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Vocabulary", href: "/dashboard/vocabulary", icon: BookOpen },
  { name: "AI Practice", href: "/dashboard/practice", icon: MessageSquare },
  { name: "Mock Tests", href: "/dashboard/tests", icon: FileCheck },
  { name: "Movies", href: "/dashboard/movies", icon: Film },
  { name: "Shadowing", href: "/dashboard/shadowing", icon: Mic },
  { name: "Teachers", href: "/dashboard/teachers", icon: Users },
  { name: "Friends", href: "/dashboard/friends", icon: UserPlus },
  { name: "Leaderboard", href: "/dashboard/leaderboard", icon: Medal },
  { name: "Achievements", href: "/dashboard/achievements", icon: Trophy },
  // { name: "Profile", href: "/dashboard/profile", icon: User},
]

interface SidebarProps {
  streak?: number
  xp?: number
}

export function Sidebar({ streak = 0, xp = 0 }: SidebarProps) {
  const pathname = usePathname()
  const router = useRouter()

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 border-r border-border bg-sidebar">
      <div className="flex h-16 items-center justify-between px-6 border-b border-sidebar-border">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-primary">
            <GraduationCap className="h-5 w-5 text-sidebar-primary-foreground" />
          </div>
          <span className="text-lg font-bold text-sidebar-foreground">LinguaCEFR</span>
        </Link>
        <ThemeToggle />
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        {/* Stats Bar */}
        <div className="flex items-center gap-4 rounded-lg bg-sidebar-accent p-3 mb-4">
          <div className="flex items-center gap-1.5">
            <Flame className="h-4 w-4 text-orange-500" />
            <span className="text-sm font-medium text-sidebar-foreground">{streak} day streak</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Trophy className="h-4 w-4 text-amber-500" />
            <span className="text-sm font-medium text-sidebar-foreground">{xp} XP</span>
          </div>
        </div>

        <nav className="flex flex-1 flex-col gap-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="border-t border-sidebar-border pt-4 space-y-1">
          <Link
            href="/dashboard/settings"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent"
          >
            <Settings className="h-5 w-5" />
            Settings
          </Link>
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 px-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            onClick={handleSignOut}
          >
            <LogOut className="h-5 w-5" />
            Sign Out
          </Button>
        </div>
      </div>
    </aside>
  )
}
