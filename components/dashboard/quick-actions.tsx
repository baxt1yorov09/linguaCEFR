import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageSquare, BookOpen, FileCheck, Mic, ArrowRight } from "lucide-react"

const actions = [
  {
    title: "AI Conversation",
    description: "Practice speaking with an AI tutor",
    href: "/dashboard/practice",
    icon: MessageSquare,
    color: "bg-emerald-500",
  },
  {
    title: "Learn Vocabulary",
    description: "Study words for your level",
    href: "/dashboard/vocabulary",
    icon: BookOpen,
    color: "bg-blue-500",
  },
  {
    title: "Take a Test",
    description: "Test your knowledge",
    href: "/dashboard/tests",
    icon: FileCheck,
    color: "bg-amber-500",
  },
  {
    title: "Shadowing",
    description: "Improve pronunciation",
    href: "/dashboard/shadowing",
    icon: Mic,
    color: "bg-purple-500",
  },
]

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Start</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 sm:grid-cols-2">
          {actions.map((action) => (
            <Link key={action.title} href={action.href}>
              <div className="group flex items-center gap-4 rounded-lg border border-border p-4 hover:bg-muted transition-colors">
                <div className={`${action.color} p-3 rounded-lg`}>
                  <action.icon className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{action.title}</h4>
                  <p className="text-sm text-muted-foreground">{action.description}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
