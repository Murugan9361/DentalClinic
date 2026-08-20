import { useEffect, useRef, useState } from 'react'
import { MdFormatQuote, MdStar } from 'react-icons/md'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'
import rev1 from '../assets/patient_review1.png'
import rev2 from '../assets/patient_review2.png'
import rev3 from '../assets/patient_review3.png'
import './Reviews.css'

const reviews = [
  {
    name: 'Priya Menon',
    role: 'Teeth Whitening Patient',
    avatar: rev1,
    rating: 5,
    text: 'Very professional doctors and excellent treatment. The teeth whitening results exceeded all my expectations — 8 shades brighter in just one session! The clinic is spotlessly clean and the staff are incredibly warm.',
    treatment: 'Teeth Whitening',
  },
  {
    name: 'Arjun Nair',
    role: 'Dental Implant Patient',
    avatar: rev2,
    rating: 5,
    text: 'My smile completely changed after the implant treatment. Dr. Sharma explained every step clearly and the procedure was completely painless. The implants look and feel exactly like natural teeth. Absolutely worth it!',
    treatment: 'Dental Implants',
  },
  {
    name: 'Kavya Reddy',
    role: 'Family Patient',
    avatar: rev3,
    rating: 5,
    text: 'Best dental clinic experience for my entire family. My kids used to be terrified of dentists but the team here made it a fun, stress-free experience. Now they actually look forward to their check-ups!',
    treatment: 'Kids Dentistry',
  },
  {
    name: 'Ravi Sharma',
    role: 'Braces Patient',
    avatar: rev2,
    rating: 5,
    text: 'After 18 months of aligner treatment, my teeth are perfectly straight. The team monitored my progress closely and always made time for my queries. The results are beyond what I imagined. Highly recommend SmileCare!',
    treatment: 'Braces & Aligners',
  },
  {
    name: 'Deepa Krishnan',
    role: 'Smile Makeover Patient',
    avatar: rev1,
    rating: 5,
    text: 'The smile makeover transformed my confidence completely. Veneers, whitening, and contouring — all done in just two sessions. I get compliments on my smile everywhere I go now. Life-changing experience!',
    treatment: 'Smile Makeover',
  },
  {
    name: 'Suresh Kumar',
    role: 'Root Canal Patient',
    avatar: rev3,
    rating: 5,
    text: 'I was terrified of root canal treatment but the team made it completely painless and quick. Modern rotary technology means no discomfort at all. Brilliant doctors, affordable prices, clean environment. 10/10!',
    treatment: 'Root Canal',
  },
]

function StarRating({ count }) {
  return (
    <div className="review-stars">
      {Array.from({ length: count }).map((_, i) => (
        <MdStar key={i} />
      ))}
    </div>
  )
}

export default function Reviews() {
  const [current, setCurrent] = useState(0)
  const [isAuto, setIsAuto] = useState(true)
  const timerRef = useRef(null)

  const VISIBLE = 3

  const startAuto = () => {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setCurrent(c => (c + 1) % reviews.length)
    }, 4000)
  }

  useEffect(() => {
    if (isAuto) startAuto()
    return () => clearInterval(timerRef.current)
  }, [isAuto])

  const goto = (i) => {
    setCurrent(i)
    setIsAuto(false)
    clearInterval(timerRef.current)
    setTimeout(() => setIsAuto(true), 8000)
  }
  const prev = () => goto((current - 1 + reviews.length) % reviews.length)
  const next = () => goto((current + 1) % reviews.length)

  // Get visible indices (circular)
  const visible = Array.from({ length: VISIBLE }, (_, i) => (current + i) % reviews.length)

  return (
    <section className="section-dark" id="reviews">
      <div className="container-fluid-custom">
        <div className="section-header-center reveal-on-scroll reveal-up">
          <div className="section-badge reviews-badge">
            <MdStar />
            Patient Reviews
          </div>
          <h2 className="section-title" style={{ color: '#f1f5f9' }}>
            What Our Patients <span>Say</span>
          </h2>
          <div className="divider"></div>
          <p className="section-subtitle" style={{ color: '#94a3b8', marginTop: '16px' }}>
            Real stories from our valued patients who trusted us with their smiles.
          </p>
        </div>

        {/* Carousel */}
        <div className="reviews-carousel reveal-on-scroll reveal-scale" style={{ transitionDelay: '0.1s' }}>
          {visible.map((idx, pos) => {
            const rev = reviews[idx]
            return (
              <div
                className={`review-card${pos === 0 ? ' review-card--main' : ''}`}
                key={idx}
              >
                <MdFormatQuote className="review-quote-icon" />
                <p className="review-text">"{rev.text}"</p>
                <div className="review-bottom">
                  <img src={rev.avatar} alt={rev.name} className="review-avatar" />
                  <div className="review-info">
                    <div className="review-name">{rev.name}</div>
                    <div className="review-role">{rev.role}</div>
                    <StarRating count={rev.rating} />
                  </div>
                  <div className="review-treatment-tag">{rev.treatment}</div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Controls */}
        <div className="reviews-controls">
          <button className="ba-arrow reviews-arrow" onClick={prev} aria-label="Previous review">
            <FaArrowLeft />
          </button>
          <div className="ba-dots">
            {reviews.map((_, i) => (
              <button
                key={i}
                className={`ba-dot${current === i ? ' active' : ''}`}
                onClick={() => goto(i)}
                aria-label={`Review ${i + 1}`}
              />
            ))}
          </div>
          <button className="ba-arrow reviews-arrow" onClick={next} aria-label="Next review">
            <FaArrowRight />
          </button>
        </div>
      </div>
    </section>
  )
}
