import {
  FaTooth, FaFacebook, FaInstagram, FaTwitter,
  FaWhatsapp, FaYoutube, FaPhone, FaEnvelope,
  FaMapMarkerAlt, FaHeart, FaArrowUp
} from 'react-icons/fa'
import { useState, useEffect } from 'react'
import './Footer.css'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Gallery', href: '#before-after' },
  { label: 'Patient Reviews', href: '#reviews' },
  { label: 'Book Appointment', href: '#appointment' },
  { label: 'Contact Us', href: '#contact' },
]

const serviceLinks = [
  { label: 'Teeth Whitening', href: '#services' },
  { label: 'Dental Implants', href: '#services' },
  { label: 'Root Canal Treatment', href: '#services' },
  { label: 'Braces & Aligners', href: '#services' },
  { label: 'Cosmetic Dentistry', href: '#services' },
  { label: 'Kids Dentistry', href: '#services' },
  { label: 'Smile Makeover', href: '#services' },
  { label: 'Tooth Extraction', href: '#services' },
]

const socials = [
  { icon: <FaFacebook />, href: '#', label: 'Facebook' },
  { icon: <FaInstagram />, href: '#', label: 'Instagram' },
  { icon: <FaTwitter />, href: '#', label: 'Twitter' },
  { icon: <FaWhatsapp />, href: '#', label: 'WhatsApp' },
  { icon: <FaYoutube />, href: '#', label: 'YouTube' },
]

export default function Footer() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Back to Top */}
      <button
        className={`back-to-top${showTop ? ' visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <FaArrowUp />
      </button>

      <footer className="footer">
        {/* Top Wave */}
        <div className="footer-wave">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
              fill="var(--footer-bg, #0a0f1e)"
            />
          </svg>
        </div>

        <div className="footer-body">
          <div className="container-fluid-custom footer-grid">
            {/* Brand Column */}
            <div className="footer-brand reveal-on-scroll reveal-up" style={{ transitionDelay: '0s' }}>
              <div className="footer-logo">
                <div className="footer-logo-icon"><FaTooth /></div>
                <div className="footer-logo-text">
                  <span className="logo-primary">Smile</span>
                  <span style={{ color: 'white' }}>Care</span>
                </div>
              </div>
              <p className="footer-tagline">
                10+ years of trusted dental excellence. We craft beautiful smiles with
                compassion, precision, and the latest dental technology.
              </p>
              <div className="footer-socials">
                {socials.map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="footer-social-btn"
                    aria-label={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
              {/* Mini Stats */}
              <div className="footer-mini-stats">
                <div className="footer-mini-stat">
                  <span className="fms-value">5K+</span>
                  <span className="fms-label">Patients</span>
                </div>
                <div className="footer-mini-divider"></div>
                <div className="footer-mini-stat">
                  <span className="fms-value">20+</span>
                  <span className="fms-label">Doctors</span>
                </div>
                <div className="footer-mini-divider"></div>
                <div className="footer-mini-stat">
                  <span className="fms-value">4.9★</span>
                  <span className="fms-label">Rating</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-col reveal-on-scroll reveal-up" style={{ transitionDelay: '0.1s' }}>
              <h4 className="footer-col-title">Quick Links</h4>
              <ul className="footer-links">
                {quickLinks.map(link => (
                  <li key={link.label}>
                    <a href={link.href} className="footer-link">
                      <span className="footer-link-arrow">›</span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="footer-col reveal-on-scroll reveal-up" style={{ transitionDelay: '0.2s' }}>
              <h4 className="footer-col-title">Our Services</h4>
              <ul className="footer-links">
                {serviceLinks.map(link => (
                  <li key={link.label}>
                    <a href={link.href} className="footer-link">
                      <span className="footer-link-arrow">›</span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-col reveal-on-scroll reveal-up" style={{ transitionDelay: '0.3s' }}>
              <h4 className="footer-col-title">Contact Us</h4>
              <div className="footer-contact-list">
                <div className="footer-contact-item">
                  <FaMapMarkerAlt className="footer-contact-icon" />
                  <span>42, MG Road, Near City Mall,<br />Bengaluru, Karnataka - 560001</span>
                </div>
                <div className="footer-contact-item">
                  <FaPhone className="footer-contact-icon" />
                  <div>
                    <a href="tel:+919876543210" className="footer-contact-link">+91 98765 43210</a>
                    <br />
                    <a href="tel:+918023456789" className="footer-contact-link">+91 80 2345 6789</a>
                  </div>
                </div>
                <div className="footer-contact-item">
                  <FaEnvelope className="footer-contact-icon" />
                  <div>
                    <a href="mailto:info@smilecare.in" className="footer-contact-link">info@smilecare.in</a>
                    <br />
                    <a href="mailto:booking@smilecare.in" className="footer-contact-link">booking@smilecare.in</a>
                  </div>
                </div>
              </div>

              {/* Newsletter */}
              <div className="footer-newsletter">
                <div className="footer-newsletter-title">Get Dental Tips</div>
                <div className="footer-newsletter-form">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="footer-newsletter-input"
                    aria-label="Newsletter email"
                  />
                  <button className="footer-newsletter-btn" aria-label="Subscribe">
                    <FaEnvelope />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="container-fluid-custom footer-bottom-inner">
            <p className="footer-copy">
              © {new Date().getFullYear()} <span className="gradient-text">SmileCare Dental Clinic</span>.
              All rights reserved. Made with <FaHeart className="footer-heart" /> in India.
            </p>
            <div className="footer-bottom-links">
              <a href="#" className="footer-bottom-link">Privacy Policy</a>
              <span className="footer-bottom-sep">•</span>
              <a href="#" className="footer-bottom-link">Terms of Service</a>
              <span className="footer-bottom-sep">•</span>
              <a href="#" className="footer-bottom-link">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
