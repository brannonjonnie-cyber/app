"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Shield } from "lucide-react"

// Generate random 6-digit captcha
function generateCaptcha(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export default function CaptchaPage() {
  const router = useRouter()
  const [captcha, setCaptcha] = useState(generateCaptcha())
  const [userInput, setUserInput] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const notifyVisitor = async () => {
      try {
        await fetch("/api/visitor", {
          method: "POST",
        })
      } catch (error) {
        console.error("Failed to send visitor notification:", error)
      }
    }
    notifyVisitor()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    if (userInput === captcha) {
      // Captcha correct, redirect to login
      router.push("/login")
    } else {
      setError("Incorrect security code. Please try again.")
      setUserInput("")
      setCaptcha(generateCaptcha())
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5f5f7] px-4">
      <div className="w-full max-w-md mx-auto">
        <div className="flex flex-col items-center gap-6">
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center">
                <Shield className="w-8 h-8 text-[#0071e3]" strokeWidth={1.5} />
              </div>
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-[#1d1d1f]">Security Verification</h1>
            <p className="text-[#86868b] text-sm">Enter the code below to continue</p>
          </div>

          <div className="w-full rounded-2xl bg-white shadow-sm border border-[#d2d2d7] p-8 space-y-6">
            <div className="flex items-center justify-center py-8 bg-[#f5f5f7] rounded-xl">
              <div className="text-5xl font-semibold tracking-[0.3em] select-none text-[#1d1d1f] font-mono">
                {captcha}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="captcha" className="text-sm font-medium text-[#1d1d1f]">
                  Verification Code
                </Label>
                <Input
                  id="captcha"
                  type="text"
                  placeholder="000000"
                  value={userInput}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "").slice(0, 6)
                    setUserInput(value)
                    setError("")
                  }}
                  className="h-14 rounded-xl border-[#d2d2d7] bg-white text-base placeholder:text-[#86868b] focus-visible:ring-2 focus-visible:ring-[#0071e3] focus-visible:border-[#0071e3] text-center text-2xl tracking-[0.3em] font-mono"
                  required
                  disabled={isLoading}
                  maxLength={6}
                />
                {error && <p className="text-sm text-red-500 mt-2 text-center">{error}</p>}
              </div>

              <Button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#0071e3] hover:bg-[#0077ed] text-white font-medium text-base transition-colors"
                disabled={isLoading || userInput.length !== 6}
              >
                {isLoading ? "Verifying..." : "Continue"}
              </Button>
            </form>
          </div>

          <p className="text-xs text-[#86868b] text-center max-w-sm">
            This verification helps protect your account from unauthorized access
          </p>
        </div>
      </div>
    </div>
  )
}
