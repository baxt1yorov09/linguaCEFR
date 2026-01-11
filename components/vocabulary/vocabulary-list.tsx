"use client"

import { useState } from "react"
import type { Vocabulary, Idiom } from "@/lib/types"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Volume2, BookmarkPlus, Check, ChevronDown, ChevronUp } from "lucide-react"

interface VocabularyListProps {
  vocabulary: Vocabulary[]
  idioms: Idiom[]
}

export function VocabularyList({ vocabulary, idioms }: VocabularyListProps) {
  const [expandedWord, setExpandedWord] = useState<string | null>(null)
  const [savedWords, setSavedWords] = useState<Set<string>>(new Set())

  const toggleSaved = (id: string) => {
    const newSaved = new Set(savedWords)
    if (newSaved.has(id)) {
      newSaved.delete(id)
    } else {
      newSaved.add(id)
    }
    setSavedWords(newSaved)
  }

  return (
    <Tabs defaultValue="vocabulary" className="space-y-4">
      <TabsList>
        <TabsTrigger value="vocabulary">Vocabulary ({vocabulary.length})</TabsTrigger>
        <TabsTrigger value="idioms">Idioms & Phrases ({idioms.length})</TabsTrigger>
      </TabsList>

      <TabsContent value="vocabulary" className="space-y-3">
        {vocabulary.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No vocabulary found for this level.</p>
            </CardContent>
          </Card>
        ) : (
          vocabulary.map((word) => (
            <Card key={word.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div
                  className="flex items-center gap-4 p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => setExpandedWord(expandedWord === word.id ? null : word.id)}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-foreground">{word.word}</h3>
                      {word.part_of_speech && (
                        <Badge variant="outline" className="text-xs">
                          {word.part_of_speech}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{word.definition}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleSaved(word.id)
                      }}
                    >
                      {savedWords.has(word.id) ? (
                        <Check className="h-4 w-4 text-primary" />
                      ) : (
                        <BookmarkPlus className="h-4 w-4" />
                      )}
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Volume2 className="h-4 w-4" />
                    </Button>
                    {expandedWord === word.id ? (
                      <ChevronUp className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                </div>
                {expandedWord === word.id && (
                  <div className="px-4 pb-4 pt-0 border-t border-border bg-muted/30">
                    <div className="pt-4 space-y-3">
                      {word.example_sentence && (
                        <div>
                          <p className="text-xs font-medium text-muted-foreground mb-1">Example</p>
                          <p className="text-sm italic text-foreground">&quot;{word.example_sentence}&quot;</p>
                        </div>
                      )}
                      {word.pronunciation && (
                        <div>
                          <p className="text-xs font-medium text-muted-foreground mb-1">Pronunciation</p>
                          <p className="text-sm text-foreground">{word.pronunciation}</p>
                        </div>
                      )}
                      {word.category && (
                        <div>
                          <p className="text-xs font-medium text-muted-foreground mb-1">Category</p>
                          <Badge variant="secondary">{word.category}</Badge>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </TabsContent>

      <TabsContent value="idioms" className="space-y-3">
        {idioms.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No idioms found for this level.</p>
            </CardContent>
          </Card>
        ) : (
          idioms.map((idiom) => (
            <Card key={idiom.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div
                  className="flex items-center gap-4 p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => setExpandedWord(expandedWord === idiom.id ? null : idiom.id)}
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{idiom.phrase}</h3>
                    <p className="text-sm text-muted-foreground">{idiom.meaning}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleSaved(idiom.id)
                      }}
                    >
                      {savedWords.has(idiom.id) ? (
                        <Check className="h-4 w-4 text-primary" />
                      ) : (
                        <BookmarkPlus className="h-4 w-4" />
                      )}
                    </Button>
                    {expandedWord === idiom.id ? (
                      <ChevronUp className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                </div>
                {expandedWord === idiom.id && (
                  <div className="px-4 pb-4 pt-0 border-t border-border bg-muted/30">
                    <div className="pt-4 space-y-3">
                      {idiom.example_sentence && (
                        <div>
                          <p className="text-xs font-medium text-muted-foreground mb-1">Example</p>
                          <p className="text-sm italic text-foreground">&quot;{idiom.example_sentence}&quot;</p>
                        </div>
                      )}
                      {idiom.origin && (
                        <div>
                          <p className="text-xs font-medium text-muted-foreground mb-1">Origin</p>
                          <p className="text-sm text-foreground">{idiom.origin}</p>
                        </div>
                      )}
                      {idiom.category && (
                        <div>
                          <p className="text-xs font-medium text-muted-foreground mb-1">Category</p>
                          <Badge variant="secondary">{idiom.category}</Badge>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </TabsContent>
    </Tabs>
  )
}
