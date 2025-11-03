'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, PlayCircle } from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2026&q=80')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/80 to-primary-800/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="animate-fade-in">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight mb-6">
            Excellence in
            <span className="block text-accent-400">Education</span>
          </h1>
          
          <p className="text-xl sm:text-2xl lg:text-3xl font-light mb-8 max-w-4xl mx-auto leading-relaxed">
            Empowering minds, shaping futures, and advancing knowledge through 
            innovative research and world-class education.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link
              href="/academics"
              className="btn-hover inline-flex items-center px-8 py-4 bg-accent-500 text-primary-900 font-semibold rounded-lg hover:bg-accent-400 transition-all duration-300 shadow-lg"
            >
              Explore Programs
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            
            <button className="btn-hover inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary-900 transition-all duration-300">
              <PlayCircle className="mr-2 h-5 w-5" />
              Virtual Tour
            </button>
          </div>
          
          {/* Key Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-accent-400 mb-2">25,000+</div>
              <div className="text-sm lg:text-base font-medium">Students</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-accent-400 mb-2">200+</div>
              <div className="text-sm lg:text-base font-medium">Programs</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-accent-400 mb-2">1,500+</div>
              <div className="text-sm lg:text-base font-medium">Faculty</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-accent-400 mb-2">150+</div>
              <div className="text-sm lg:text-base font-medium">Years</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  )
}

export default Hero
