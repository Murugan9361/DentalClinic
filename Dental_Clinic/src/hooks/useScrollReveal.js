import { useEffect } from 'react'

export default function useScrollReveal() {
  useEffect(() => {
    const observerOptions = {
      root: null, // Viewport
      rootMargin: '0px 0px -10% 0px', // Trigger slightly before element is fully in view
      threshold: 0.1, // 10% visibility
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
          // Optional: stop observing once revealed (only animate once)
          observer.unobserve(entry.target)
        }
      })
    }, observerOptions)

    // Select all elements to reveal
    const revealElements = document.querySelectorAll('.reveal-on-scroll')
    revealElements.forEach((el) => observer.observe(el))

    // Re-check for dynamically added nodes (fallback)
    const handleMutation = () => {
      const currentElements = document.querySelectorAll('.reveal-on-scroll:not(.revealed)')
      currentElements.forEach((el) => observer.observe(el))
    }
    
    const mutationObserver = new MutationObserver(handleMutation)
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
    }
  }, [])
}
