"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { authApi } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, CheckCircle, XCircle, Loader2 } from "lucide-react"
import Link from "next/link"

export default function VerifyPage() {
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading")
  const [message, setMessage] = useState("")
  const router = useRouter()
  const searchParams = useSearchParams()
  const token = searchParams.get("token")

  useEffect(() => {
    if (!token) {
      setStatus("error")
      setMessage("No verification token provided")
      return
    }

    const verifyEmail = async () => {
      try {
        const response = await authApi.verify(token)
        setStatus("success")
        setMessage((response as { message: string }).message)
        // Redirect to login after 3 seconds
        setTimeout(() => {
          router.push("/auth/login")
        }, 3000)
      } catch (error: unknown) {
        setStatus("error")
        setMessage(error instanceof Error ? error.message : "Verification failed")
      }
    }

    verifyEmail()
  }, [token, router])

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
              <GraduationCap className="h-7 w-7 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-foreground">LinguaCEFR</span>
          </Link>
        </div>

        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              {status === "loading" && <Loader2 className="h-8 w-8 text-primary animate-spin" />}
              {status === "success" && <CheckCircle className="h-8 w-8 text-green-600" />}
              {status === "error" && <XCircle className="h-8 w-8 text-red-600" />}
            </div>
            <CardTitle className="text-2xl">
              {status === "loading" && "Verifying Email"}
              {status === "success" && "Email Verified!"}
              {status === "error" && "Verification Failed"}
            </CardTitle>
            <CardDescription>
              {status === "loading" && "Please wait while we verify your email..."}
              {status === "success" && "Your email has been successfully verified."}
              {status === "error" && "There was a problem verifying your email."}
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-sm text-muted-foreground mb-6">{message}</p>
            {status === "success" && (
              <p className="text-sm text-muted-foreground mb-6">
                You will be redirected to the login page in a few seconds...
              </p>
            )}
            <div className="space-y-3">
              <Button asChild className="w-full">
                <Link href="/auth/login">
                  Continue to Sign In
                </Link>
              </Button>
              <Button variant="outline" asChild className="w-full bg-transparent">
                <Link href="/">Return to Home</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}