'use client'

import React from 'react'
import { useKeyboardShortcuts } from '@/components/providers/KeyboardShortcutsProvider'
import { Keyboard, Info, Zap } from 'lucide-react'
import CircuitBoardSVG from './CircuitBoardSVG'

const KeyboardShortcutsDemo: React.FC = () => {
  const { shortcuts, showHelp, enabled } = useKeyboardShortcuts()

  if (!enabled) return null

  return (
    <div className="relative bg-slate-800/90 backdrop-blur-sm rounded-2xl p-8 my-8 border border-slate-700/60 overflow-hidden shadow-2xl">
      <CircuitBoardSVG className="text-emerald-400/30" animate={true} />
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-transparent to-blue-500/5"></div>
      <div className="relative">
        <div className="flex items-center space-x-4 mb-6">
          <div className="relative p-3 bg-emerald-500/20 rounded-xl backdrop-blur-sm border border-emerald-400/30">
            <Zap className="h-6 w-6 text-emerald-400" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">
              ⚡ <span className="text-emerald-400">ECE</span> Quick Navigation
            </h3>
            <p className="text-sm text-slate-300 font-mono">Electrical & Computer Engineering</p>
          </div>
        </div>

        <p className="text-slate-300 mb-6">
          Navigate instantly across ECE departments using keyboard shortcuts! Press{' '}
          <kbd className="px-2 py-1 text-xs font-semibold font-mono text-slate-200 bg-slate-700 border border-slate-600 rounded shadow-sm">Alt</kbd> + letter combinations:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {shortcuts.map((shortcut) => (
            <div
              key={shortcut.key}
              className="ece-card flex items-center justify-between p-4 rounded-lg group hover:scale-[1.02] transition-all duration-200"
            >
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-white mb-1">
                  {shortcut.label}
                </div>
                <div className="text-xs text-slate-400">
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

        <div className="flex items-center justify-between pt-6 border-t border-slate-700/60">
          <div className="flex items-center space-x-2 text-sm text-slate-400">
            <div className="p-1.5 bg-emerald-500/20 rounded border border-emerald-400/30">
              <Info className="h-4 w-4 text-emerald-400" />
            </div>
            <span>Try pressing <kbd className="px-1.5 py-0.5 text-xs font-mono bg-slate-700 text-slate-200 rounded">Alt+H</kbd> to navigate to Home!</span>
          </div>
          <button
            onClick={showHelp}
            className="btn-electric flex items-center space-x-2 px-4 py-2.5 text-sm font-semibold rounded-lg shadow-sm"
          >
            <Keyboard className="h-4 w-4" />
            <span>View All Shortcuts</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default KeyboardShortcutsDemo
