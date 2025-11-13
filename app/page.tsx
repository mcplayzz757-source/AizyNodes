import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import Pricing from "@/components/pricing"
import InvitePlans from "@/components/invite-plans"
import PaymentMethods from "@/components/payment-methods"
import About from "@/components/about"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Pricing />
      <InvitePlans />
      <PaymentMethods />
      {/* </CHANGE> */}
      <About />
      <Footer />
    </main>
  )
}
