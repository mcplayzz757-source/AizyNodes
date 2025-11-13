"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function DashboardPage() {
  const [daysRemaining, setDaysRemaining] = useState(30)
  const [hours, setHours] = useState(0)
  const [minutes, setMinutes] = useState(0)
  const [seconds, setSeconds] = useState(0)

  const userData = {
    username: "minecraft_pro",
    email: "user@example.com",
    plan: "No Active Plan",
    ram: "0 GiB",
    cpu: "0%",
    disk: "0 GiB",
    expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
  }

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const now = new Date().getTime()
      const distance = userData.expiryDate.getTime() - now

      const days = Math.floor(distance / (1000 * 60 * 60 * 24))
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((distance % (1000 * 60)) / 1000)

      setDaysRemaining(days)
      setHours(hours)
      setMinutes(minutes)
      setSeconds(seconds)
    }

    calculateTimeRemaining()
    const interval = setInterval(calculateTimeRemaining, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-card/20 to-background px-4 py-20">
      {/* Decorative glowing orbs */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-accent/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
              Dashboard
            </h1>
            <p className="text-muted-foreground">Welcome back, {userData.username}!</p>
          </div>
          <Link href="/">
            <Button variant="outline" className="border-accent/30 hover:bg-accent/10 bg-transparent">
              ← Back to Home
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="card-glow border-accent/30">
            <CardHeader>
              <CardTitle className="text-2xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Current Plan
              </CardTitle>
              <CardDescription>Your hosting plan information</CardDescription>
            </CardHeader>
            <CardContent>
              {userData.plan === "No Active Plan" ? (
                <div className="text-center py-8 space-y-4">
                  <div className="text-6xl">📦</div>
                  <p className="text-lg font-semibold text-muted-foreground">No Active Plan</p>
                  <p className="text-sm text-muted-foreground">Purchase a plan to get started!</p>
                  <Button asChild className="btn-glow bg-primary hover:bg-primary/90 text-primary-foreground mt-4">
                    <a href="https://discord.gg/3xEPs9x8ex" target="_blank" rel="noopener noreferrer">
                      Get a Plan
                    </a>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Plan:</span>
                    <span className="font-bold text-primary text-lg">{userData.plan}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">RAM:</span>
                    <span className="font-semibold">{userData.ram}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">CPU:</span>
                    <span className="font-semibold">{userData.cpu}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Disk:</span>
                    <span className="font-semibold">{userData.disk}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">IPv4:</span>
                    <span className="text-accent font-semibold">✓ Included</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {userData.plan !== "No Active Plan" && (
            <Card className="card-glow border-accent/30">
              <CardHeader>
                <CardTitle className="text-2xl bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                  Expiry Countdown
                </CardTitle>
                <CardDescription>Time remaining on your plan</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <div className="text-5xl font-bold text-primary drop-shadow-[0_0_20px_rgba(138,98,255,0.6)]">
                    {daysRemaining}
                  </div>
                  <p className="text-muted-foreground text-lg">Days Remaining</p>

                  <div className="grid grid-cols-3 gap-4 pt-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent">{hours}</div>
                      <div className="text-xs text-muted-foreground">Hours</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent">{minutes}</div>
                      <div className="text-xs text-muted-foreground">Minutes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent">{seconds}</div>
                      <div className="text-xs text-muted-foreground">Seconds</div>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground pt-2">
                    Expires on {userData.expiryDate.toLocaleDateString()}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {userData.plan !== "No Active Plan" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="card-glow border-accent/30">
              <CardHeader>
                <CardTitle>Upgrade Plan</CardTitle>
                <CardDescription>Get more resources for your server</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full btn-glow bg-primary hover:bg-primary/90 text-primary-foreground">
                  <a href="https://discord.gg/3xEPs9x8ex" target="_blank" rel="noopener noreferrer">
                    Upgrade Now
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="card-glow border-accent/30">
              <CardHeader>
                <CardTitle>Renew Plan</CardTitle>
                <CardDescription>Extend your hosting subscription</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full btn-glow bg-accent hover:bg-accent/90 text-accent-foreground">
                  <a href="https://discord.gg/3xEPs9x8ex" target="_blank" rel="noopener noreferrer">
                    Renew Now
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
