import { notFound } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import { rooms } from '@/data/rooms'
import RoomDetailView from '@/components/room-finder/RoomDetailView'

interface RoomPageProps {
  params: {
    roomId: string
  }
}

export default function RoomPage({ params }: RoomPageProps) {
  const room = rooms.find(r => r.id === params.roomId)
  
  if (!room) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <RoomDetailView room={room} />
    </main>
  )
}