import React from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/home/Hero'
import FeaturedNews from '@/components/home/FeaturedNews'
import QuickAccess from '@/components/home/QuickAccess'
import Stats from '@/components/home/Stats'
import UpcomingEvents from '@/components/home/UpcomingEvents'
import KeyboardShortcutsDemo from '@/components/ui/KeyboardShortcutsDemo'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Quick Access Cards */}
      <QuickAccess />
      
      {/* Keyboard Shortcuts Demo */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <KeyboardShortcutsDemo />
        </div>
      </section>
      
      {/* University Stats */}
      <Stats />
      
      {/* Featured News and Events */}
      <div className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <FeaturedNews />
            <UpcomingEvents />
          </div>
        </div>
      </div>
      
      <Footer />
    </main>
  )
}
