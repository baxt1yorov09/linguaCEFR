import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"

const tiers = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for trying out the platform",
    features: [
      "Access to A1-A2 vocabulary",
      "5 AI conversations per day",
      "2 mock tests per month",
      "Basic progress tracking",
      "Community forum access",
    ],
    cta: "Get Started",
    href: "/auth/sign-up",
    featured: false,
  },
  {
    name: "Premium",
    price: "$19",
    period: "/month",
    description: "Best for serious learners",
    features: [
      "All vocabulary levels (A1-C2)",
      "Unlimited AI conversations",
      "Unlimited mock tests",
      "Advanced AI feedback",
      "Movie-based learning",
      "Shadowing exercises",
      "Priority support",
    ],
    cta: "Start Premium",
    href: "/auth/sign-up?plan=premium",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For schools and organizations",
    features: [
      "Everything in Premium",
      "Live teacher sessions",
      "Custom content creation",
      "Admin dashboard",
      "Progress reports",
      "API access",
      "Dedicated support",
    ],
    cta: "Contact Sales",
    href: "/contact",
    featured: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Choose the plan that fits your learning goals. Upgrade or downgrade anytime.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-2xl bg-card p-8 shadow-sm border ${
                tier.featured ? "border-primary shadow-lg scale-105" : "border-border"
              }`}
            >
              {tier.featured && <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Most Popular</Badge>}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-foreground">{tier.name}</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-foreground">{tier.price}</span>
                  {tier.period && <span className="text-muted-foreground">{tier.period}</span>}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{tier.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button className="w-full" variant={tier.featured ? "default" : "outline"} asChild>
                <Link href={tier.href}>{tier.cta}</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
