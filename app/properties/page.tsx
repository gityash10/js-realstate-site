import Header from "@/components/header"
import Footer from "@/components/footer"
import PropertiesContent from "@/components/properties-content"

export default function PropertiesPage() {
  return (
    <main>
      <Header />
      <section className="min-h-screen bg-background">
        <PropertiesContent />
      </section>
      <Footer />
    </main>
  )
}
