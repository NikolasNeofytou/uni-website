'use client'

import React from 'react'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  text?: string
  className?: string
}

export default function LoadingSpinner({ 
  size = 'md', 
  text = 'Loading...', 
  className = '' 
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6', 
    lg: 'h-8 w-8'
  }

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  }

  return (
    <div className={`flex flex-col items-center justify-center space-y-3 ${className}`} role="status" aria-live="polite">
      <div className={`animate-spin rounded-full border-2 border-gray-300 border-t-primary-600 ${sizeClasses[size]}`} aria-hidden="true" />
      <span className={`text-gray-600 ${textSizeClasses[size]}`} aria-label={text}>
        {text}
      </span>
    </div>
  )
}

interface LoadingCardProps {
  className?: string
}

export function LoadingCard({ className = '' }: LoadingCardProps) {
  return (
    <div className={`bg-white border border-gray-200 rounded-xl p-4 sm:p-6 animate-pulse ${className}`} role="status" aria-label="Loading content">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="h-5 bg-gray-300 rounded-lg mb-2 w-3/4" />
          <div className="h-4 bg-gray-200 rounded-lg w-1/2" />
        </div>
        <div className="h-6 w-16 bg-gray-200 rounded-lg ml-2" />
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center space-x-2">
          <div className="h-4 w-4 bg-gray-200 rounded" />
          <div className="h-4 bg-gray-200 rounded w-1/3" />
        </div>
        <div className="flex items-center space-x-2">
          <div className="h-4 w-4 bg-gray-200 rounded" />
          <div className="h-4 bg-gray-200 rounded w-1/4" />
        </div>
      </div>
      
      <div className="h-16 bg-gray-200 rounded-lg mb-4" />
      
      <div className="flex items-center justify-between">
        <div className="flex space-x-1">
          <div className="h-2 w-2 bg-gray-200 rounded-full" />
          <div className="h-2 w-2 bg-gray-200 rounded-full" />
        </div>
        <div className="h-4 bg-gray-200 rounded w-20" />
      </div>
    </div>
  )
}

interface LoadingGridProps {
  count?: number
  className?: string
}

export function LoadingGrid({ count = 6, className = '' }: LoadingGridProps) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 ${className}`} role="status" aria-label="Loading room grid">
      {Array.from({ length: count }).map((_, index) => (
        <LoadingCard key={index} />
      ))}
    </div>
  )
}
