"use client"

import { useCurrency } from "@/lib/currency-context"
import { Button } from "@/components/ui/button"

export default function CurrencyToggle() {
  const { currency, setCurrency } = useCurrency()

  const handleToggle = () => {
    if (currency === "USD") {
      setCurrency("PKR")
    } else if (currency === "PKR") {
      setCurrency("INR")
    } else {
      setCurrency("USD")
    }
  }

  const displayText = currency === "USD" ? "$ USD" : currency === "PKR" ? "₨ PKR" : "₹ INR"

  return (
    <Button
      onClick={handleToggle}
      variant="outline"
      size="sm"
      className="border-accent/40 hover:border-accent hover:bg-accent/10 transition-all duration-300 bg-transparent"
    >
      <span className="text-xs font-bold">{displayText}</span>
    </Button>
  )
}
