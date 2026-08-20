import { useState, useEffect } from 'react'
import AOS from 'aos'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import WhyChooseUs from './components/WhyChooseUs'
import BeforeAfter from './components/BeforeAfter'
import Reviews from './components/Reviews'
import Statistics from './components/Statistics'
import AppointmentForm from './components/AppointmentForm'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import useScrollReveal from './hooks/useScrollReveal'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  // Initialize Scroll Reveal custom transitions
  useScrollReveal()

  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      easing: 'ease-out-cubic',
      offset: 60,
    })
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  // Track scroll progress for the progress indicator
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      if (totalScroll > 0) {
        const progress = (window.pageYOffset / totalScroll) * 100
        setScrollProgress(progress)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleDark = () => setDarkMode(d => !d)

  return (
    <div className="app">
      {/* Scroll Progress Bar at the top */}
      <div className="scroll-progress-container">
        <div 
          className="scroll-progress-bar" 
          style={{ width: `${scrollProgress}%` }} 
          role="progressbar" 
          aria-valuenow={scrollProgress} 
          aria-valuemin="0" 
          aria-valuemax="100" 
        />
      </div>

      {/* Premium Custom Mouse Cursor */}
      <CustomCursor />

      <Navbar darkMode={darkMode} toggleDark={toggleDark} />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <BeforeAfter />
      <Statistics />
      <Reviews />
      <AppointmentForm />
      <Contact />
      <Footer />
    </div>
  )
}

export default App

