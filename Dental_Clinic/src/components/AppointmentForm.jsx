import { useState } from 'react'
import { FaCalendarAlt, FaUser, FaPhone, FaCommentAlt, FaCheckCircle } from 'react-icons/fa'
import { MdMedicalServices } from 'react-icons/md'
import './AppointmentForm.css'

const services = [
  'Teeth Whitening', 'Dental Implants', 'Root Canal Treatment',
  'Braces & Aligners', 'Cosmetic Dentistry', 'Kids Dentistry',
  'Smile Makeover', 'Tooth Extraction', 'General Check-up', 'Emergency Treatment'
]

export default function AppointmentForm() {
  const [form, setForm] = useState({
    name: '', phone: '', service: '', date: '', message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Valid 10-digit phone required'
    if (!form.service) e.service = 'Please select a service'
    if (!form.date) e.date = 'Please select a date'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1800)
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <section className="section-alt" id="appointment">
      <div className="container-fluid-custom">
        <div className="appointment-layout">
          {/* Left Info Panel */}
          <div className="appointment-info reveal-on-scroll reveal-left">
            <div className="section-badge">
              <FaCalendarAlt />
              Book Appointment
            </div>
            <h2 className="section-title">
              Schedule Your <span>Visit Today</span>
            </h2>
            <div className="divider divider-left" style={{ marginBottom: '24px' }}></div>
            <p className="appointment-desc">
              Take the first step towards your perfect smile. Book an appointment with our
              specialist and get a personalised treatment plan crafted just for you.
            </p>

            <div className="appointment-features">
              {[
                { icon: '⚡', title: 'Quick Confirmation', desc: 'Get appointment confirmed within 30 minutes' },
                { icon: '🔒', title: 'Privacy Protected', desc: 'Your information is completely secure with us' },
                { icon: '🆓', title: 'Free Consultation', desc: 'First consultation is complimentary for new patients' },
                { icon: '📞', title: '24/7 Support', desc: 'Emergency helpline always available for you' },
              ].map(f => (
                <div className="appt-feature" key={f.title}>
                  <span className="appt-feature-icon">{f.icon}</span>
                  <div>
                    <div className="appt-feature-title">{f.title}</div>
                    <div className="appt-feature-desc">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form Panel */}
          <div className="appointment-form-wrap reveal-on-scroll reveal-right">
            {submitted ? (
              <div className="form-success">
                <div className="success-icon-wrap">
                  <FaCheckCircle className="success-icon" />
                  <div className="success-ring"></div>
                </div>
                <h3 className="success-title">Appointment Booked!</h3>
                <p className="success-text">
                  Thank you, <strong>{form.name}</strong>! We've received your appointment request
                  for <strong>{form.service}</strong> on <strong>{form.date}</strong>. Our team will
                  contact you at <strong>{form.phone}</strong> within 30 minutes to confirm.
                </p>
                <button
                  className="btn-primary-custom"
                  onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', service: '', date: '', message: '' }) }}
                >
                  Book Another Appointment
                </button>
              </div>
            ) : (
              <form className="appointment-form" onSubmit={handleSubmit} noValidate>
                <h3 className="form-title">Fill in Your Details</h3>
                <p className="form-subtitle">All fields marked with * are required</p>

                <div className="form-row">
                  <div className={`form-group${errors.name ? ' form-group--error' : ''}`}>
                    <label htmlFor="name">Full Name *</label>
                    <div className="input-wrap">
                      <FaUser className="input-icon" />
                      <input
                        id="name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="form-input"
                        autoComplete="name"
                      />
                    </div>
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>
                  <div className={`form-group${errors.phone ? ' form-group--error' : ''}`}>
                    <label htmlFor="phone">Phone Number *</label>
                    <div className="input-wrap">
                      <FaPhone className="input-icon" />
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        className="form-input"
                        autoComplete="tel"
                      />
                    </div>
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className={`form-group${errors.service ? ' form-group--error' : ''}`}>
                    <label htmlFor="service">Service Required *</label>
                    <div className="input-wrap">
                      <MdMedicalServices className="input-icon" />
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="form-input form-select"
                      >
                        <option value="">Select a service</option>
                        {services.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    {errors.service && <span className="form-error">{errors.service}</span>}
                  </div>
                  <div className={`form-group${errors.date ? ' form-group--error' : ''}`}>
                    <label htmlFor="date">Preferred Date *</label>
                    <div className="input-wrap">
                      <FaCalendarAlt className="input-icon" />
                      <input
                        id="date"
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        min={today}
                        className="form-input"
                      />
                    </div>
                    {errors.date && <span className="form-error">{errors.date}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message (Optional)</label>
                  <div className="input-wrap textarea-wrap">
                    <FaCommentAlt className="input-icon" />
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your concern, symptoms, or any special requirements..."
                      className="form-input form-textarea"
                      rows={4}
                    />
                  </div>
                </div>

                <button type="submit" className="btn-primary-custom form-submit" disabled={loading}>
                  {loading ? (
                    <>
                      <span className="form-spinner"></span>
                      <span>Booking your appointment...</span>
                    </>
                  ) : (
                    <>
                      <FaCalendarAlt />
                      <span>Confirm Appointment</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
