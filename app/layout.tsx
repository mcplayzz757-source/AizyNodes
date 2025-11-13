import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Press_Start_2P } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { CurrencyProvider } from "@/lib/currency-context"
import { AuthProvider } from "@/lib/auth-context"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const _pressStart2P = Press_Start_2P({ weight: "400", subsets: ["latin"] })

export const metadata: Metadata = {
  title: "AizyNodes - Minecraft Server Hosting",
  description:
    "Fast & Reliable Minecraft Server Hosting — Powered by Ryzen 9. Affordable 24/7 hosting for your Minecraft server.",
  generator: "v0.app",
  icons: {
    icon: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/AizyNodes%20Logo-k38EyU7ssVzNA7sRXBbAOQVhd8di75.webp",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased dark`}>
        <AuthProvider>
          <CurrencyProvider>{children}</CurrencyProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
