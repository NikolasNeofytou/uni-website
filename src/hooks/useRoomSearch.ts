'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { Room, RoomType } from '@/types/room'
import { searchRooms, filterRooms } from '@/data/rooms'

interface UseRoomSearchProps {
  initialRooms?: Room[]
  debounceMs?: number
}

interface RoomFilters {
  building?: string
  type?: RoomType
  floor?: number
  minCapacity?: number
  accessible?: boolean
}

export function useRoomSearch({ initialRooms = [], debounceMs = 300 }: UseRoomSearchProps = {}) {
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [filters, setFilters] = useState<RoomFilters>({})
  const [isSearching, setIsSearching] = useState(false)

  // Debounce search query
  useEffect(() => {
    setIsSearching(true)
    const timer = setTimeout(() => {
      setDebouncedQuery(query)
      setIsSearching(false)
    }, debounceMs)

    return () => clearTimeout(timer)
  }, [query, debounceMs])

  // Perform search and filtering
  const results = useMemo(() => {
    let rooms = initialRooms

    // Apply text search if query exists
    if (debouncedQuery.trim()) {
      rooms = searchRooms(debouncedQuery)
    }

    // Apply filters
    rooms = filterRooms(rooms, filters)

    return rooms
  }, [initialRooms, debouncedQuery, filters])

  const updateQuery = useCallback((newQuery: string) => {
    setQuery(newQuery)
  }, [])

  const updateFilters = useCallback((newFilters: Partial<RoomFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
  }, [])

  const clearFilters = useCallback(() => {
    setFilters({})
    setQuery('')
  }, [])

  const clearFilter = useCallback((filterKey: keyof RoomFilters) => {
    setFilters(prev => {
      const newFilters = { ...prev }
      delete newFilters[filterKey]
      return newFilters
    })
  }, [])

  return {
    query,
    debouncedQuery,
    filters,
    results,
    isSearching,
    updateQuery,
    updateFilters,
    clearFilters,
    clearFilter,
    hasActiveFilters: Object.keys(filters).length > 0,
    hasQuery: debouncedQuery.trim().length > 0,
    resultCount: results.length
  }
}

// Hook for room suggestions/autocomplete
export function useRoomSuggestions(query: string, maxSuggestions = 5) {
  const [suggestions, setSuggestions] = useState<Room[]>([])

  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([])
      return
    }

    const results = searchRooms(query).slice(0, maxSuggestions)
    setSuggestions(results)
  }, [query, maxSuggestions])

  return suggestions
}

// Hook for recent searches (localStorage)
export function useRecentSearches(maxRecent = 5) {
  const [recentSearches, setRecentSearches] = useState<string[]>([])

  useEffect(() => {
    try {
      const stored = localStorage.getItem('room-finder-recent-searches')
      if (stored) {
        setRecentSearches(JSON.parse(stored))
      }
    } catch (error) {
      console.warn('Failed to load recent searches:', error)
    }
  }, [])

  const addRecentSearch = useCallback((query: string) => {
    if (!query.trim()) return

    setRecentSearches(prev => {
      const filtered = prev.filter(search => search !== query)
      const updated = [query, ...filtered].slice(0, maxRecent)
      
      try {
        localStorage.setItem('room-finder-recent-searches', JSON.stringify(updated))
      } catch (error) {
        console.warn('Failed to save recent searches:', error)
      }
      
      return updated
    })
  }, [maxRecent])

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([])
    try {
      localStorage.removeItem('room-finder-recent-searches')
    } catch (error) {
      console.warn('Failed to clear recent searches:', error)
    }
  }, [])

  return {
    recentSearches,
    addRecentSearch,
    clearRecentSearches
  }
}