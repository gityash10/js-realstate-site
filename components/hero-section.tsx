import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-b from-primary/10 to-background py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Find Your Dream Property with <span className="text-primary">Jainson Realtech</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 text-balance">
              Discover premium residential and commercial properties with our expert real estate team. We help you find
              the perfect investment.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link
                href="/properties"
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold flex items-center gap-2"
              >
                Browse Properties <ArrowRight size={20} />
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary/5 transition font-semibold"
              >
                Contact Us
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="w-full aspect-square bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg overflow-hidden">
              <img src="/modern-luxury-house.png" alt="Featured property" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
