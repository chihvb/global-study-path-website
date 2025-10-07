"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"
import { useState } from "react"

const testimonials = [
  {
    id: 1,
    name: "Amina K.",
    university: "University of Bologna",
    program: "Computer Science",
    videoThumbnail: "/happy-female-student-bologna-university.jpg",
    quote: "Global Study Path made my dream of studying in Italy a reality. The process was smooth and stress-free!",
  },
  {
    id: 2,
    name: "Yacine B.",
    university: "Politecnico di Milano",
    program: "Engineering",
    videoThumbnail: "/male-engineering-student-milan-italy.jpg",
    quote: "Their expertise and support throughout the application process was invaluable. Highly recommended!",
  },
  {
    id: 3,
    name: "Sarah M.",
    university: "Sapienza University of Rome",
    program: "Architecture",
    videoThumbnail: "/female-architecture-student-rome-italy.jpg",
    quote: "From document preparation to visa application, they were with me every step of the way.",
  },
  {
    id: 4,
    name: "Karim D.",
    university: "University of Padua",
    program: "Medicine",
    videoThumbnail: "/male-medical-student-padua-italy.jpg",
    quote: "Thanks to Global Study Path, I am now studying medicine at one of Italy's top universities!",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-muted/30">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl text-balance">
            Success Stories
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty leading-relaxed">
            Hear from our students who are now thriving in Italian universities
          </p>
        </div>

        <div className="relative mx-auto max-w-5xl">
          {/* Carousel */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                  <Card className="overflow-hidden">
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Video thumbnail */}
                      <div className="relative aspect-[9/16] md:aspect-auto bg-muted group cursor-pointer">
                        <img
                          src={testimonial.videoThumbnail || "/placeholder.svg"}
                          alt={testimonial.name}
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                          <div className="h-16 w-16 rounded-full bg-primary/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Play className="h-8 w-8 text-primary-foreground ml-1" />
                          </div>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 flex flex-col justify-center">
                        <blockquote className="text-lg text-foreground mb-6 leading-relaxed">
                          "{testimonial.quote}"
                        </blockquote>
                        <div>
                          <p className="font-bold text-foreground">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.program}</p>
                          <p className="text-sm text-primary font-medium">{testimonial.university}</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button variant="outline" size="icon" onClick={prevSlide} className="rounded-full bg-transparent">
              <ChevronLeft className="h-5 w-5" />
            </Button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex ? "w-8 bg-primary" : "w-2 bg-border hover:bg-border/80"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <Button variant="outline" size="icon" onClick={nextSlide} className="rounded-full bg-transparent">
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
