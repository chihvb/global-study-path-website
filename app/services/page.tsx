import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import Link from "next/link"

const services = [
  {
    title: "Initial Consultation",
    description: "Free 30-minute consultation to discuss your goals and options",
    features: [
      "Academic background assessment",
      "University recommendations",
      "Program selection guidance",
      "Timeline planning",
    ],
    price: "Free",
  },
  {
    title: "Complete Application Package",
    description: "Full support from application to enrollment",
    features: [
      "University and program selection",
      "Document preparation and translation",
      "Application submission",
      "Pre-enrollment support",
      "Visa application guidance",
      "Accommodation assistance",
      "Final enrollment support",
      "Pre-departure orientation",
    ],
    price: "Contact for pricing",
    popular: true,
  },
  {
    title: "Document Services",
    description: "Professional document preparation and translation",
    features: [
      "Document translation (certified)",
      "Document authentication",
      "Academic transcript evaluation",
      "Motivation letter review",
    ],
    price: "Starting from 15,000 DZD",
  },
  {
    title: "Visa Support",
    description: "Dedicated visa application assistance",
    features: [
      "Visa application preparation",
      "Document checklist",
      "Embassy appointment scheduling",
      "Interview preparation",
    ],
    price: "Starting from 20,000 DZD",
  },
]

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-20 md:py-32 bg-gradient-to-b from-primary/5 to-background">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="font-serif text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl text-balance">
                Services & Fees
              </h1>
              <p className="mt-6 text-lg text-muted-foreground text-pretty leading-relaxed">
                Transparent pricing for comprehensive support throughout your Italian university journey
              </p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 md:py-32">
          <div className="container">
            <div className="grid gap-8 md:grid-cols-2">
              {services.map((service) => (
                <Card key={service.title} className={`relative ${service.popular ? "border-primary shadow-lg" : ""}`}>
                  {service.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-6">
                      <p className="text-3xl font-bold text-primary">{service.price}</p>
                    </div>
                    <ul className="space-y-3 mb-6">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button asChild className="w-full" variant={service.popular ? "default" : "outline"}>
                      <Link href="/#apply">Get Started</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Payment Terms */}
        <section className="py-20 md:py-32 bg-muted/30">
          <div className="container">
            <div className="mx-auto max-w-3xl">
              <h2 className="font-serif text-3xl font-bold text-primary mb-8 text-center">Payment Terms</h2>
              <Card className="p-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-foreground mb-2">Flexible Payment Plans</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      We offer flexible payment plans to make our services accessible. Payments can be made in
                      installments throughout the application process.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">Payment Methods</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      We accept bank transfers, cash payments at our Batna office, and mobile payment services (CCP,
                      Baridimob).
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">Refund Policy</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      If your application is unsuccessful due to our error, we offer a full refund. Terms and conditions
                      apply.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 md:py-32">
          <div className="container">
            <Card className="relative overflow-hidden bg-gradient-to-br from-primary to-primary/80 text-primary-foreground p-12 md:p-16">
              <div className="relative z-10 mx-auto max-w-3xl text-center">
                <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl text-balance">
                  Ready to Start Your Journey?
                </h2>
                <p className="mt-6 text-lg text-primary-foreground/90 text-pretty leading-relaxed">
                  Schedule your free consultation today and take the first step towards studying in Italy
                </p>
                <div className="mt-10">
                  <Button size="lg" variant="secondary" asChild>
                    <Link href="/#apply">Book Free Consultation</Link>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
