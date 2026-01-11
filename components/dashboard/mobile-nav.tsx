"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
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
  Menu,
  X,
  Trophy,
  UserPlus,
  Medal,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { createClient } from "@/lib/supabase/client"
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
]

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  return (
    <div className="lg:hidden">
      <div className="flex items-center justify-between h-16 px-4 border-b border-border bg-background">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <GraduationCap className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold">LinguaCEFR</span>
        </Link>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 p-0">
              <div className="flex h-16 items-center justify-between px-4 border-b border-border">
                <span className="text-lg font-bold">Menu</span>
                <Button variant="ghost" size="icon" onClick={() => setOpen(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <nav className="flex flex-col gap-1 p-4">
                {navigation.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium",
                        isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                      )}
                    >
                      <item.icon className="h-5 w-5" />
                      {item.name}
                    </Link>
                  )
                })}
                <div className="border-t border-border mt-4 pt-4 space-y-1">
                  <Link
                    href="/dashboard/settings"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-muted"
                  >
                    <Settings className="h-5 w-5" />
                    Settings
                  </Link>
                  <Button variant="ghost" className="w-full justify-start gap-3 px-3" onClick={handleSignOut}>
                    <LogOut className="h-5 w-5" />
                    Sign Out
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  )
}
