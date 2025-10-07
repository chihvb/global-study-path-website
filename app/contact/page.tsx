import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock, Facebook, Instagram } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-20 md:py-32 bg-gradient-to-b from-primary/5 to-background">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="font-serif text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl text-balance">
                Contact Us
              </h1>
              <p className="mt-6 text-lg text-muted-foreground text-pretty leading-relaxed">
                Get in touch with our team. We&apos;re here to answer your questions and guide you on your journey
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-20 md:py-32">
          <div className="container">
            <div className="grid gap-8 lg:grid-cols-2">
              {/* Contact Details */}
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-primary mb-8">Get In Touch</h2>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    Have questions about studying in Italy? Want to schedule a consultation? We&apos;re here to help.
                    Reach out to us through any of the following channels.
                  </p>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 flex-shrink-0">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground mb-1">Office Location</p>
                        <p className="text-sm text-muted-foreground">Batna, Algeria</p>
                        <p className="text-sm text-muted-foreground">(Exact address provided upon appointment)</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 flex-shrink-0">
                        <Phone className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground mb-1">Phone</p>
                        <a href="tel:+213XXXXXXXXX" className="text-sm text-primary hover:underline">
                          +213 XXX XXX XXX
                        </a>
                        <p className="text-xs text-muted-foreground mt-1">Available via WhatsApp</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 flex-shrink-0">
                        <Mail className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground mb-1">Email</p>
                        <a href="mailto:info@globalstudypath.com" className="text-sm text-primary hover:underline">
                          info@globalstudypath.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 flex-shrink-0">
                        <Clock className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground mb-1">Office Hours</p>
                        <p className="text-sm text-muted-foreground">Sunday - Thursday: 9:00 AM - 6:00 PM</p>
                        <p className="text-sm text-muted-foreground">Saturday: 9:00 AM - 2:00 PM</p>
                        <p className="text-sm text-muted-foreground">Friday: Closed</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Follow Us</CardTitle>
                    <CardDescription>Stay updated with the latest news and success stories</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-4">
                      <a
                        href="https://facebook.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        <Facebook className="h-6 w-6" />
                      </a>
                      <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        <Instagram className="h-6 w-6" />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* FAQ */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>Frequently Asked Questions</CardTitle>
                    <CardDescription>Quick answers to common questions</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="font-bold text-foreground mb-2">How long does the application process take?</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        The complete process typically takes 4-6 months, depending on the university and program. We
                        recommend starting at least 6 months before your intended start date.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-bold text-foreground mb-2">Do I need to speak Italian?</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Many programs are offered in English, especially at the master&apos;s level. However, learning
                        Italian is beneficial for daily life and some programs require Italian language proficiency.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-bold text-foreground mb-2">What documents do I need?</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Typically, you&apos;ll need your academic transcripts, diploma, passport, language certificates,
                        and other supporting documents. We provide a complete checklist during consultation.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-bold text-foreground mb-2">Can you help with scholarships?</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Yes! We provide information about available scholarships and assist with scholarship
                        applications as part of our complete package.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-bold text-foreground mb-2">Do you offer in-person consultations?</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Yes, we offer both in-person consultations at our Batna office and online consultations via
                        video call for your convenience.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
