'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Play, ExternalLink, Maximize2 } from 'lucide-react';
import { facilities } from '@/data/facilities';

export default function VirtualTourSection() {
  const featuredTours = facilities.filter(facility => facility.virtualTour).slice(0, 4);

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Virtual Campus Tours
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          Explore our campus from anywhere in the world with immersive 360° virtual tours 
          of our most popular facilities and spaces.
        </p>
      </div>

      {/* Featured Virtual Tour */}
      <motion.div 
        className="relative bg-white rounded-2xl shadow-xl overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Tour Preview */}
          <div className="relative h-64 lg:h-auto">
            <Image
              src={featuredTours[0]?.images[0] || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800'}
              alt="Virtual Tour Preview"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <button className="bg-white text-blue-600 p-6 rounded-full shadow-lg hover:scale-110 transition-transform">
                <Play className="h-8 w-8 ml-1" fill="currentColor" />
              </button>
            </div>
            <div className="absolute top-4 left-4">
              <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                360° Tour
              </span>
            </div>
            <div className="absolute top-4 right-4">
              <button className="bg-white/90 text-gray-700 p-2 rounded-full hover:bg-white transition-colors">
                <Maximize2 className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Tour Info */}
          <div className="p-8 lg:p-12 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Complete Campus Tour
            </h3>
            <p className="text-gray-600 mb-6">
              Take a comprehensive virtual tour of our campus, including academic buildings, 
              residential facilities, recreation centers, and outdoor spaces. Experience the 
              campus atmosphere and get a feel for student life.
            </p>
            
            <div className="space-y-3 mb-8">
              <div className="flex items-center text-gray-600">
                <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                <span>Interactive 360° views of all major facilities</span>
              </div>
              <div className="flex items-center text-gray-600">
                <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                <span>Audio narration and detailed information</span>
              </div>
              <div className="flex items-center text-gray-600">
                <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                <span>Virtual reality compatible</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Start Full Tour
              </button>
              <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                VR Version
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Individual Facility Tours */}
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
          Individual Facility Tours
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredTours.map((facility, index) => (
            <motion.div
              key={facility.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="relative h-32">
                <Image
                  src={facility.images[0]}
                  alt={facility.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <button className="bg-white text-blue-600 p-3 rounded-full">
                    <Play className="h-5 w-5 ml-0.5" fill="currentColor" />
                  </button>
                </div>
                <div className="absolute top-2 right-2">
                  <ExternalLink className="h-4 w-4 text-white" />
                </div>
              </div>
              
              <div className="p-4">
                <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                  {facility.name}
                </h4>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {facility.shortDescription}
                </p>
                <button className="text-blue-600 text-sm font-medium hover:text-blue-700 transition-colors">
                  Take Virtual Tour →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Tour Features */}
      <div className="bg-white rounded-xl p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
          Virtual Tour Features
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Maximize2 className="h-8 w-8 text-blue-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">360° Experience</h4>
            <p className="text-gray-600 text-sm">
              Immersive 360-degree views that let you explore every corner of our facilities
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Play className="h-8 w-8 text-green-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Interactive Elements</h4>
            <p className="text-gray-600 text-sm">
              Click on hotspots to learn more about specific areas, equipment, and services
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <ExternalLink className="h-8 w-8 text-purple-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">VR Compatible</h4>
            <p className="text-gray-600 text-sm">
              Experience tours in virtual reality for the most immersive campus visit
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
