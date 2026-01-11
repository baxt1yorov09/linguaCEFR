"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Pause, RotateCcw, Mic, Volume2 } from "lucide-react"

const levels = ["A1", "A2", "B1", "B2", "C1", "C2"]

// Sample exercises (would come from database in real app)
const sampleExercises = [
  {
    id: "1",
    title: "Daily Greetings",
    transcript: "Good morning! How are you today? I hope you're having a wonderful day.",
    level: "A1",
    duration: 8,
  },
  {
    id: "2",
    title: "At the Restaurant",
    transcript: "Could I please have the menu? I'd like to order the soup of the day.",
    level: "A2",
    duration: 10,
  },
  {
    id: "3",
    title: "Job Interview",
    transcript: "I believe my experience in project management makes me an excellent candidate for this position.",
    level: "B1",
    duration: 12,
  },
  {
    id: "4",
    title: "Business Presentation",
    transcript:
      "The data clearly demonstrates a significant upward trend in customer satisfaction over the past quarter.",
    level: "B2",
    duration: 15,
  },
]

interface ShadowingExercisesProps {
  currentLevel: string
}

export function ShadowingExercises({ currentLevel }: ShadowingExercisesProps) {
  const [selectedLevel, setSelectedLevel] = useState(currentLevel)
  const [activeExercise, setActiveExercise] = useState<string | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isRecording, setIsRecording] = useState(false)

  const filteredExercises = sampleExercises.filter((ex) => ex.level === selectedLevel)

  return (
    <div className="space-y-6">
      <Tabs value={selectedLevel} onValueChange={setSelectedLevel}>
        <TabsList>
          {levels.map((level) => (
            <TabsTrigger key={level} value={level}>
              {level}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="grid gap-4 md:grid-cols-2">
        {filteredExercises.length === 0 ? (
          <Card className="md:col-span-2">
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No shadowing exercises available for {selectedLevel} level yet.</p>
            </CardContent>
          </Card>
        ) : (
          filteredExercises.map((exercise) => (
            <Card key={exercise.id} className={activeExercise === exercise.id ? "ring-2 ring-primary" : ""}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{exercise.title}</CardTitle>
                  <Badge variant="outline">{exercise.duration}s</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-lg bg-muted">
                  <p className="text-sm text-foreground leading-relaxed">{exercise.transcript}</p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => {
                      setActiveExercise(exercise.id)
                      setIsPlaying(!isPlaying)
                    }}
                  >
                    {isPlaying && activeExercise === exercise.id ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </Button>
                  <Button variant="outline" size="icon">
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Volume2 className="h-4 w-4" />
                  </Button>
                  <div className="flex-1" />
                  <Button
                    variant={isRecording && activeExercise === exercise.id ? "destructive" : "default"}
                    onClick={() => {
                      setActiveExercise(exercise.id)
                      setIsRecording(!isRecording)
                    }}
                  >
                    <Mic className="mr-2 h-4 w-4" />
                    {isRecording && activeExercise === exercise.id ? "Stop" : "Record"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>How Shadowing Works</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
            <li>Listen to the audio clip carefully</li>
            <li>Play it again and try to speak along with the recording</li>
            <li>Record yourself saying the same phrase</li>
            <li>Compare your recording with the original</li>
            <li>Repeat until your pronunciation matches closely</li>
          </ol>
        </CardContent>
      </Card>
    </div>
  )
}
