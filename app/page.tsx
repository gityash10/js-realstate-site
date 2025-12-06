import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import FeaturedProperties from "@/components/featured-properties"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <FeaturedProperties />
      <Footer />
    </main>
  )
}
