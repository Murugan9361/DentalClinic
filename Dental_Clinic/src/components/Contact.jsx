import {
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock,
  FaFacebook, FaInstagram, FaTwitter, FaWhatsapp, FaYoutube
} from 'react-icons/fa'
import { MdLocationOn } from 'react-icons/md'
import './Contact.css'

const contactDetails = [
  {
    icon: <FaMapMarkerAlt />,
    label: 'Our Address',
    value: '42, MG Road, Near City Mall, Bengaluru, Karnataka - 560001',
    color: '#0ea5e9',
  },
  {
    icon: <FaPhone />,
    label: 'Call Us',
    value: '+91 98765 43210\n+91 80 2345 6789',
    color: '#14b8a6',
  },
  {
    icon: <FaEnvelope />,
    label: 'Email Us',
    value: 'info@smilecare.in\nbooking@smilecare.in',
    color: '#6366f1',
  },
  {
    icon: <FaClock />,
    label: 'Working Hours',
    value: 'Mon – Sat: 9:00 AM – 8:00 PM\nSunday: 10:00 AM – 4:00 PM',
    color: '#f59e0b',
  },
]

const socials = [
  { icon: <FaFacebook />, label: 'Facebook', href: '#', color: '#1877f2' },
  { icon: <FaInstagram />, label: 'Instagram', href: '#', color: '#e1306c' },
  { icon: <FaTwitter />, label: 'Twitter', href: '#', color: '#1da1f2' },
  { icon: <FaWhatsapp />, label: 'WhatsApp', href: '#', color: '#25d366' },
  { icon: <FaYoutube />, label: 'YouTube', href: '#', color: '#ff0000' },
]

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container-fluid-custom">
        {/* Section Header */}
        <div className="section-header-center reveal-on-scroll reveal-up">
          <div className="section-badge">
            <MdLocationOn />
            Contact Us
          </div>
          <h2 className="section-title">
            Get In <span>Touch</span> With Us
          </h2>
          <div className="divider"></div>
          <p className="section-subtitle" style={{ marginTop: '16px' }}>
            Have questions or want to visit us? We're here to help. Reach out anytime
            and our friendly team will respond promptly.
          </p>
        </div>

        <div className="contact-layout">
          {/* Contact Cards */}
          <div className="contact-cards reveal-on-scroll reveal-left">
            {contactDetails.map((item, i) => (
              <div
                className="contact-card reveal-on-scroll reveal-up"
                key={item.label}
                style={{ '--c-color': item.color, transitionDelay: `${i * 0.08}s` }}
              >
                <div className="contact-card-icon" style={{ background: `${item.color}18`, color: item.color }}>
                  {item.icon}
                </div>
                <div className="contact-card-body">
                  <div className="contact-card-label">{item.label}</div>
                  <div className="contact-card-value">
                    {item.value.split('\n').map((line, j) => (
                      <span key={j}>{line}{j < item.value.split('\n').length - 1 && <br />}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Social Links */}
            <div className="contact-social reveal-on-scroll reveal-up" style={{ transitionDelay: '0.35s' }}>
              <div className="contact-social-title">Follow Us On</div>
              <div className="contact-social-icons">
                {socials.map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="social-icon-btn"
                    aria-label={s.label}
                    style={{ '--s-color': s.color }}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="contact-map-wrap reveal-on-scroll reveal-right">
            <div className="contact-map-placeholder">
              <div className="map-pin-animation">
                <div className="map-pin">
                  <FaMapMarkerAlt />
                </div>
                <div className="map-pin-pulse"></div>
                <div className="map-pin-pulse map-pin-pulse-2"></div>
              </div>
              <div className="map-overlay-info">
                <div className="map-clinic-name">SmileCare Dental Clinic</div>
                <div className="map-clinic-address">42, MG Road, Bengaluru - 560001</div>
                <a
                  href="https://maps.google.com/?q=MG+Road+Bengaluru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-custom map-directions-btn"
                >
                  <FaMapMarkerAlt />
                  <span>Get Directions</span>
                </a>
              </div>

              {/* Fake map grid lines */}
              <div className="map-grid">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="map-grid-h" style={{ top: `${(i + 1) * 16}%` }}></div>
                ))}
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="map-grid-v" style={{ left: `${(i + 1) * 16}%` }}></div>
                ))}
              </div>
            </div>

            {/* Quick Info Cards */}
            <div className="map-quick-info">
              <div className="map-quick-card">
                <span>🚗</span>
                <div>
                  <strong>Free Parking</strong>
                  <p>Available on premises</p>
                </div>
              </div>
              <div className="map-quick-card">
                <span>🚇</span>
                <div>
                  <strong>Metro Access</strong>
                  <p>MG Road Metro – 2 min walk</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
