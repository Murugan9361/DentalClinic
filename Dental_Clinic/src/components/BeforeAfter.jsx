import { useState, useRef, useEffect, useCallback } from 'react'
import { MdPhotoLibrary, MdAutoAwesome } from 'react-icons/md'
import { FaArrowLeft, FaArrowRight, FaExpand, FaTimes, FaStar } from 'react-icons/fa'
import { BsArrowsExpandVertical } from 'react-icons/bs'

// ── Images ──────────────────────────────────────────────
import teethWhiteningBa  from '../assets/teeth_whitening_ba.png'
import teethAlignmentBa  from '../assets/teeth_alignment_ba.png'
import implantBa         from '../assets/implant_ba.png'
import veneerBa          from '../assets/veneer_ba.png'
import rootCanalBa       from '../assets/root_canal_ba.png'
import smileMakeover     from '../assets/smile_makeover.png'

import './BeforeAfter.css'

const cases = [
  {
    id: 0,
    title: 'Teeth Whitening',
    desc: 'Professional laser whitening: 8 shades brighter in a single 90-minute session.',
    tag: 'Whitening',
    tagColor: '#0ea5e9',
    duration: '90 mins',
    rating: 4.9,
    treatments: '1 Session',
    image: teethWhiteningBa,
  },
  {
    id: 1,
    title: 'Teeth Alignment',
    desc: 'Advanced orthodontic treatment corrected severe crowding & misalignment perfectly.',
    tag: 'Orthodontics',
    tagColor: '#14b8a6',
    duration: '18 Months',
    rating: 5.0,
    treatments: '3 Sessions',
    image: teethAlignmentBa,
  },
  {
    id: 2,
    title: 'Dental Implants',
    desc: 'Missing teeth replaced with titanium implants that look & feel completely natural.',
    tag: 'Implants',
    tagColor: '#6366f1',
    duration: '3 Months',
    rating: 5.0,
    treatments: '4 Sessions',
    image: implantBa,
  },
  {
    id: 3,
    title: 'Porcelain Veneers',
    desc: 'Hollywood smile transformation with ultra-thin porcelain veneers — zero enamel loss.',
    tag: 'Cosmetic',
    tagColor: '#ec4899',
    duration: '2 Weeks',
    rating: 4.8,
    treatments: '2 Sessions',
    image: veneerBa,
  },
  {
    id: 4,
    title: 'Root Canal + Crown',
    desc: 'Severely decayed tooth saved with painless root canal and natural-looking crown.',
    tag: 'Restorative',
    tagColor: '#f59e0b',
    duration: '1 Week',
    rating: 4.9,
    treatments: '2 Sessions',
    image: rootCanalBa,
  },
  {
    id: 5,
    title: 'Full Smile Makeover',
    desc: 'Complete mouth rehabilitation — whitening, veneers & gum contouring combined.',
    tag: 'Makeover',
    tagColor: '#22c55e',
    duration: '6 Weeks',
    rating: 5.0,
    treatments: '6 Sessions',
    image: smileMakeover,
  },
]

// ── Lightbox ─────────────────────────────────────────────
function Lightbox({ caseItem, onClose, onPrev, onNext }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onPrev, onNext])

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content" onClick={e => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose}><FaTimes /></button>
        <button className="lightbox-prev" onClick={onPrev}><FaArrowLeft /></button>
        <button className="lightbox-next" onClick={onNext}><FaArrowRight /></button>
        <img src={caseItem.image} alt={caseItem.title} className="lightbox-img" />
        <div className="lightbox-info">
          <span className="ba-tag-pill" style={{ background: caseItem.tagColor }}>{caseItem.tag}</span>
          <h3>{caseItem.title}</h3>
          <p>{caseItem.desc}</p>
        </div>
      </div>
    </div>
  )
}

