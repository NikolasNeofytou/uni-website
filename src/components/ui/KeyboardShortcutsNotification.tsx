'use client'

import React, { useState, useEffect } from 'react'
import { X, Keyboard, Zap } from 'lucide-react'
import { useKeyboardShortcuts } from '@/components/providers/KeyboardShortcutsProvider'

const KeyboardShortcutsNotification: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)
  const { showHelp } = useKeyboardShortcuts()

  useEffect(() => {
    // Check if user has seen this notification before
    const hasSeenNotification = localStorage.getItem('keyboardShortcutsNotificationSeen')
    
    if (!hasSeenNotification && !isDismissed) {
      // Show notification after a short delay
      const timer = setTimeout(() => {
        setIsVisible(true)
      }, 3000) // 3 seconds after page load

      return () => clearTimeout(timer)
    }
  }, [isDismissed])

  const handleDismiss = () => {
    setIsVisible(false)
    setIsDismissed(true)
    localStorage.setItem('keyboardShortcutsNotificationSeen', 'true')
  }

  const handleLearnMore = () => {
    handleDismiss()
    showHelp()
  }

  if (!isVisible || isDismissed) return null

  return (
    <div 
      className="fixed bottom-4 right-4 z-50 max-w-sm bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-slate-200/60 p-5 animate-fade-in circuit-bg"
      role="dialog"
      aria-labelledby="shortcut-notification-title"
      aria-describedby="shortcut-notification-description"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center space-x-3">
          <div className="relative p-2 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg">
            <Zap className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-violet-500/20 rounded-lg animate-pulse"></div>
          </div>
          <div>
            <h3 
              id="shortcut-notification-title"
              className="text-sm font-bold text-slate-900"
            >
              ECE Quick Navigation
            </h3>
            <p className="text-xs text-slate-600 font-mono">Power up your workflow</p>
          </div>
        </div>
        <button
          onClick={handleDismiss}
          className="text-gray-400 hover:text-gray-600 p-1 rounded transition-colors"
          aria-label="Dismiss notification"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Content */}
      <p 
        id="shortcut-notification-description"
        className="text-sm text-slate-700 mb-4"
      >
        Navigate ECE departments instantly! Press{' '}
        <kbd className="px-1.5 py-0.5 text-xs font-semibold font-mono text-slate-700 bg-slate-100 border border-slate-300 rounded shadow-sm">Alt</kbd> + letter keys.
      </p>

      {/* Examples */}
      <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 mb-4">
        <div className="flex items-center justify-between">
          <span>Home</span>
          <div className="flex items-center space-x-1">
            <kbd className="px-1.5 py-0.5 text-xs font-semibold font-mono text-slate-600 bg-slate-100 border border-slate-300 rounded shadow-sm">Alt</kbd>
            <span className="text-slate-400">+</span>
            <kbd className="px-1.5 py-0.5 text-xs font-semibold font-mono text-white bg-gradient-to-r from-cyan-500 to-violet-500 border border-cyan-400 rounded shadow-sm">H</kbd>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span>Events</span>
          <div className="flex items-center space-x-1">
            <kbd className="px-1.5 py-0.5 text-xs font-semibold font-mono text-slate-600 bg-slate-100 border border-slate-300 rounded shadow-sm">Alt</kbd>
            <span className="text-slate-400">+</span>
            <kbd className="px-1.5 py-0.5 text-xs font-semibold font-mono text-white bg-gradient-to-r from-cyan-500 to-violet-500 border border-cyan-400 rounded shadow-sm">E</kbd>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-2">
        <button
          onClick={handleLearnMore}
          className="btn-electric flex-1 px-3 py-2 text-xs font-semibold rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2"
        >
          <Keyboard className="h-3 w-3 inline mr-1" aria-hidden="true" />
          View All Shortcuts
        </button>
        <button
          onClick={handleDismiss}
          className="px-3 py-2 text-xs font-medium text-gray-700 hover:text-gray-900 transition-colors"
        >
          Got it
        </button>
      </div>
    </div>
  )
}

export default KeyboardShortcutsNotification
