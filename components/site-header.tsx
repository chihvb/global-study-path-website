import Link from "next/link"
import { Button } from "@/components/ui/button"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-primary" />
            <span className="font-serif text-xl font-bold text-primary">Global Study Path</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/#roadmap"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
          >
            Process
          </Link>
          <Link
            href="/#why-italy"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
          >
            Why Italy
          </Link>
          <Link
            href="/#testimonials"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
          >
            Success Stories
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
          >
            About
          </Link>
          <Link
            href="/services"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
          >
            Services
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" asChild>
            <Link href="/auth/login">Login</Link>
          </Button>
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link href="/#apply">Get Started</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
