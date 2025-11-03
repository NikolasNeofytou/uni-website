import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import EnhancedRoomFinder from '@/components/room-finder/EnhancedRoomFinder'

export default function RoomFinderPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-16"> {/* Account for navbar height */}
        <EnhancedRoomFinder />
      </div>
    </main>
  )
}
