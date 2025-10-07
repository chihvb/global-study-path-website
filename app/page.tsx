import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { RoadmapSection } from "@/components/roadmap-section"
import { WhyItalySection } from "@/components/why-italy-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ApplySection } from "@/components/apply-section"
import { SiteFooter } from "@/components/site-footer"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <RoadmapSection />
        <WhyItalySection />
        <TestimonialsSection />
        <ApplySection />
      </main>
      <SiteFooter />
    </div>
  )
}
