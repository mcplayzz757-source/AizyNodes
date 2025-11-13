export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-b from-background to-card/20">
      <div className="max-w-4xl mx-auto">
        <div className="card-glow rounded-lg p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            About AizyNodes
          </h2>

          <p className="text-lg text-muted-foreground leading-relaxed text-balance">
            AizyNodes provides high-performance, Ryzen 9-powered Minecraft hosting — offering both paid and invite-based
            plans. Our servers run 24/7 to keep your worlds online without lag.
          </p>
          {/* </CHANGE> */}
        </div>
      </div>
    </section>
  )
}
