import { useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'

export interface NavigationShortcut {
  key: string
  path: string
  label: string
  description: string
}

export const navigationShortcuts: NavigationShortcut[] = [
  {
    key: 'h',
    path: '/',
    label: 'Home',
    description: 'Navigate to homepage'
  },
  {
    key: 'a',
    path: '/academics',
    label: 'Academics',
    description: 'View academic programs and courses'
  },
  {
    key: 'e',
    path: '/events',
    label: 'Events',
    description: 'Browse university events and calendar'
  },
  {
    key: 'f',
    path: '/facilities',
    label: 'Facilities',
    description: 'Explore campus facilities and amenities'
  },
  {
    key: 's',
    path: '/student-portal',
    label: 'Student Portal',
    description: 'Access student services and dashboard'
  },
  {
    key: 'r',
    path: '/room-finder',
    label: 'Room Finder',
    description: 'Find and navigate to campus rooms'
  }
]

interface UseKeyboardNavigationOptions {
  enabled?: boolean
  announceNavigation?: boolean
}

export const useKeyboardNavigation = (options: UseKeyboardNavigationOptions = {}) => {
  const { enabled = true, announceNavigation = true } = options
  const router = useRouter()

  const announceToScreenReader = useCallback((message: string) => {
    if (!announceNavigation) return

    // Create or update aria-live region for screen reader announcements
    let announcer = document.getElementById('keyboard-navigation-announcer')
    if (!announcer) {
      announcer = document.createElement('div')
      announcer.id = 'keyboard-navigation-announcer'
      announcer.setAttribute('aria-live', 'polite')
      announcer.setAttribute('aria-atomic', 'true')
      announcer.className = 'sr-only'
      document.body.appendChild(announcer)
    }
    
    // Clear and set new message
    announcer.textContent = ''
    setTimeout(() => {
      announcer!.textContent = message
    }, 100)
  }, [announceNavigation])

  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    // Don't trigger shortcuts when user is typing in inputs, textareas, or contenteditable elements
    const target = event.target as HTMLElement
    const isInputElement = target.matches('input, textarea, [contenteditable="true"], [role="textbox"]')
    
    if (isInputElement || !enabled) {
      return
    }

    // Only trigger on Alt + key combinations for better UX
    if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return
    }

    const key = event.key.toLowerCase()
    const shortcut = navigationShortcuts.find(s => s.key === key)

    if (shortcut) {
      event.preventDefault()
      event.stopPropagation()
      
      // Navigate to the page
      router.push(shortcut.path)
      
      // Announce navigation to screen readers
      announceToScreenReader(`Navigating to ${shortcut.label}: ${shortcut.description}`)
    }
  }, [enabled, router, announceToScreenReader])

  const showShortcutsHelp = useCallback(() => {
    const helpMessage = navigationShortcuts
      .map(shortcut => `Alt+${shortcut.key.toUpperCase()}: ${shortcut.label}`)
      .join('\n')
    
    alert(`Keyboard Navigation Shortcuts:\n\n${helpMessage}\n\nNote: Shortcuts work with Alt+key combination`)
  }, [])

  useEffect(() => {
    if (!enabled) return

    document.addEventListener('keydown', handleKeyPress, { capture: true })

    return () => {
      document.removeEventListener('keydown', handleKeyPress, { capture: true })
    }
  }, [handleKeyPress, enabled])

  // Cleanup announcer on unmount
  useEffect(() => {
    return () => {
      const announcer = document.getElementById('keyboard-navigation-announcer')
      if (announcer) {
        announcer.remove()
      }
    }
  }, [])

  return {
    shortcuts: navigationShortcuts,
    showShortcutsHelp,
    enabled
  }
}

export default useKeyboardNavigation