"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

const steps = [
  {
    number: 1,
    title: "Initial Consultation",
    description: "Free consultation to understand your goals, academic background, and preferences.",
  },
  {
    number: 2,
    title: "University Selection",
    description: "We help you choose the best Italian universities and programs matching your profile.",
  },
  {
    number: 3,
    title: "Document Preparation",
    description: "Assistance with gathering and preparing all required documents and translations.",
  },
  {
    number: 4,
    title: "Application Submission",
    description: "We handle the complete application process and ensure everything is submitted correctly.",
  },
  {
    number: 5,
    title: "Pre-enrollment",
    description: "Support with pre-enrollment procedures at the Italian embassy and consulate.",
  },
  {
    number: 6,
    title: "Visa Application",
    description: "Complete guidance through the Italian student visa application process.",
  },
  {
    number: 7,
    title: "Accommodation",
    description: "Help finding suitable accommodation near your university in Italy.",
  },
  {
    number: 8,
    title: "Final Enrollment",
    description: "Support with final enrollment procedures and settling into your new life in Italy.",
  },
]

export function RoadmapSection() {
  const [activeStep, setActiveStep] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return

      const section = sectionRef.current
      const sectionTop = section.offsetTop
      const sectionHeight = section.offsetHeight
      const scrollPosition = window.scrollY + window.innerHeight / 2

      if (scrollPosition >= sectionTop && scrollPosition <= sectionTop + sectionHeight) {
        const progress = (scrollPosition - sectionTop) / sectionHeight
        const step = Math.min(Math.floor(progress * steps.length), steps.length - 1)
        setActiveStep(step)
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section id="roadmap" ref={sectionRef} className="py-20 md:py-32 bg-muted/30">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl text-balance">
            Your Journey to Italy
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty leading-relaxed">
            Our proven 8-step process ensures a smooth path from application to enrollment
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border md:left-1/2 md:-translate-x-1/2" />

            {/* Steps */}
            <div className="space-y-12">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className={`relative transition-all duration-500 ${
                    index <= activeStep ? "opacity-100" : "opacity-40"
                  }`}
                >
                  <div className="flex items-start gap-6 md:gap-12">
                    {/* Step indicator */}
                    <div className="relative z-10 flex-shrink-0">
                      <div
                        className={`flex h-16 w-16 items-center justify-center rounded-full border-4 transition-all duration-500 ${
                          index <= activeStep
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background text-muted-foreground"
                        }`}
                      >
                        {index < activeStep ? (
                          <CheckCircle2 className="h-8 w-8" />
                        ) : (
                          <span className="text-xl font-bold">{step.number}</span>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <Card
                      className={`flex-1 p-6 transition-all duration-500 ${
                        index === activeStep ? "border-primary shadow-lg scale-105" : "border-border"
                      }`}
                    >
                      <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
