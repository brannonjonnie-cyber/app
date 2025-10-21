"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function AppleHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="border-b border-border/40 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              <span className="sr-only">Apple</span>
            </Link>
            <nav className="hidden lg:flex items-center gap-6 text-xs">
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors">
                Store
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors">
                Mac
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors">
                iPad
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors">
                iPhone
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors">
                Watch
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors">
                Vision
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors">
                AirPods
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors">
                TV & Home
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors">
                Entertainment
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors">
                Accessories
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors">
                Support
              </Link>
            </nav>
          </div>

          <div className="hidden lg:flex items-center gap-4 text-xs">
            <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors">
              Sign In
            </Link>
            <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors">
              Create Your Apple Account
            </Link>
            <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors">
              FAQ
            </Link>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-foreground/80 hover:text-foreground transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-border/40">
            <div className="flex flex-col gap-3 text-sm">
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors py-2">
                Store
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors py-2">
                Mac
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors py-2">
                iPad
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors py-2">
                iPhone
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors py-2">
                Watch
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors py-2">
                Vision
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors py-2">
                AirPods
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors py-2">
                TV & Home
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors py-2">
                Entertainment
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors py-2">
                Accessories
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors py-2">
                Support
              </Link>
              <div className="border-t border-border/40 mt-2 pt-3 flex flex-col gap-3">
                <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors py-2">
                  Sign In
                </Link>
                <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors py-2">
                  Create Your Apple Account
                </Link>
                <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors py-2">
                  FAQ
                </Link>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
