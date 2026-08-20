import { useState, useEffect } from 'react'
import { FaCalendarAlt, FaPhone, FaArrowRight, FaShieldAlt, FaStar, FaUsers, FaPlay, FaTimes } from 'react-icons/fa'
import { MdVerified, MdAutoAwesome } from 'react-icons/md'
import heroBanner    from '../assets/hero_banner.png'
import doctorImg     from '../assets/dentist_doctor.png'
import smilePatient  from '../assets/smile_patient.png'
import dentalTools   from '../assets/dental_tools.png'
import './Hero.css'

const floatingStats = [
  { icon: <FaUsers />,    value: '5000+', label: 'Happy Patients',  color: '#0ea5e9' },
  { icon: <FaStar />,     value: '4.9★',  label: 'Patient Rating',  color: '#f59e0b' },
  { icon: <FaShieldAlt />,value: '10+',   label: 'Years Excellence', color: '#14b8a6' },
]

// Rotating gallery images
const galleryImages = [heroBanner, smilePatient, dentalTools]

export default function Hero() {
  const [imgIdx, setImgIdx]       = useState(0)
  const [showVideo, setShowVideo] = useState(false)

  // Auto-rotate gallery
  useEffect(() => {
    const t = setInterval(() => setImgIdx(i => (i + 1) % galleryImages.length), 4000)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="hero-section" id="home">
      {/* Animated background grid */}
      <div className="hero-grid-bg" aria-hidden="true"></div>

      {/* Background blobs */}
      <div className="hero-blob hero-blob-1"></div>
      <div className="hero-blob hero-blob-2"></div>
      <div className="hero-blob hero-blob-3"></div>

      {/* Orbiting rings */}
      <div className="hero-ring hero-ring-1" aria-hidden="true"></div>
      <div className="hero-ring hero-ring-2" aria-hidden="true"></div>

      <div className="container-fluid-custom hero-inner">
        {/* ── Left Content ── */}
        <div className="hero-content">
          <div className="hero-badge reveal-on-scroll reveal-left">
            <MdVerified className="hero-badge-icon" />
            <span>Trusted by 5000+ Patients</span>
            <span className="hero-badge-dot"></span>
            <MdAutoAwesome style={{ color: '#f59e0b' }} />
            <span style={{ color: '#f59e0b' }}>Top Rated Clinic</span>
          </div>

          <h1 className="hero-title reveal-on-scroll reveal-left" style={{ transitionDelay: '0.1s' }}>
            10+ Years of<br />
            <span className="hero-title-gradient">Trusted Dental</span><br />
            Excellence
          </h1>

          {/* Animated underline */}
          <div className="hero-title-line reveal-on-scroll reveal-left" style={{ transitionDelay: '0.2s' }}></div>

          <p className="hero-subtitle reveal-on-scroll reveal-left" style={{ transitionDelay: '0.3s' }}>
            Experience world-class dental care with cutting-edge technology, compassionate
            doctors, and personalised treatments designed for your perfect smile.
          </p>

          <div className="hero-actions reveal-on-scroll reveal-left" style={{ transitionDelay: '0.4s' }}>
            <a href="#appointment" className="btn-primary-custom hero-btn shimmer-hover">
              <FaCalendarAlt />
              <span>Book Appointment</span>
              <FaArrowRight className="hero-btn-arrow" />
            </a>
            <button className="hero-play-btn" onClick={() => setShowVideo(true)}>
              <div className="hero-play-icon">
                <FaPlay />
                <div className="play-ripple"></div>
                <div className="play-ripple play-ripple-2"></div>
              </div>
              <div className="hero-play-text">
                <span>Watch Our Story</span>
                <small>2 min video</small>
              </div>
            </button>
          </div>

          {/* Trust Row */}
          <div className="hero-trust reveal-on-scroll reveal-left" style={{ transitionDelay: '0.5s' }}>
            <div className="hero-trust-avatars">
              {[1, 5, 9, 11, 14].map(n => (
                <img
                  key={n}
                  src={`https://i.pravatar.cc/40?img=${n}`}
                  alt={`Patient ${n}`}
                  className="trust-avatar"
                />
              ))}
            </div>
            <div className="hero-trust-text">
              <div className="hero-stars-row">
                {'★★★★★'.split('').map((s, i) => (
                  <span key={i} className="hero-star" style={{ animationDelay: `${i * 0.1}s` }}>{s}</span>
                ))}
              </div>
              <span>5,000+ satisfied patients</span>
            </div>
          </div>

          {/* Mini Highlights */}
          <div className="hero-highlights reveal-on-scroll reveal-left" style={{ transitionDelay: '0.6s' }}>
            {['Pain-Free Treatments', 'Modern Technology', '24/7 Emergency'].map((h, i) => (
              <div className="hero-highlight" key={h}>
                <span className="hero-highlight-dot"></span>
                {h}
              </div>
            ))}
          </div>
        </div>

        {/* ── Right Visual ── */}
        <div className="hero-visual reveal-on-scroll reveal-right">
          {/* Main rotating image */}
          <div className="hero-image-wrap">
            {galleryImages.map((img, i) => (
              <img
                key={i}
                src={img}
                alt="SmileCare Dental"
                className={`hero-main-image hero-gallery-img${imgIdx === i ? ' active' : ''}`}
              />
            ))}
            <div className="hero-image-overlay"></div>

            {/* Image dots */}
            <div className="hero-img-dots">
              {galleryImages.map((_, i) => (
                <button
                  key={i}
                  className={`hero-img-dot${imgIdx === i ? ' active' : ''}`}
                  onClick={() => setImgIdx(i)}
                  aria-label={`Image ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Floating Stat Cards */}
          {floatingStats.map((stat, i) => (
            <div
              key={stat.label}
              className={`hero-float-card hero-float-card-${i + 1} glow-hover reveal-on-scroll reveal-scale`}
              style={{ '--card-color': stat.color, transitionDelay: `${0.2 + i * 0.15}s` }}
            >
              <div className="hero-float-icon" style={{ background: `${stat.color}20`, color: stat.color }}>
                {stat.icon}
              </div>
              <div>
                <div className="hero-float-value" style={{ color: stat.color }}>{stat.value}</div>
                <div className="hero-float-label">{stat.label}</div>
              </div>
            </div>
          ))}

          {/* Doctor badge */}
          <div className="hero-doctor-badge reveal-on-scroll reveal-up" style={{ transitionDelay: '0.5s' }}>
            <div className="doctor-badge-img-wrap">
              <img src={doctorImg} alt="Dr. Priya Sharma" className="doctor-badge-img" />
              <div className="doctor-online-dot"></div>
            </div>
            <div>
              <div className="doctor-badge-name">Dr. Priya Sharma</div>
              <div className="doctor-badge-role">Chief Dental Surgeon</div>
              <div className="doctor-badge-status">🟢 Available Now</div>
            </div>
          </div>

          {/* Decorative tooth icon */}
          <div className="hero-deco-circle reveal-on-scroll reveal-scale" style={{ transitionDelay: '0.6s' }}>
            <span>🦷</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero-scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
        <span>Scroll to explore</span>
      </div>

      {/* Video Modal Placeholder */}
      {showVideo && (
        <div className="hero-video-modal" onClick={() => setShowVideo(false)}>
          <div className="hero-video-inner" onClick={e => e.stopPropagation()}>
            <button className="hero-video-close" onClick={() => setShowVideo(false)}><FaTimes /></button>
            <div className="hero-video-placeholder">
              <span>🎬</span>
              <p>Our Story — SmileCare Dental Clinic</p>
              <small>Video coming soon! Book an appointment to visit us.</small>
              <a href="#appointment" className="btn-primary-custom" onClick={() => setShowVideo(false)}>
                Book Appointment
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
