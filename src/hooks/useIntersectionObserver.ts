'use client'

import { useEffect, useRef, useState, useCallback } from 'react'

interface UseIntersectionObserverOptions extends IntersectionObserverInit {
  triggerOnce?: boolean
  skip?: boolean
}

export function useIntersectionObserver({
  threshold = 0,
  root = null,
  rootMargin = '0%',
  triggerOnce = false,
  skip = false
}: UseIntersectionObserverOptions = {}) {
  const [entry, setEntry] = useState<IntersectionObserverEntry>()
  const [isVisible, setIsVisible] = useState(false)
  const elementRef = useRef<HTMLElement>()

  const frozen = entry?.isIntersecting && triggerOnce

  const updateEntry = useCallback(([entry]: IntersectionObserverEntry[]): void => {
    if (!frozen) {
      setEntry(entry)
      setIsVisible(entry.isIntersecting)
    }
  }, [frozen])

  useEffect(() => {
    const node = elementRef.current
    const hasIOSupport = !!window.IntersectionObserver

    if (!hasIOSupport || frozen || skip || !node) return

    const observerParams = { threshold, root, rootMargin }
    const observer = new IntersectionObserver(updateEntry, observerParams)

    observer.observe(node)

    return () => observer.disconnect()
  }, [elementRef, JSON.stringify([threshold, root, rootMargin]), updateEntry, frozen, skip])

  const setRef = useCallback((element: HTMLElement | null) => {
    elementRef.current = element ?? undefined
  }, [])

  return { setRef, entry, isVisible }
}

// Hook for lazy loading images
export function useLazyImage(src: string, placeholder?: string) {
  const [imageSrc, setImageSrc] = useState(placeholder || '')
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)
  const { setRef, isVisible } = useIntersectionObserver({
    triggerOnce: true,
    threshold: 0.1
  })

  useEffect(() => {
    if (isVisible && src) {
      const img = new Image()
      
      img.onload = () => {
        setImageSrc(src)
        setImageLoaded(true)
        setImageError(false)
      }
      
      img.onerror = () => {
        setImageError(true)
        setImageLoaded(false)
      }
      
      img.src = src
    }
  }, [isVisible, src])

  return {
    setRef,
    imageSrc,
    imageLoaded,
    imageError,
    isVisible
  }
}

// Hook for lazy loading content/components
export function useLazyLoad(skip = false) {
  const { setRef, isVisible } = useIntersectionObserver({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: '100px',
    skip
  })

  return { setRef, shouldLoad: isVisible }
}

// Hook for infinite scrolling
export function useInfiniteScroll({
  hasNextPage = false,
  isFetchingNextPage = false,
  fetchNextPage
}: {
  hasNextPage?: boolean
  isFetchingNextPage?: boolean
  fetchNextPage?: () => void
}) {
  const { setRef, isVisible } = useIntersectionObserver({
    threshold: 0.5,
    rootMargin: '100px'
  })

  useEffect(() => {
    if (isVisible && hasNextPage && !isFetchingNextPage && fetchNextPage) {
      fetchNextPage()
    }
  }, [isVisible, hasNextPage, isFetchingNextPage, fetchNextPage])

  return { setRef, isVisible }
}