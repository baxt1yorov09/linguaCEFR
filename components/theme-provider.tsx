"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider, useTheme as useNextTheme } from "next-themes"

interface ThemeProviderProps {
  children: React.ReactNode
  defaultTheme?: string
  storageKey?: string
}

interface ThemeContextType {
  theme: string
  setTheme: (theme: string) => void
  reducedMotion: boolean
  setReducedMotion: (reduced: boolean) => void
}

const ThemeContext = React.createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children, defaultTheme = "system", storageKey = "theme" }: ThemeProviderProps) {
  const [reducedMotion, setReducedMotionState] = React.useState(false)

  React.useEffect(() => {
    const stored = localStorage.getItem("reduced-motion")
    if (stored === "true") {
      setReducedMotionState(true)
      document.documentElement.classList.add("reduce-motion")
    }
  }, [])

  const setReducedMotion = (reduced: boolean) => {
    setReducedMotionState(reduced)
    localStorage.setItem("reduced-motion", String(reduced))
    if (reduced) {
      document.documentElement.classList.add("reduce-motion")
    } else {
      document.documentElement.classList.remove("reduce-motion")
    }
  }

  return (
    <NextThemesProvider attribute="class" defaultTheme={defaultTheme} enableSystem storageKey={storageKey}>
      <ThemeContextInner reducedMotion={reducedMotion} setReducedMotion={setReducedMotion}>
        {children}
      </ThemeContextInner>
    </NextThemesProvider>
  )
}

function ThemeContextInner({
  children,
  reducedMotion,
  setReducedMotion,
}: {
  children: React.ReactNode
  reducedMotion: boolean
  setReducedMotion: (reduced: boolean) => void
}) {
  const { theme, setTheme } = useNextTheme()

  return (
    <ThemeContext.Provider value={{ theme: theme || "system", setTheme, reducedMotion, setReducedMotion }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = React.useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}
