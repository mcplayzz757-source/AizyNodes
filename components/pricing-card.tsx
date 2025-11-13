"use client"

import { Button } from "@/components/ui/button"
import { useCurrency } from "@/lib/currency-context"
import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"

interface PricingCardProps {
  icon: LucideIcon
  name: string
  ram: string
  disk: string
  cpu: string
  ipv4: boolean
  priceUsd: string
  pricePkr: string
  priceInr: string
}

export default function PricingCard({
  icon: Icon,
  name,
  ram,
  disk,
  cpu,
  ipv4,
  priceUsd,
  pricePkr,
  priceInr,
}: PricingCardProps) {
  const { currency } = useCurrency()

  const displayPrice = currency === "USD" ? `$${priceUsd}` : currency === "PKR" ? `₨${pricePkr}` : `₹${priceInr}`
  const currencyLabel = currency === "USD" ? "USD" : currency === "PKR" ? "PKR" : "INR"

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="card-glow rounded-lg p-6 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 hover:scale-105 hover:-translate-y-2"
    >
      <motion.div
        className="flex justify-center mb-4"
        animate={{
          y: [0, -10, 0],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        <Icon className="w-16 h-16 text-primary drop-shadow-[0_0_15px_rgba(138,98,255,0.8)]" />
      </motion.div>

      <h3 className="text-2xl font-bold text-foreground mb-4 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
        {name}
      </h3>

      <div className="space-y-3 mb-6 text-sm">
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">RAM:</span>
          <span className="text-foreground font-semibold">{ram}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">DISK:</span>
          <span className="text-foreground font-semibold">{disk}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">CPU:</span>
          <span className="text-foreground font-semibold">{cpu}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">IPv4:</span>
          <span className="text-accent font-semibold">✓</span>
        </div>
      </div>

      <div className="border-t border-accent/20 pt-4 mb-6">
        <div className="text-center">
          <div className="text-primary text-2xl font-bold drop-shadow-[0_0_10px_rgba(138,98,255,0.6)]">
            {displayPrice}
          </div>
          <div className="text-muted-foreground text-xs">{currencyLabel}</div>
        </div>
      </div>

      <Button asChild className="w-full btn-glow bg-primary hover:bg-primary/90 text-primary-foreground rounded-full">
        <a href="https://discord.gg/3xEPs9x8ex" target="_blank" rel="noopener noreferrer">
          Purchase
        </a>
      </Button>
    </motion.div>
  )
}
