import { notFound } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import { buildings } from '@/data/rooms'
import BuildingDetailView from '@/components/room-finder/BuildingDetailView'

interface BuildingPageProps {
  params: {
    buildingId: string
  }
}

export default function BuildingPage({ params }: BuildingPageProps) {
  const building = buildings.find(b => b.id === params.buildingId)
  
  if (!building) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <BuildingDetailView building={building} />
    </main>
  )
}