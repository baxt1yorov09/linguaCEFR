import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Sparkles, Globe, Award, TrendingUp } from "lucide-react"

const levels = ["A1", "A2", "B1", "B2", "C1", "C2"]

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-32">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="secondary" className="mb-6 px-4 py-1.5">
            <Sparkles className="mr-1.5 h-3.5 w-3.5" />
            AI-Powered Language Learning
          </Badge>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
            Master English with <span className="text-primary">Intelligent</span> CEFR Preparation
          </h1>

          <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto text-pretty">
            From A1 to C2, practice with AI tutors, take mock exams, learn from movies, and connect with certified
            teachers. Your complete path to English fluency.
          </p>

          {/* CEFR Levels */}
          <div className="mt-8 flex justify-center gap-2 flex-wrap">
            {levels.map((level, index) => (
              <div
                key={level}
                className="flex h-10 w-10 items-center justify-center rounded-lg font-semibold text-sm transition-transform hover:scale-110"
                style={{
                  backgroundColor: `hsl(${160 + index * 30}, 70%, ${85 - index * 5}%)`,
                  color: `hsl(${160 + index * 30}, 70%, ${25}%)`,
                }}
              >
                {level}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="px-8">
              <Link href="/auth/sign-up">
                Start Learning Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#features">Explore Features</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-border pt-10">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1.5 text-primary">
                <Globe className="h-5 w-5" />
                <span className="text-2xl font-bold">50K+</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">Active Learners</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1.5 text-primary">
                <Award className="h-5 w-5" />
                <span className="text-2xl font-bold">95%</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">Pass Rate</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1.5 text-primary">
                <TrendingUp className="h-5 w-5" />
                <span className="text-2xl font-bold">2x</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">Faster Progress</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
