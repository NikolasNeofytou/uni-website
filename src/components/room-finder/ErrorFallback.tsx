'use client'

import React from 'react'
import { AlertTriangle, RefreshCw, Home } from 'lucide-react'
import Link from 'next/link'

interface ErrorFallbackProps {
  error?: Error
  resetErrorBoundary?: () => void
  title?: string
  message?: string
  showHomeButton?: boolean
  className?: string
}

export default function ErrorFallback({ 
  error,
  resetErrorBoundary,
  title = 'Something went wrong',
  message = 'An unexpected error occurred. Please try again.',
  showHomeButton = true,
  className = ''
}: ErrorFallbackProps) {
  return (
    <div 
      className={`min-h-[400px] flex items-center justify-center p-6 ${className}`}
      role="alert"
      aria-labelledby="error-title"
      aria-describedby="error-message"
    >
      <div className="text-center max-w-md mx-auto">
        <div className="bg-red-100 rounded-full p-4 w-16 h-16 mx-auto mb-4">
          <AlertTriangle className="h-8 w-8 text-red-600 mx-auto" aria-hidden="true" />
        </div>
        
        <h2 
          id="error-title"
          className="text-xl sm:text-2xl font-bold text-gray-900 mb-2"
        >
          {title}
        </h2>
        
        <p 
          id="error-message"
          className="text-gray-600 mb-6 leading-relaxed"
        >
          {message}
        </p>

        {process.env.NODE_ENV === 'development' && error && (
          <details className="bg-gray-100 rounded-lg p-4 mb-6 text-left">
            <summary className="font-medium text-gray-900 cursor-pointer">
              Error Details (Development Only)
            </summary>
            <pre className="text-xs text-gray-700 mt-2 overflow-auto">
              {error.message}
              {error.stack && '\n\n' + error.stack}
            </pre>
          </details>
        )}
        
        <div className="flex flex-col xs:flex-row gap-3 justify-center">
          {resetErrorBoundary && (
            <button
              onClick={resetErrorBoundary}
              className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 focus:bg-primary-700 transition-all duration-200 font-medium inline-flex items-center justify-center space-x-2 focus-ring touch-target"
              aria-describedby="retry-desc"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Try Again</span>
            </button>
          )}
          <div id="retry-desc" className="sr-only">
            Retry the failed operation
          </div>
          
          {showHomeButton && (
            <Link
              href="/"
              className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 focus:bg-gray-200 transition-all duration-200 font-medium inline-flex items-center justify-center space-x-2 focus-ring touch-target"
              aria-describedby="home-desc"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Go Home</span>
            </Link>
          )}
          <div id="home-desc" className="sr-only">
            Return to the homepage
          </div>
        </div>
      </div>
    </div>
  )
}

interface ErrorBoundaryState {
  hasError: boolean
  error?: Error
}

export class ErrorBoundary extends React.Component<
  React.PropsWithChildren<{ fallback?: React.ComponentType<ErrorFallbackProps> }>,
  ErrorBoundaryState
> {
  constructor(props: React.PropsWithChildren<{ fallback?: React.ComponentType<ErrorFallbackProps> }>) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Room Finder Error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      const FallbackComponent = this.props.fallback || ErrorFallback
      return (
        <FallbackComponent 
          error={this.state.error}
          resetErrorBoundary={() => this.setState({ hasError: false, error: undefined })}
        />
      )
    }

    return this.props.children
  }
}
