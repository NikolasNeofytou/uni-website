import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import RealWorldNTUAMap from '@/components/campus/RealWorldNTUAMap';
import NTUACampusDirectory from '@/components/campus/NTUACampusDirectory';
import FacilitiesHero from '@/components/facilities/FacilitiesHero';
import FacilitiesGrid from '@/components/facilities/FacilitiesGrid';
import FacilityCategories from '@/components/facilities/FacilityCategories';
import FacilitiesSearch from '@/components/facilities/FacilitiesSearch';
import VirtualTourSection from '@/components/facilities/VirtualTourSection';

export const metadata: Metadata = {
  title: 'Campus Facilities & Map | NTUA ECE School',
  description: 'Explore the National Technical University of Athens ECE campus with interactive map, world-class research laboratories, and cutting-edge facilities at Zografou Campus.',
  keywords: 'NTUA ECE, National Technical University Athens, electrical engineering, computer engineering labs, Zografou campus, research facilities, ICCS',
};

export default function FacilitiesPage() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      
      {/* Interactive NTUA Campus Map - Featured Section */}
      <RealWorldNTUAMap />

      {/* Hero Section */}
      <section className="py-16 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FacilitiesHero />
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-12 bg-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-4">
              Discover Our ECE Campus
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Search through our world-class engineering facilities. From cutting-edge research labs 
              to comfortable residential options designed for engineering students.
            </p>
          </div>
          
          <FacilitiesSearch />
        </div>
      </section>

      {/* Facility Categories */}
      <section className="py-16 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              ECE Facility Categories
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Browse our specialized engineering facilities by category
            </p>
          </div>
          
          <FacilityCategories />
        </div>
      </section>

      {/* All Facilities Grid */}
      <section className="py-16 bg-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Engineering Facilities Overview
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Comprehensive overview of our state-of-the-art ECE campus facilities
            </p>
          </div>
          
          <FacilitiesGrid />
        </div>
      </section>

      {/* Campus Directory */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              NTUA ECE Directory & Contacts
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Official contact information for NTUA ECE departments, laboratories, and services at Zografou Campus
            </p>
          </div>
          
          <NTUACampusDirectory />
        </div>
      </section>

      {/* Virtual Tours */}
      <section className="py-16 bg-gradient-to-br from-blue-900 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <VirtualTourSection />
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
