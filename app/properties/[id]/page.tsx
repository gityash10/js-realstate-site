import Header from "@/components/header"
import Footer from "@/components/footer"
import PropertyDetail from "@/components/property-detail"

interface Props {
  params: Promise<{ id: string }>
}

export default async function PropertyDetailPage({ params }: Props) {
  const { id } = await params

  return (
    <main>
      <Header />
      <PropertyDetail propertyId={id} />
      <Footer />
    </main>
  )
}
