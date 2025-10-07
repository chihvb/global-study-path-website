import { Card } from "@/components/ui/card"
import { GraduationCap, Euro, Globe, Award } from "lucide-react"

const reasons = [
  {
    icon: GraduationCap,
    title: "World-Class Education",
    description:
      "Italy is home to some of the oldest and most prestigious universities in the world, offering excellent academic programs.",
  },
  {
    icon: Euro,
    title: "Affordable Tuition",
    description:
      "Compared to other European countries, Italian universities offer high-quality education at reasonable costs.",
  },
  {
    icon: Globe,
    title: "Rich Culture & History",
    description: "Experience the birthplace of the Renaissance while studying in beautiful historic cities.",
  },
  {
    icon: Award,
    title: "International Recognition",
    description: "Italian degrees are recognized worldwide, opening doors to global career opportunities.",
  },
]

export function WhyItalySection() {
  return (
    <section id="why-italy" className="py-20 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl text-balance">
            Why Study in Italy?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty leading-relaxed">
            Discover the advantages of pursuing your higher education in Italy
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <Card key={reason.title} className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <reason.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{reason.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{reason.description}</p>
            </Card>
          ))}
        </div>

        {/* Italy imagery */}
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          <div className="relative h-64 overflow-hidden rounded-lg">
            <img src="/colosseum-rome.png" alt="Rome Colosseum" className="h-full w-full object-cover" />
          </div>
          <div className="relative h-64 overflow-hidden rounded-lg">
            <img src="/venice-canals-gondola-italy.jpg" alt="Venice Canals" className="h-full w-full object-cover" />
          </div>
          <div className="relative h-64 overflow-hidden rounded-lg">
            <img src="/florence-duomo-cathedral-italy.jpg" alt="Florence Cathedral" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
