import { Badge } from "@/components/ui/badge"
import { CheckCircle } from "lucide-react"

const levels = [
  {
    level: "A1",
    name: "Beginner",
    description: "Can understand and use familiar everyday expressions.",
    skills: ["Basic greetings", "Simple questions", "Personal information"],
    color: "bg-green-100 text-green-800 border-green-200",
  },
  {
    level: "A2",
    name: "Elementary",
    description: "Can communicate in routine tasks on familiar topics.",
    skills: ["Daily routines", "Shopping", "Directions"],
    color: "bg-teal-100 text-teal-800 border-teal-200",
  },
  {
    level: "B1",
    name: "Intermediate",
    description: "Can deal with most travel situations and describe experiences.",
    skills: ["Travel planning", "Opinions", "Future plans"],
    color: "bg-blue-100 text-blue-800 border-blue-200",
  },
  {
    level: "B2",
    name: "Upper Intermediate",
    description: "Can interact fluently with native speakers without strain.",
    skills: ["Complex arguments", "News topics", "Professional contexts"],
    color: "bg-indigo-100 text-indigo-800 border-indigo-200",
  },
  {
    level: "C1",
    name: "Advanced",
    description: "Can use language flexibly for social, academic, and professional purposes.",
    skills: ["Implicit meanings", "Academic writing", "Negotiations"],
    color: "bg-purple-100 text-purple-800 border-purple-200",
  },
  {
    level: "C2",
    name: "Proficiency",
    description: "Can understand virtually everything heard or read with ease.",
    skills: ["Nuanced expression", "Complex texts", "Native-like fluency"],
    color: "bg-rose-100 text-rose-800 border-rose-200",
  },
]

export function CEFRLevels() {
  return (
    <section className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4">
            CEFR Framework
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Your Path from Beginner to Mastery
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            The Common European Framework of Reference provides a clear progression through six levels of language
            proficiency.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {levels.map((item) => (
            <div
              key={item.level}
              className="relative rounded-2xl bg-card p-6 shadow-sm border border-border hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3 mb-4">
                <Badge className={item.color} variant="outline">
                  {item.level}
                </Badge>
                <span className="font-semibold text-foreground">{item.name}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
              <ul className="space-y-2">
                {item.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
