import Navbar from '@/components/layout/Navbar'
import RoomFinderHero from '@/components/room-finder/RoomFinderHero'
import PopularDestinations from '@/components/room-finder/PopularDestinations'
import BuildingDirectory from '@/components/room-finder/BuildingDirectory'
import RoomSearch from '@/components/room-finder/RoomSearch'

export default function RoomFinderPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <RoomFinderHero />
      <RoomSearch />
      <PopularDestinations />
      <BuildingDirectory />
    </main>
  )
}