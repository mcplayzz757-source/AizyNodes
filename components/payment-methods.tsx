"use client"

import { CreditCard, Wallet, Smartphone, Banknote } from "lucide-react"

export default function PaymentMethods() {
  return (
    <section id="payment-methods" className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Supported Payment Methods
          </h2>
          <p className="text-muted-foreground text-lg">
            We accept multiple payment methods to make purchasing easier for you
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Indian Payment Methods */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-green-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500" />
            <div className="relative bg-card/50 backdrop-blur-sm border-2 border-orange-500/30 rounded-2xl p-8 hover:border-orange-400/50 transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="relative">
                  <CreditCard className="w-8 h-8 text-orange-500 animate-bounce" />
                  <div className="absolute inset-0 bg-orange-500/30 blur-lg animate-pulse" />
                </div>
                <h3 className="text-2xl font-bold text-orange-500 drop-shadow-[0_0_10px_rgba(249,115,22,0.5)]">
                  Indian Payments
                </h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 group/item">
                  <Wallet className="w-5 h-5 text-orange-400 animate-pulse group-hover/item:scale-110 transition-transform" />
                  <span className="text-foreground/90">UPI Payments</span>
                </div>
                <div className="flex items-center gap-3 group/item">
                  <Smartphone className="w-5 h-5 text-orange-400 animate-pulse group-hover/item:scale-110 transition-transform" />
                  <span className="text-foreground/90">Digital Wallets</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pakistani Payment Methods */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500" />
            <div className="relative bg-card/50 backdrop-blur-sm border-2 border-green-500/30 rounded-2xl p-8 hover:border-green-400/50 transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="relative">
                  <Banknote className="w-8 h-8 text-green-500 animate-bounce" />
                  <div className="absolute inset-0 bg-green-500/30 blur-lg animate-pulse" />
                </div>
                <h3 className="text-2xl font-bold text-green-500 drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]">
                  Pakistani Payments
                </h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 group/item">
                  <Smartphone className="w-5 h-5 text-green-400 animate-pulse group-hover/item:scale-110 transition-transform" />
                  <span className="text-foreground/90">Easypaisa</span>
                </div>
                <div className="flex items-center gap-3 group/item">
                  <Smartphone className="w-5 h-5 text-green-400 animate-pulse group-hover/item:scale-110 transition-transform" />
                  <span className="text-foreground/90">JazzCash</span>
                </div>
                <div className="flex items-center gap-3 group/item">
                  <Wallet className="w-5 h-5 text-green-400 animate-pulse group-hover/item:scale-110 transition-transform" />
                  <span className="text-foreground/90">SadaPay</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
