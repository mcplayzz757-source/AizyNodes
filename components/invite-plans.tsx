"use client"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Users, UsersRound, Users2, UserPlus, UserCheck, AlertTriangle } from "lucide-react"

const invitePlans = [
  {
    icon: Users,
    name: "3 Invites",
    ram: "2 GiB",
    cpu: "50%",
    disk: "4 GiB",
  },
  {
    icon: UsersRound,
    name: "6 Invites",
    ram: "5 GiB",
    cpu: "100%",
    disk: "5 GiB",
  },
  {
    icon: Users2,
    name: "10 Invites",
    ram: "8 GiB",
    cpu: "125%",
    disk: "10 GiB",
  },
  {
    icon: UserPlus,
    name: "15 Invites",
    ram: "9 GiB",
    cpu: "175%",
    disk: "15 GiB",
  },
  {
    icon: UserCheck,
    name: "20 Invites",
    ram: "10 GiB",
    cpu: "200%",
    disk: "20 GiB",
  },
]

export default function InvitePlans() {
  return (
    <section id="invite-plans" className="py-20 px-4 relative bg-gradient-to-b from-card/10 to-background">
      {/* Decorative glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(138,98,255,0.6)]">
            RYZEN 9 INVITE PLANS
          </h2>
          <p className="text-muted-foreground text-lg">Earn hosting by inviting friends to our Discord.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {invitePlans.map((plan, index) => {
            const Icon = plan.icon
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-glow rounded-lg p-6 border border-accent/20 hover:border-accent/50 transition-all duration-300 hover:scale-105 hover:-translate-y-2"
              >
                <motion.div
                  className="flex justify-center mb-4"
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, -5, 5, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                >
                  <Icon className="w-16 h-16 text-accent drop-shadow-[0_0_15px_rgba(138,98,255,0.8)]" />
                </motion.div>

                <h3 className="text-2xl font-bold mb-4 text-center bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                  {plan.name}
                </h3>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">RAM:</span>
                    <span className="font-semibold text-foreground">{plan.ram}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">CPU:</span>
                    <span className="font-semibold text-foreground">{plan.cpu}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">DISK:</span>
                    <span className="font-semibold text-foreground">{plan.disk}</span>
                  </div>
                </div>

                <Button
                  asChild
                  className="w-full btn-glow bg-accent hover:bg-accent/90 text-accent-foreground rounded-full"
                >
                  <a href="https://discord.gg/3xEPs9x8ex" target="_blank" rel="noopener noreferrer">
                    Claim via Discord
                  </a>
                </Button>
              </motion.div>
            )
          })}
        </div>

        <div className="text-center">
          <div className="inline-flex items-center gap-3">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, -10, 10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              <AlertTriangle className="w-8 h-8 text-red-500 drop-shadow-[0_0_20px_rgba(239,68,68,0.8)]" />
            </motion.div>
            <p className="text-red-500 font-bold text-xl drop-shadow-[0_0_15px_rgba(239,68,68,0.6)]">
              To claim, create a ticket on our Discord!
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
