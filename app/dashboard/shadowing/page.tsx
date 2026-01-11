import { createClient } from "@/lib/supabase/server"
import { ShadowingExercises } from "@/components/shadowing/shadowing-exercises"

export default async function ShadowingPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: profile } = await supabase.from("profiles").select("current_level").eq("id", user?.id).single()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Shadowing Practice</h1>
        <p className="text-muted-foreground">
          Improve your pronunciation by listening and repeating after native speakers.
        </p>
      </div>

      <ShadowingExercises currentLevel={profile?.current_level || "A1"} />
    </div>
  )
}
