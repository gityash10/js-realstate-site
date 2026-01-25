import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"

export default function AboutPage() {
  return (
    <main>
      <Header />
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Jainson Realtech</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We are a leading real estate company dedicated to helping clients find their perfect property and make
              sound investment decisions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                At Jainson Realtech, our mission is to transform the real estate experience by providing expert
                guidance, transparent processes, and access to premium properties. We believe that finding the right
                property should be seamless and stress-free.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With years of experience in the industry, we've successfully helped thousands of clients achieve their
                real estate goals.
              </p>
            </div>
            <div className="relative h-64 rounded-lg overflow-hidden">
              <Image
                src="/modern-luxury-house.png"
                alt="Modern Luxury House"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            <div className="bg-card rounded-lg p-8 text-center">
              <p className="text-4xl font-bold text-primary mb-2">5000+</p>
              <p className="text-lg font-semibold mb-2">Properties Listed</p>
              <p className="text-muted-foreground">A comprehensive selection of premium properties</p>
            </div>

            <div className="bg-card rounded-lg p-8 text-center">
              <p className="text-4xl font-bold text-primary mb-2">3000+</p>
              <p className="text-lg font-semibold mb-2">Happy Clients</p>
              <p className="text-muted-foreground">Satisfied customers worldwide</p>
            </div>

            <div className="bg-card rounded-lg p-8 text-center">
              <p className="text-4xl font-bold text-primary mb-2">15+</p>
              <p className="text-lg font-semibold mb-2">Years Experience</p>
              <p className="text-muted-foreground">Proven expertise in real estate</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-primary text-primary-foreground rounded-lg p-12">
              <h2 className="text-3xl font-bold mb-6">Our Values</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">✓</span>
                  <div>
                    <h3 className="font-bold mb-1">Integrity</h3>
                    <p className="text-primary-foreground/80">Honest and transparent in all dealings</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">✓</span>
                  <div>
                    <h3 className="font-bold mb-1">Excellence</h3>
                    <p className="text-primary-foreground/80">Commitment to highest standards</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">✓</span>
                  <div>
                    <h3 className="font-bold mb-1">Customer Focus</h3>
                    <p className="text-primary-foreground/80">Your satisfaction is our priority</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">✓</span>
                  <div>
                    <h3 className="font-bold mb-1">Innovation</h3>
                    <p className="text-primary-foreground/80">Embracing modern real estate solutions</p>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-6">Why Trust Us?</h2>
              <p className="text-lg text-muted-foreground mb-6">
                We stand out in the real estate industry through our commitment to customer satisfaction and market
                expertise.
              </p>
              <div className="space-y-4">
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-bold mb-1">Local Market Expertise</h3>
                  <p className="text-muted-foreground">Deep knowledge of neighborhoods and market trends</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-bold mb-1">Professional Network</h3>
                  <p className="text-muted-foreground">Connections with lenders, lawyers, and inspectors</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-bold mb-1">Technology-Driven</h3>
                  <p className="text-muted-foreground">Modern tools for property search and communication</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-bold mb-1">24/7 Support</h3>
                  <p className="text-muted-foreground">Always available when you need assistance</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
