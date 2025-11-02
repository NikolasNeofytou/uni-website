'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { 
  MapPin, 
  Clock, 
  Users, 
  Phone, 
  Mail, 
  ExternalLink,
  Star,
  Wifi,
  Car,
  Coffee
} from 'lucide-react';
import { Facility, facilityCategories } from '@/data/facilities';

interface FacilityCardProps {
  facility: Facility;
  viewMode?: 'grid' | 'list';
}

export default function FacilityCard({ facility, viewMode = 'grid' }: FacilityCardProps) {
  const categoryInfo = facilityCategories[facility.category];
  
  const amenityIcons = {
    'WiFi': Wifi,
    'Parking': Car,
    'Cafe': Coffee,
  };

  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* Image */}
          <div className="md:w-1/3 relative h-48 md:h-auto">
            <Image
              src={facility.images[0]}
              alt={facility.name}
              fill
              className="object-cover"
            />
            <div className="absolute top-4 left-4">
              <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                {facility.category}
              </span>
            </div>
            {facility.virtualTour && (
              <div className="absolute top-4 right-4">
                <button className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors">
                  <ExternalLink className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="md:w-2/3 p-6">
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-xl font-semibold text-gray-900">{facility.name}</h3>
              <div className="flex items-center text-yellow-500">
                <Star className="h-5 w-5 fill-current" />
                <span className="ml-1 text-sm text-gray-600">4.8</span>
              </div>
            </div>

            <p className="text-gray-600 mb-4 line-clamp-2">{facility.description}</p>

            {/* Key Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div className="flex items-center text-gray-600">
                <MapPin className="h-4 w-4 mr-2" />
                <span className="text-sm">{facility.location}</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Clock className="h-4 w-4 mr-2" />
                <span className="text-sm truncate">{facility.hours}</span>
              </div>
              {facility.capacity && (
                <div className="flex items-center text-gray-600">
                  <Users className="h-4 w-4 mr-2" />
                  <span className="text-sm">Capacity: {facility.capacity}</span>
                </div>
              )}
            </div>

            {/* Amenities */}
            <div className="flex flex-wrap gap-2 mb-4">
              {facility.amenities.slice(0, 4).map((amenity) => {
                const IconComponent = amenityIcons[amenity as keyof typeof amenityIcons];
                return (
                  <div key={amenity} className="flex items-center bg-gray-100 px-2 py-1 rounded-full">
                    {IconComponent && <IconComponent className="h-3 w-3 mr-1" />}
                    <span className="text-xs text-gray-700">{amenity}</span>
                  </div>
                );
              })}
              {facility.amenities.length > 4 && (
                <div className="bg-gray-100 px-2 py-1 rounded-full">
                  <span className="text-xs text-gray-700">+{facility.amenities.length - 4} more</span>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                View Details
              </button>
              {facility.virtualTour && (
                <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                  Virtual Tour
                </button>
              )}
              {facility.contact?.phone && (
                <button className="border border-gray-300 text-gray-700 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <Phone className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
    >
      {/* Image */}
      <div className="relative h-48">
        <Image
          src={facility.images[0]}
          alt={facility.name}
          fill
          className="object-cover"
        />
        <div className="absolute top-4 left-4">
          <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
            {facility.category}
          </span>
        </div>
        {facility.virtualTour && (
          <div className="absolute top-4 right-4">
            <button className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors">
              <ExternalLink className="h-4 w-4" />
            </button>
          </div>
        )}
        <div className="absolute bottom-4 right-4">
          <div className="flex items-center bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
            <Star className="h-4 w-4 text-yellow-500 fill-current" />
            <span className="ml-1 text-sm text-gray-700">4.8</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-gray-900 line-clamp-1">{facility.name}</h3>
        </div>

        <p className="text-gray-600 mb-4 line-clamp-2">{facility.shortDescription}</p>

        {/* Key Info */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-gray-600">
            <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
            <span className="text-sm truncate">{facility.location}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Clock className="h-4 w-4 mr-2 flex-shrink-0" />
            <span className="text-sm truncate">{facility.hours.split(',')[0]}</span>
          </div>
          {facility.capacity && (
            <div className="flex items-center text-gray-600">
              <Users className="h-4 w-4 mr-2 flex-shrink-0" />
              <span className="text-sm">Capacity: {facility.capacity.toLocaleString()}</span>
            </div>
          )}
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2 mb-4">
          {facility.amenities.slice(0, 3).map((amenity) => {
            const IconComponent = amenityIcons[amenity as keyof typeof amenityIcons];
            return (
              <div key={amenity} className="flex items-center bg-gray-100 px-2 py-1 rounded-full">
                {IconComponent && <IconComponent className="h-3 w-3 mr-1" />}
                <span className="text-xs text-gray-700">{amenity}</span>
              </div>
            );
          })}
          {facility.amenities.length > 3 && (
            <div className="bg-gray-100 px-2 py-1 rounded-full">
              <span className="text-xs text-gray-700">+{facility.amenities.length - 3}</span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
            View Details
          </button>
          {facility.contact && (
            <div className="flex gap-1">
              {facility.contact.phone && (
                <button className="border border-gray-300 text-gray-700 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <Phone className="h-4 w-4" />
                </button>
              )}
              {facility.contact.email && (
                <button className="border border-gray-300 text-gray-700 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <Mail className="h-4 w-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}