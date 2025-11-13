"use client"

import { Button } from "@/components/ui/button"
import MinecraftParticles from "./minecraft-particles"

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-background via-card/20 to-background px-4 pt-20"
    >
      <MinecraftParticles />

      {/* Decorative glowing orbs */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-accent/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold text-pretty mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(138,98,255,0.6)]">
            AizyNodes — Ryzen 9 Powered Minecraft Hosting
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty drop-shadow-[0_0_10px_rgba(138,98,255,0.3)]">
            24/7 uptime | Blazing-fast performance | Affordable pricing
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => scrollToSection("paid-plans")}
            size="lg"
            className="btn-glow bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-full shadow-xl shadow-primary/60"
          >
            View Paid Plans
          </Button>
          <Button
            onClick={() => scrollToSection("invite-plans")}
            size="lg"
            variant="outline"
            className="btn-glow border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground text-lg px-8 py-6 rounded-full shadow-xl shadow-accent/60"
          >
            View Invite Plans
          </Button>
        </div>
      </div>
    </section>
  )
}
