"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { AppleHeader } from "@/components/apple-header"
import { AppleFooter } from "@/components/apple-footer"
import { AppleLogo } from "@/components/apple-logo"
import { Spinner } from "@/components/ui/spinner"

export default function ProcessingPage() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to 3D secure page after 5 seconds
    const timer = setTimeout(() => {
      router.push("/secure")
    }, 5000)

    return () => clearTimeout(timer)
  }, [router])

  return (
    <div className="min-h-screen flex flex-col">
      <AppleHeader />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md mx-auto">
          <div className="flex flex-col items-center gap-8">
            <AppleLogo />
            <div className="text-center space-y-4">
              <h1 className="text-3xl font-semibold tracking-tight">Processing Payment</h1>
              <p className="text-muted-foreground text-sm">Please wait while we verify your information...</p>
              <div className="flex justify-center pt-4">
                <Spinner size="lg" />
              </div>
            </div>
          </div>
        </div>
      </main>
      <AppleFooter />
    </div>
  )
}
