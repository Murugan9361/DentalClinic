import {
  FaUserMd, FaMicroscope, FaDollarSign, FaShieldAlt,
  FaHeart, FaCalendarCheck
} from 'react-icons/fa'
import { MdThumbUp } from 'react-icons/md'
import './WhyChooseUs.css'

const features = [
  {
    icon: <FaUserMd />,
    title: 'Experienced Dentists',
    desc: 'Our team of 20+ certified dental specialists brings decades of combined expertise to deliver exceptional care.',
    color: '#0ea5e9',
  },
  {
    icon: <FaMicroscope />,
    title: 'Latest Technology',
    desc: 'We invest in cutting-edge dental technology — digital X-rays, laser treatments, and 3D imaging.',
    color: '#14b8a6',
  },
  {
    icon: <FaDollarSign />,
    title: 'Affordable Pricing',
    desc: 'Transparent, competitive pricing with flexible payment plans and insurance support for every budget.',
    color: '#22c55e',
  },
  {
    icon: <FaShieldAlt />,
    title: 'Safe Treatments',
    desc: 'Hospital-grade sterilisation, disposable instruments, and strict safety protocols at every step.',
    color: '#8b5cf6',
  },
  {
    icon: <FaHeart />,
    title: 'Friendly Environment',
    desc: 'A warm, welcoming clinic designed to make even nervous patients feel comfortable and at ease.',
    color: '#ec4899',
  },
  {
    icon: <FaCalendarCheck />,
    title: 'Quick Appointments',
    desc: 'Easy online booking, minimal waiting times, and flexible scheduling including evening & weekend slots.',
    color: '#f59e0b',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="section-alt" id="why-us">
      <div className="container-fluid-custom">
        <div className="section-header-center reveal-on-scroll reveal-up">
          <div className="section-badge">
            <MdThumbUp />
            Why Choose Us
          </div>
          <h2 className="section-title">
            The SmileCare <span>Difference</span>
          </h2>
          <div className="divider"></div>
          <p className="section-subtitle" style={{ marginTop: '16px' }}>
            We don't just treat teeth — we build lasting relationships built on trust, compassion,
            and clinical excellence that keeps patients coming back.
          </p>
        </div>

        <div className="why-grid">
          {features.map((feat, i) => (
            <div
              className="why-card reveal-on-scroll reveal-up"
              key={feat.title}
              style={{ '--feat-color': feat.color, transitionDelay: `${i * 0.08}s` }}
            >
              <div className="why-icon-wrap">
                <div className="why-icon">{feat.icon}</div>
              </div>
              <h3 className="why-title">{feat.title}</h3>
              <p className="why-desc">{feat.desc}</p>
              <div className="why-divider"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
