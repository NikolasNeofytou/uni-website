'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'
import { useKeyboardNavigation, NavigationShortcut } from '@/hooks/useKeyboardNavigation'
import { X, Keyboard, Info } from 'lucide-react'
import KeyboardShortcutsNotification from '@/components/ui/KeyboardShortcutsNotification'

interface KeyboardShortcutsContextType {
  shortcuts: NavigationShortcut[]
  showHelp: () => void
  hideHelp: () => void
  isHelpVisible: boolean
  enabled: boolean
  setEnabled: (enabled: boolean) => void
}

const KeyboardShortcutsContext = createContext<KeyboardShortcutsContextType | null>(null)

export const useKeyboardShortcuts = () => {
  const context = useContext(KeyboardShortcutsContext)
  if (!context) {
    throw new Error('useKeyboardShortcuts must be used within KeyboardShortcutsProvider')
  }
  return context
}

interface KeyboardShortcutsProviderProps {
  children: ReactNode
}

export const KeyboardShortcutsProvider: React.FC<KeyboardShortcutsProviderProps> = ({ 
  children 
}) => {
  const [enabled, setEnabled] = useState(true)
  const [isHelpVisible, setIsHelpVisible] = useState(false)
  
  const { shortcuts } = useKeyboardNavigation({ 
    enabled,
    announceNavigation: true 
  })

  const showHelp = () => setIsHelpVisible(true)
  const hideHelp = () => setIsHelpVisible(false)

  const contextValue: KeyboardShortcutsContextType = {
    shortcuts,
    showHelp,
    hideHelp,
    isHelpVisible,
    enabled,
    setEnabled
  }

  return (
    <KeyboardShortcutsContext.Provider value={contextValue}>
      {children}
      
      {/* Floating notification for first-time visitors */}
      <KeyboardShortcutsNotification />
      
      {/* Keyboard Shortcuts Help Modal */}
      {isHelpVisible && (
        <div 
          className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4"
          role="dialog"
          aria-labelledby="shortcuts-title"
          aria-modal="true"
        >
          <div className="bg-slate-800/95 backdrop-blur-md rounded-xl shadow-2xl border border-slate-700/50 max-w-md w-full max-h-[80vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-700/60">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-emerald-500/20 rounded-lg border border-emerald-400/30">
                  <Keyboard className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                </div>
                <div>
                  <h2 id="shortcuts-title" className="text-lg font-semibold text-white">
                    Keyboard Navigation
                  </h2>
                  <p className="text-xs text-slate-300 font-mono">ECE Quick Access</p>
                </div>
              </div>
              <button
                onClick={hideHelp}
                className="p-2 text-slate-400 hover:text-slate-300 hover:bg-slate-700/50 rounded-lg transition-colors"
                aria-label="Close keyboard shortcuts help"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="relative p-4 bg-slate-700/50 rounded-lg mb-6 border border-slate-600/50 overflow-hidden">
                <div className="relative flex items-start space-x-3">
                  <Info className="h-5 w-5 text-emerald-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <p className="text-sm text-slate-300">
                    Use <kbd className="px-2 py-1 text-xs font-semibold font-mono text-slate-200 bg-slate-700 border border-slate-600 rounded shadow-sm">Alt</kbd> + letter keys for instant navigation across ECE departments.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-medium text-slate-300 uppercase tracking-wide">
                  Navigation Shortcuts
                </h3>
                {shortcuts.map((shortcut) => (
                  <div 
                    key={shortcut.key}
                    className="ece-card flex items-center justify-between p-4 rounded-lg hover:scale-[1.02] transition-transform duration-200"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white">
                        {shortcut.label}
                      </div>
                      <div className="text-xs text-slate-400 mt-1">
                        {shortcut.description}
                      </div>
                    </div>
                    <div className="flex items-center space-x-1 ml-3">
                      <kbd className="px-2 py-1 text-xs font-semibold font-mono text-slate-300 bg-slate-700 border border-slate-600 rounded shadow-sm">
                        Alt
                      </kbd>
                      <span className="text-xs text-slate-500">+</span>
                      <kbd className="px-2 py-1 text-xs font-semibold font-mono text-white bg-gradient-to-r from-emerald-500 to-blue-500 border border-emerald-400 rounded shadow-sm">
                        {shortcut.key.toUpperCase()}
                      </kbd>
                    </div>
                  </div>
                ))}
              </div>

              {/* Toggle Section */}
              <div className="mt-6 pt-6 border-t border-slate-700/60">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-white">
                      Enable Keyboard Shortcuts
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Turn off if shortcuts conflict with other tools
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={enabled}
                      onChange={(e) => setEnabled(e.target.checked)}
                      className="sr-only peer"
                      aria-describedby="shortcuts-toggle-description"
                    />
                    <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                  </label>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-slate-700/50 border-t border-slate-600/50 rounded-b-xl">
              <button
                onClick={hideHelp}
                className="w-full px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:ring-offset-2 focus:ring-offset-slate-800"
              >
                Got it!
              </button>
            </div>
          </div>
        </div>
      )}
    </KeyboardShortcutsContext.Provider>
  )
}

export default KeyboardShortcutsProvider
