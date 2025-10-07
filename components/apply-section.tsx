import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

export function ApplySection() {
  return (
    <section id="apply" className="py-20 md:py-32">
      <div className="container">
        <Card className="relative overflow-hidden bg-gradient-to-br from-primary to-primary/80 text-primary-foreground p-12 md:p-16">
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-balance">
              Ready to Start Your Journey?
            </h2>
            <p className="mt-6 text-lg text-primary-foreground/90 text-pretty leading-relaxed">
              Fill out our application form and take the first step towards your Italian university education. Our team
              will contact you within 24 hours to schedule your free consultation.
            </p>
            <div className="mt-10">
              <Button
                size="lg"
                variant="secondary"
                asChild
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
              >
                <a href="https://forms.google.com/your-form-link" target="_blank" rel="noopener noreferrer">
                  Apply Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-secondary blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-secondary blur-3xl" />
          </div>
        </Card>
      </div>
    </section>
  )
}
