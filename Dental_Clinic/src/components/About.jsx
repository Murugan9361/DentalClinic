import { FaHospital, FaUserMd, FaAmbulance, FaAward, FaCheckCircle } from 'react-icons/fa'
import { MdHealthAndSafety, MdStar } from 'react-icons/md'
import clinicImg from '../assets/clinic_interior.png'
import './About.css'

const highlights = [
  { icon: <FaAward />, value: '10+', label: 'Years of Excellence' },
  { icon: <FaUserMd />, value: '20+', label: 'Expert Doctors' },
  { icon: <MdStar />, value: '5000+', label: 'Happy Patients' },
  { icon: <MdHealthAndSafety />, value: '15K+', label: 'Treatments Done' },
]

const features = [
  'State-of-the-art dental equipment',
  'Certified and experienced specialists',
  'Personalised treatment plans',
  '24/7 emergency dental support',
  'Sterilised, hygienic environment',
  'Flexible payment options',
]

export default function About() {
  return (
    <section className="section-alt" id="about">
      <div className="container-fluid-custom about-inner">
        {/* Image Side */}
        <div className="about-image-col reveal-on-scroll reveal-left">
          <div className="about-image-wrap">
            <img src={clinicImg} alt="SmileCare Clinic Interior" className="about-main-img" />
            {/* Experience Badge */}
            <div className="about-exp-badge">
              <div className="about-exp-value">10<sup>+</sup></div>
              <div className="about-exp-label">Years of<br />Excellence</div>
            </div>
          </div>
          {/* Stats row */}
          <div className="about-stats-grid">
            {highlights.map((h, i) => (
              <div className="about-stat-card reveal-on-scroll reveal-scale" key={h.label} style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="about-stat-icon">{h.icon}</div>
                <div className="about-stat-value">{h.value}</div>
                <div className="about-stat-label">{h.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Content Side */}
        <div className="about-content reveal-on-scroll reveal-right">
          <div className="section-badge">
            <FaHospital />
            About Our Clinic
          </div>
          <h2 className="section-title">
            Where <span>Smiles Are</span><br />Crafted with Care
          </h2>
          <div className="divider divider-left" style={{ marginBottom: '24px' }}></div>
          <p className="about-text">
            At <strong>SmileCare Dental Clinic</strong>, we combine 10+ years of expertise with
            the latest dental technology to deliver exceptional oral healthcare. Our team of certified
            specialists is dedicated to making every visit comfortable, efficient, and results-driven.
          </p>
          <p className="about-text">
            From routine check-ups to complete smile transformations, we offer comprehensive dental
            services in a warm, welcoming environment — because your smile deserves the very best.
          </p>

          {/* Features */}
          <ul className="about-features">
            {features.map(f => (
              <li key={f} className="about-feature-item">
                <FaCheckCircle className="about-feature-icon" />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <div className="about-actions">
            <a href="#appointment" className="btn-primary-custom">
              <FaAmbulance />
              <span>Book Appointment</span>
            </a>
            <a href="#services" className="btn-outline-custom">
              <span>Our Services</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
