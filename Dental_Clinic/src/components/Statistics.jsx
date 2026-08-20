import { useEffect, useRef, useState } from 'react'
import { MdShowChart } from 'react-icons/md'
import './Statistics.css'

const stats = [
  { value: 10, suffix: '+', label: 'Years of Experience', sublabel: 'Trusted dental care since 2014' },
  { value: 5000, suffix: '+', label: 'Happy Patients', sublabel: 'Smiles transformed and counting' },
  { value: 20, suffix: '+', label: 'Expert Doctors', sublabel: 'Board-certified specialists' },
  { value: 15000, suffix: '+', label: 'Successful Treatments', sublabel: 'Procedures completed safely' },
]

function useCountUp(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const animate = (time) => {
      if (!startTime) startTime = time
      const progress = Math.min((time - startTime) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(ease * target))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [target, duration, start])
  return count
}

function StatCard({ stat, index, started }) {
  const count = useCountUp(stat.value, 2200, started)
  const formatted = count >= 1000 ? `${(count / 1000).toFixed(count >= 1000 ? 1 : 0)}K` : count

  return (
    <div
      className="stat-card reveal-on-scroll reveal-up"
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="stat-number">
        {stat.value >= 1000 ? `${(count / 1000).toFixed(1)}K` : count}
        <span className="stat-suffix">{stat.suffix}</span>
      </div>
      <div className="stat-label">{stat.label}</div>
      <div className="stat-sublabel">{stat.sublabel}</div>
      <div className="stat-progress">
        <div
          className="stat-progress-fill"
          style={{ width: started ? '100%' : '0%' }}
        ></div>
      </div>
    </div>
  )
}

export default function Statistics() {
  const [started, setStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStarted(true); observer.disconnect() } },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="stats-section" id="statistics" ref={ref}>
      {/* Background mesh */}
      <div className="stats-mesh"></div>
      <div className="container-fluid-custom">
        <div className="section-header-center reveal-on-scroll reveal-up">
          <div className="section-badge" style={{ background: 'rgba(14,165,233,0.15)', border: '1px solid rgba(14,165,233,0.3)', color: '#0ea5e9' }}>
            <MdShowChart />
            Our Numbers
          </div>
          <h2 className="section-title" style={{ color: 'white' }}>
            Numbers That <span>Speak</span> For Themselves
          </h2>
          <div className="divider"></div>
        </div>

        <div className="stats-grid">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} started={started} />
          ))}
        </div>
      </div>
    </section>
  )
}
