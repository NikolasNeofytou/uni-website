import { Metadata } from 'next';
import FacilitiesHero from '@/components/facilities/FacilitiesHero';
import FacilitiesGrid from '@/components/facilities/FacilitiesGrid';
import FacilityCategories from '@/components/facilities/FacilityCategories';
import FacilitiesSearch from '@/components/facilities/FacilitiesSearch';
import VirtualTourSection from '@/components/facilities/VirtualTourSection';

export const metadata: Metadata = {
  title: 'Campus Facilities | University Name',
  description: 'Explore our modern campus facilities including academic buildings, residential halls, recreation centers, dining options, and student services.',
  keywords: 'campus facilities, university buildings, student housing, recreation center, dining services, academic facilities',
};

export default function FacilitiesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <FacilitiesHero />

      {/* Search and Filters */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Discover Our Campus
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Search through our comprehensive facilities to find exactly what you need. 
              From state-of-the-art academic buildings to comfortable residential options.
            </p>
          </div>
          
          <FacilitiesSearch />
        </div>
      </section>

      {/* Facility Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Facility Categories
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Browse facilities by category to find what you're looking for
            </p>
          </div>
          
          <FacilityCategories />
        </div>
      </section>

      {/* All Facilities Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              All Campus Facilities
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive overview of all our campus facilities and amenities
            </p>
          </div>
          
          <FacilitiesGrid />
        </div>
      </section>

      {/* Virtual Tours */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <VirtualTourSection />
        </div>
      </section>

      {/* Campus Map CTA */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Need Directions?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Use our interactive campus map to find any facility and get step-by-step directions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              View Campus Map
            </button>
            <button className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Download Map PDF
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}