import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card } from "@/components/ui/card"
import { Target, Users, Award, Heart } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "We are committed to providing the highest quality service and guidance to every student.",
  },
  {
    icon: Users,
    title: "Personalized Support",
    description: "Every student receives individual attention tailored to their unique goals and circumstances.",
  },
  {
    icon: Award,
    title: "Proven Success",
    description: "Our track record speaks for itself with hundreds of successful university placements.",
  },
  {
    icon: Heart,
    title: "Student-Centered",
    description: "Your dreams and aspirations are at the heart of everything we do.",
  },
]

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-20 md:py-32 bg-gradient-to-b from-primary/5 to-background">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="font-serif text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl text-balance">
                About Global Study Path
              </h1>
              <p className="mt-6 text-lg text-muted-foreground text-pretty leading-relaxed">
                Your trusted partner in making Italian university education accessible to Algerian students
              </p>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 md:py-32">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <h2 className="font-serif text-3xl font-bold text-primary mb-8 text-center">Our Story</h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Global Study Path was founded in Batna, Algeria, with a clear mission: to bridge the gap between
                  talented Algerian students and world-class Italian universities. We understand the challenges and
                  complexities of international university applications, and we&apos;re here to make the process smooth
                  and stress-free.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Our team consists of experienced education consultants who have helped hundreds of students achieve
                  their dreams of studying in Italy. We have established strong relationships with Italian universities
                  and understand the nuances of the Italian education system.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  What sets us apart is our comprehensive, step-by-step approach. We don&apos;t just help with
                  applications – we guide you through every stage of your journey, from initial consultation to final
                  enrollment, ensuring you feel supported and confident every step of the way.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 md:py-32 bg-muted/30">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center mb-16">
              <h2 className="font-serif text-3xl font-bold text-primary sm:text-4xl text-balance">Our Values</h2>
              <p className="mt-4 text-lg text-muted-foreground text-pretty leading-relaxed">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => (
                <Card key={value.title} className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 md:py-32">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center mb-16">
              <h2 className="font-serif text-3xl font-bold text-primary sm:text-4xl text-balance">Our Team</h2>
              <p className="mt-4 text-lg text-muted-foreground text-pretty leading-relaxed">
                Experienced professionals dedicated to your success
              </p>
            </div>

            <div className="mx-auto max-w-4xl">
              <Card className="p-8">
                <p className="text-muted-foreground leading-relaxed text-center">
                  Our team consists of education consultants, former international students, and Italian university
                  alumni who bring firsthand experience and deep knowledge of the Italian education system. We speak
                  Arabic, French, English, and Italian, ensuring clear communication throughout your journey.
                </p>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
