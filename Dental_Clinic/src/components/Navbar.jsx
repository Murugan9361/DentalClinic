import { useState, useEffect } from 'react'
import { FaTooth, FaBars, FaTimes, FaMoon, FaSun, FaPhone } from 'react-icons/fa'
import './Navbar.css'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Gallery', href: '#before-after' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ darkMode, toggleDark }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeLink, setActiveLink] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const handleNavClick = (href) => {
    setActiveLink(href)
    setOpen(false)
  }

  return (
    <>
      <nav className={`navbar-custom${scrolled ? ' navbar-custom--scrolled' : ''}`} id="navbar">
        <div className="container-fluid-custom navbar-inner">
          {/* Logo */}
          <a href="#home" className="navbar-logo" onClick={() => handleNavClick('#home')}>
            <div className="navbar-logo-icon">
              <FaTooth />
            </div>
            <div className="navbar-logo-text">
              <span className="logo-primary">Smile</span>
              <span className="logo-secondary">Care</span>
            </div>
          </a>

          {/* Desktop Links */}
          <ul className="navbar-links">
            {navLinks.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`navbar-link${activeLink === link.href ? ' active' : ''}`}
                  onClick={() => handleNavClick(link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="navbar-actions">
            <button
              className="dark-toggle"
              onClick={toggleDark}
              aria-label="Toggle dark mode"
              title={darkMode ? 'Light Mode' : 'Dark Mode'}
            >
              {darkMode ? <FaSun /> : <FaMoon />}
            </button>
            <a href="#appointment" className="btn-primary-custom navbar-cta">
              <FaPhone />
              <span>Book Now</span>
            </a>
            <button
              className={`hamburger${open ? ' open' : ''}`}
              onClick={() => setOpen(o => !o)}
              aria-label="Toggle menu"
            >
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu${open ? ' mobile-menu--open' : ''}`}>
        <div className="mobile-menu-inner">
          <div className="mobile-logo">
            <div className="navbar-logo-icon">
              <FaTooth />
            </div>
            <div className="navbar-logo-text">
              <span className="logo-primary">Smile</span>
              <span className="logo-secondary">Care</span>
            </div>
          </div>
          <ul className="mobile-links">
            {navLinks.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`mobile-link${activeLink === link.href ? ' active' : ''}`}
                  onClick={() => handleNavClick(link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-menu-footer">
            <button
              className="mobile-dark-toggle"
              onClick={toggleDark}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <FaSun /> : <FaMoon />}
              <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
            
            <a href="#appointment" className="btn-primary-custom mobile-cta" onClick={() => setOpen(false)}>
              <FaPhone />
              <span>Book Appointment</span>
            </a>
          </div>
        </div>
      </div>
      {open && <div className="mobile-overlay" onClick={() => setOpen(false)} />}
    </>
  )
}
