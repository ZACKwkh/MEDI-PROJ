import { useState, useEffect } from 'react'

export const useInView = (ref, options = {}) => {
  const [isInView, setIsInView] = useState(false)
  const { threshold = 0.1, once = true } = options

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          if (once) {
            observer.unobserve(element)
          }
        } else if (!once) {
          setIsInView(false)
        }
      },
      { threshold }
    )

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [ref, threshold, once])

  return isInView
}

