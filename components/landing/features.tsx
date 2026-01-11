import { MessageSquare, BookOpen, FileCheck, Film, Mic, Users, Brain, Trophy } from "lucide-react"

const features = [
  {
    name: "AI Conversation Practice",
    description:
      "Chat with intelligent AI tutors that adapt to your level, correct mistakes in real-time, and help you build confidence.",
    icon: MessageSquare,
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    name: "Vocabulary & Idioms Library",
    description:
      "Access thousands of words and phrases organized by CEFR level with spaced repetition for maximum retention.",
    icon: BookOpen,
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    name: "Mock Tests & Evaluation",
    description:
      "Take realistic CEFR-style exams with AI-powered scoring and detailed feedback on reading, writing, listening, and speaking.",
    icon: FileCheck,
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    name: "Movie-Based Learning",
    description:
      "Learn from real movie excerpts with interactive transcripts, vocabulary highlights, and cultural context.",
    icon: Film,
    color: "bg-rose-500/10 text-rose-600",
  },
  {
    name: "Shadowing Exercises",
    description: "Improve pronunciation by mimicking native speakers with real-time feedback and progress tracking.",
    icon: Mic,
    color: "bg-violet-500/10 text-violet-600",
  },
  {
    name: "Live Teacher Sessions",
    description: "Book video calls with certified CEFR instructors for personalized guidance and exam preparation.",
    icon: Users,
    color: "bg-cyan-500/10 text-cyan-600",
  },
  {
    name: "Adaptive Learning",
    description:
      "Our AI analyzes your strengths and weaknesses to create a personalized study plan that evolves with you.",
    icon: Brain,
    color: "bg-orange-500/10 text-orange-600",
  },
  {
    name: "Gamification & Rewards",
    description: "Earn XP, unlock achievements, maintain streaks, and compete on leaderboards to stay motivated.",
    icon: Trophy,
    color: "bg-pink-500/10 text-pink-600",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Everything You Need to Succeed
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            A complete toolkit for mastering English at every CEFR level, powered by cutting-edge AI technology.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="group relative rounded-2xl bg-card p-6 shadow-sm border border-border hover:shadow-md hover:border-primary/20 transition-all duration-300"
            >
              <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${feature.color}`}>
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">{feature.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
