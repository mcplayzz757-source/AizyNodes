"use client"

import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import CurrencyToggle from "./currency-toggle"
import Link from "next/link"
import Image from "next/image"
import { useAuth } from "@/lib/auth-context"
import { ExternalLink } from "lucide-react"

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const { user, logout, isAuthenticated } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-accent/20 shadow-lg shadow-accent/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-full border-2 border-primary/50 overflow-hidden bg-background/50 backdrop-blur-sm shadow-lg shadow-primary/30">
              <Image src="/images/aizynodes-20logo.webp" alt="AizyNodes Logo" fill className="object-cover p-1" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-pulse-slow">
              AizyNodes
            </h1>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("home")}
              className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:drop-shadow-[0_0_8px_rgba(138,98,255,0.8)]"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("paid-plans")}
              className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:drop-shadow-[0_0_8px_rgba(138,98,255,0.8)]"
            >
              Paid Plans
            </button>
            <button
              onClick={() => scrollToSection("invite-plans")}
              className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:drop-shadow-[0_0_8px_rgba(138,98,255,0.8)]"
            >
              Invite Plans
            </button>
            <button
              onClick={() => scrollToSection("payment-methods")}
              className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:drop-shadow-[0_0_8px_rgba(138,98,255,0.8)]"
            >
              Payment Methods
            </button>
            <a
              href="https://aizy.extremenodes.online/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-muted-foreground hover:text-accent transition-colors duration-300 hover:drop-shadow-[0_0_8px_rgba(138,98,255,0.8)]"
            >
              Panel
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <CurrencyToggle />

          {isAuthenticated ? (
            <div className="flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white rounded-full px-4 py-2 shadow-lg shadow-green-500/50 animate-pulse-glow">
              <span className="font-semibold">{user?.username}</span>
              <button onClick={logout} className="hover:text-red-200 transition-colors duration-300 font-medium">
                Logout
              </button>
            </div>
          ) : (
            <Button
              asChild
              size="sm"
              className="bg-green-600 hover:bg-green-500 text-white rounded-full shadow-lg shadow-green-500/50 animate-pulse-glow"
            >
              <Link href="/login">Login / Register</Link>
            </Button>
          )}
        </div>
      </div>
    </nav>
  )
}
