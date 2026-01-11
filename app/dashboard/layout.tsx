"use client"

import type React from "react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { getToken } from "@/lib/api"
import { Sidebar } from "@/components/dashboard/sidebar"
import { MobileNav } from "@/components/dashboard/mobile-nav"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const token = getToken()

  useEffect(() => {
    if (!token) {
      router.push("/auth/login")
    }
  }, [token, router])

  if (!token) {
    return null // or a loading spinner
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar streak={0} xp={0} />
      <MobileNav />
      <main className="lg:pl-64">
        <div className="p-4 lg:p-8">{children}</div>
      </main>
    </div>
  )
}
