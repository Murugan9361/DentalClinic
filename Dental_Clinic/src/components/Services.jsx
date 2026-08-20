import {
  FaTooth, FaXRay, FaSmile, FaChild, FaMagic, FaTeethOpen,
  FaGrinStars, FaTools
} from 'react-icons/fa'
import { MdMedicalServices } from 'react-icons/md'
import './Services.css'

const services = [
  {
    icon: <FaSmile />,
    title: 'Teeth Whitening',
    desc: 'Professional laser whitening that brightens your smile by up to 8 shades in a single session.',
    color: '#0ea5e9',
    badge: 'Popular',
  },
  {
    icon: <FaTooth />,
    title: 'Dental Implants',
    desc: 'Permanent tooth replacement with titanium implants that look, feel, and function like natural teeth.',
    color: '#14b8a6',
    badge: 'Premium',
  },
  {
    icon: <FaXRay />,
    title: 'Root Canal Treatment',
    desc: 'Pain-free root canal therapy using advanced rotary technology to save infected teeth.',
    color: '#8b5cf6',
    badge: null,
  },
  {
    icon: <FaTeethOpen />,
    title: 'Braces & Aligners',
    desc: 'Invisible aligners and traditional braces to straighten teeth discreetly and effectively.',
    color: '#f59e0b',
    badge: null,
  },
  {
    icon: <FaMagic />,
    title: 'Cosmetic Dentistry',
    desc: 'Veneers, bonding, and contouring for a flawless, camera-ready smile transformation.',
    color: '#ec4899',
    badge: null,
  },
  {
    icon: <FaChild />,
    title: 'Kids Dentistry',
    desc: 'Gentle, child-friendly dental care that builds healthy habits and removes fear of dentists.',
    color: '#22c55e',
    badge: null,
  },
  {
    icon: <FaGrinStars />,
    title: 'Smile Makeover',
    desc: 'Complete smile redesign combining multiple procedures for a full Hollywood smile transformation.',
    color: '#6366f1',
    badge: 'New',
  },
  {
    icon: <FaTools />,
    title: 'Tooth Extraction',
    desc: 'Safe, minimally invasive extractions with anaesthesia for a comfortable, pain-free experience.',
    color: '#0ea5e9',
    badge: null,
  },
]

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container-fluid-custom">
        <div className="section-header-center reveal-on-scroll reveal-up">
          <div className="section-badge">
            <MdMedicalServices />
            Our Services
          </div>
          <h2 className="section-title">
            Comprehensive <span>Dental Services</span>
          </h2>
          <div className="divider"></div>
          <p className="section-subtitle" style={{ marginTop: '16px' }}>
            From routine check-ups to advanced cosmetic procedures, we provide a full spectrum
            of dental care under one roof with the highest standards.
          </p>
        </div>

        <div className="services-grid">
          {services.map((svc, i) => (
            <div
              className="service-card reveal-on-scroll reveal-up"
              key={svc.title}
              style={{ '--svc-color': svc.color, transitionDelay: `${i * 0.08}s` }}
            >
              {svc.badge && (
                <div className="service-badge" style={{ background: svc.color }}>
                  {svc.badge}
                </div>
              )}
              <div className="service-icon-wrap">
                <div className="service-icon">{svc.icon}</div>
                <div className="service-icon-glow"></div>
              </div>
              <h3 className="service-title">{svc.title}</h3>
              <p className="service-desc">{svc.desc}</p>
              <a href="#appointment" className="service-link">
                Book Now →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