// ── Main Component ───────────────────────────────────────
export default function BeforeAfter() {
  const [current, setCurrent]     = useState(0)
  const [sliderPos, setSliderPos] = useState(50)
  const [dragging, setDragging]   = useState(false)
  const [lightbox, setLightbox]   = useState(false)
  const [animating, setAnimating] = useState(false)
  const containerRef = useRef(null)

  // Reset slider when case changes
  useEffect(() => {
    setSliderPos(50)
    setAnimating(true)
    const t = setTimeout(() => setAnimating(false), 600)
    return () => clearTimeout(t)
  }, [current])

  const getPos = useCallback((e, rect) => {
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    return Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100))
  }, [])

  const onStart = (e) => { e.preventDefault(); setDragging(true) }
  const onMove  = (e) => {
    if (!dragging || !containerRef.current) return
    setSliderPos(getPos(e, containerRef.current.getBoundingClientRect()))
  }
  const onEnd   = () => setDragging(false)

  const goto = (i) => { if (i !== current) setCurrent(i) }
  const prev  = () => goto((current - 1 + cases.length) % cases.length)
  const next  = () => goto((current + 1) % cases.length)
  const c = cases[current]

  return (
    <section className="ba-section" id="before-after">
      {/* Animated background particles */}
      <div className="ba-particles" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="ba-particle" style={{
            left: `${(i * 8.3) % 100}%`,
            animationDelay: `${i * 0.4}s`,
            animationDuration: `${4 + (i % 3)}s`,
            '--pcolor': i % 3 === 0 ? '#0ea5e9' : i % 3 === 1 ? '#14b8a6' : '#6366f1',
          }} />
        ))}
      </div>

      <div className="container-fluid-custom">
        {/* Header */}
        <div className="section-header-center reveal-on-scroll reveal-up">
          <div className="section-badge ba-badge">
            <MdAutoAwesome /> Real Transformations
          </div>
          <h2 className="section-title">
            Before &amp; After <span>Results</span>
          </h2>
          <div className="divider"></div>
          <p className="section-subtitle" style={{ marginTop: 16 }}>
            Drag the slider to reveal the transformation. Real patients, real results — 
            no filters, no editing.
          </p>
        </div>

        {/* Tab Pills */}
        <div className="ba-tabs reveal-on-scroll reveal-up" style={{ transitionDelay: '0.1s' }}>
          {cases.map((c, i) => (
            <button
              key={c.id}
              className={`ba-tab${current === i ? ' active' : ''}`}
              onClick={() => goto(i)}
              style={{ '--tc': c.tagColor }}
            >
              <span className="ba-tab-dot"></span>
              {c.tag}
            </button>
          ))}
        </div>

        {/* Main Layout */}
        <div className="ba-main-layout">
          {/* ── Drag Comparison Slider ── */}
          <div className="ba-slider-col reveal-on-scroll reveal-left">
            <div
              className={`ba-img-container${animating ? ' ba-animating' : ''}${dragging ? ' ba-dragging' : ''}`}
              ref={containerRef}
              onMouseMove={onMove}
              onMouseDown={onStart}
              onMouseUp={onEnd}
              onMouseLeave={onEnd}
              onTouchMove={onMove}
              onTouchStart={onStart}
              onTouchEnd={onEnd}
            >
              {/* AFTER (full) */}
              <img src={c.image} alt={`After - ${c.title}`} className="ba-img-full ba-after" />

              {/* BEFORE (clipped) */}
              <div className="ba-before-clip" style={{ width: `${sliderPos}%` }}>
                <img
                  src={c.image}
                  alt={`Before - ${c.title}`}
                  className="ba-img-full ba-before"
                />
              </div>

              {/* Labels */}
              <div className="ba-label ba-label-before">
                <span className="ba-label-dot ba-dot-before"></span> BEFORE
              </div>
              <div className="ba-label ba-label-after">
                AFTER <span className="ba-label-dot ba-dot-after"></span>
              </div>

              {/* Drag line */}
              <div className="ba-drag-line" style={{ left: `${sliderPos}%` }}>
                <div className="ba-drag-handle"
                  onMouseDown={onStart}
                  onTouchStart={onStart}
                >
                  <FaArrowLeft />
                  <BsArrowsExpandVertical className="ba-handle-mid" />
                  <FaArrowRight />
                </div>
              </div>

              {/* Expand button */}
              <button
                className="ba-expand-btn"
                onClick={() => setLightbox(true)}
                aria-label="View fullscreen"
              >
                <FaExpand />
              </button>

              {/* Glow overlay on after side */}
              <div className="ba-glow-overlay" style={{ left: `${sliderPos}%` }}></div>
            </div>

            {/* Case Meta Bar */}
            <div className="ba-meta-bar">
              <div className="ba-meta-item">
                <span className="ba-meta-icon">⏱️</span>
                <div>
                  <div className="ba-meta-label">Duration</div>
                  <div className="ba-meta-value">{c.duration}</div>
                </div>
              </div>
              <div className="ba-meta-sep"></div>
              <div className="ba-meta-item">
                <span className="ba-meta-icon">🦷</span>
                <div>
                  <div className="ba-meta-label">Visits</div>
                  <div className="ba-meta-value">{c.treatments}</div>
                </div>
              </div>
              <div className="ba-meta-sep"></div>
              <div className="ba-meta-item">
                <span className="ba-meta-icon"><FaStar style={{ color: '#f59e0b' }} /></span>
                <div>
                  <div className="ba-meta-label">Rating</div>
                  <div className="ba-meta-value">{c.rating} / 5.0</div>
                </div>
              </div>
              <div className="ba-meta-sep ba-meta-sep-right"></div>
              <a href="#appointment" className="btn-primary-custom ba-cta-btn">
                Book This Treatment
              </a>
            </div>

            {/* Navigation */}
            <div className="ba-nav-row">
              <button className="ba-arrow-btn" onClick={prev} aria-label="Previous"><FaArrowLeft /></button>
              <div className="ba-progress-pills">
                {cases.map((_, i) => (
                  <button
                    key={i}
                    className={`ba-pill${current === i ? ' active' : ''}`}
                    onClick={() => goto(i)}
                    style={{ '--pc': cases[i].tagColor }}
                    aria-label={`Case ${i + 1}`}
                  />
                ))}
              </div>
              <button className="ba-arrow-btn" onClick={next} aria-label="Next"><FaArrowRight /></button>
            </div>
          </div>

          {/* ── Thumbnail Grid ── */}
          <div className="ba-thumb-col reveal-on-scroll reveal-right">
            <div className="ba-thumb-header">
              <MdPhotoLibrary /> All Cases
            </div>
            <div className="ba-thumb-grid">
              {cases.map((caseItem, i) => (
                <div
                  key={caseItem.id}
                  className={`ba-thumb-card${current === i ? ' active' : ''} reveal-on-scroll reveal-scale`}
                  onClick={() => goto(i)}
                  style={{ '--tc': caseItem.tagColor, transitionDelay: `${i * 0.08}s` }}
                >
                  <div className="ba-thumb-img-wrap">
                    <img src={caseItem.image} alt={caseItem.title} className="ba-thumb-image" />
                    <div className="ba-thumb-overlay">
                      <span
                        className="ba-tag-pill"
                        style={{ background: caseItem.tagColor }}
                      >{caseItem.tag}</span>
                    </div>
                    {current === i && (
                      <div className="ba-thumb-playing">
                        <span></span><span></span><span></span>
                      </div>
                    )}
                  </div>
                  <div className="ba-thumb-info">
                    <div className="ba-thumb-title">{caseItem.title}</div>
                    <div className="ba-thumb-rating">
                      {'★'.repeat(Math.floor(caseItem.rating))}
                      <span className="ba-thumb-rat-val">{caseItem.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Tip Card */}
            <div className="ba-tip-card">
              <div className="ba-tip-icon">💡</div>
              <div>
                <div className="ba-tip-title">Drag to Compare</div>
                <div className="ba-tip-desc">Slide the handle left &amp; right on the main image to reveal the before &amp; after results.</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <Lightbox
          caseItem={c}
          onClose={() => setLightbox(false)}
          onPrev={() => { prev(); }}
          onNext={() => { next(); }}
        />
      )}
    </section>
  )
}
