import { useState, useEffect, useRef } from 'react'
import './CustomCursor.css'

export default function CustomCursor() {
  const [cursorType, setCursorType] = useState('default') // 'default' | 'hover' | 'text' | 'slider' | 'hide'
  const [hoverText, setHoverText] = useState('')
  const [isVisible, setIsVisible] = useState(false)
  
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  
  const mousePos = useRef({ x: 0, y: 0 })
  const ringPos = useRef({ x: 0, y: 0 })
  const rafId = useRef(null)

  useEffect(() => {
    // Check if device supports fine hover (desktop/mouse)
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    if (isTouch) return

    setIsVisible(true)

    const onMouseMove = (e) => {
      mousePos.current.x = e.clientX
      mousePos.current.y = e.clientY
      
      // Update dot position immediately
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
      }
    }

    const onMouseOver = (e) => {
      const target = e.target
      if (!target) return

      // Find closest interactive element
      const interactiveEl = target.closest('a, button, input[type="submit"], input[type="button"], .navbar-link, .ba-tab, .ba-arrow-btn, .swiper-button-next, .swiper-button-prev, .swiper-pagination-bullet, .back-to-top')
      const textEl = target.closest('input[type="text"], input[type="email"], input[type="tel"], textarea')
      const sliderContainer = target.closest('.ba-img-container')
      const clickableCard = target.closest('.service-card, .ba-thumb-card, .card-premium, .why-card, .review-card')
      const videoPlayBtn = target.closest('.hero-play-btn')

      if (videoPlayBtn) {
        setCursorType('hover')
        setHoverText('PLAY')
      } else if (sliderContainer) {
        setCursorType('slider')
        setHoverText('DRAG')
      } else if (interactiveEl) {
        setCursorType('hover')
        setHoverText('')
      } else if (textEl) {
        setCursorType('text')
        setHoverText('')
      } else if (clickableCard) {
        setCursorType('hover')
        setHoverText('VIEW')
      } else {
        setCursorType('default')
        setHoverText('')
      }
    }

    const onMouseLeaveWindow = () => {
      setCursorType('hide')
    }

    const onMouseEnterWindow = () => {
      setCursorType('default')
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseleave', onMouseLeaveWindow)
    document.addEventListener('mouseenter', onMouseEnterWindow)

    // Set up requestAnimationFrame loop to animate the ring with lag (Lerp)
    const animateRing = () => {
      const ease = 0.15 // lerp speed (0-1)
      
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * ease
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * ease

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`
      }

      rafId.current = requestAnimationFrame(animateRing)
    }

    rafId.current = requestAnimationFrame(animateRing)

    // Add cursor-none class to body to hide standard cursor
    document.body.classList.add('custom-cursor-active')

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseleave', onMouseLeaveWindow)
      document.removeEventListener('mouseenter', onMouseEnterWindow)
      cancelAnimationFrame(rafId.current)
      document.body.classList.remove('custom-cursor-active')
    }
  }, [])

  if (!isVisible) return null

  return (
    <>
      <div 
        ref={dotRef} 
        className={`custom-cursor-dot cursor-type-${cursorType}`} 
        aria-hidden="true" 
      />
      <div 
        ref={ringRef} 
        className={`custom-cursor-ring cursor-type-${cursorType}`} 
        aria-hidden="true"
      >
        {hoverText && <span className="cursor-text">{hoverText}</span>}
      </div>
    </>
  )
}
