"use client"
import PricingCard from "./pricing-card"
import { Server, Zap, Trophy, Gem, Flame, Rocket } from "lucide-react"

const plans = [
  {
    icon: Server,
    name: "Coal Plan",
    ram: "2 GiB",
    disk: "6 GiB",
    cpu: "100%",
    ipv4: true,
    priceUsd: "0.71",
    pricePkr: "200",
    priceInr: "60",
  },
  {
    icon: Zap,
    name: "Iron Plan",
    ram: "4 GiB",
    disk: "10 GiB",
    cpu: "150%",
    ipv4: true,
    priceUsd: "1.24",
    pricePkr: "350",
    priceInr: "105",
  },
  {
    icon: Trophy,
    name: "Gold Plan",
    ram: "10 GiB",
    disk: "15 GiB",
    cpu: "300%",
    ipv4: true,
    priceUsd: "2.13",
    pricePkr: "600",
    priceInr: "180",
  },
  {
    icon: Gem,
    name: "Diamond Plan",
    ram: "15 GiB",
    disk: "20 GiB",
    cpu: "350%",
    ipv4: true,
    priceUsd: "3.55",
    pricePkr: "1000",
    priceInr: "300",
  },
  {
    icon: Flame,
    name: "Netherite Plan",
    ram: "20 GiB",
    disk: "25 GiB",
    cpu: "500%",
    ipv4: true,
    priceUsd: "7.10",
    pricePkr: "2000",
    priceInr: "600",
  },
  {
    icon: Rocket,
    name: "Netherite+ Plan",
    ram: "32 GiB",
    disk: "50 GiB",
    cpu: "600%",
    ipv4: true,
    priceUsd: "10.64",
    pricePkr: "3000",
    priceInr: "900",
  },
]

export default function Pricing() {
  return (
    <section id="paid-plans" className="py-20 px-4 relative bg-gradient-to-b from-background to-card/10">
      {/* Decorative glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(138,98,255,0.6)]">
            RYZEN 9 PAID PLANS
          </h2>
          <p className="text-muted-foreground text-lg">Affordable, powerful Minecraft hosting for everyone.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {plans.map((plan) => (
            <PricingCard key={plan.name} {...plan} />
          ))}
        </div>
      </div>
    </section>
  )
}
