import React, { useState } from 'react'
import './Contact.css'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    const errs = {}
    if (!form.name) errs.name = 'Name is required'
    if (!form.email) errs.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.message) errs.message = 'Message is required'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const v = validate()
    if (Object.keys(v).length) {
      setErrors(v)
      return
    }

    setErrors({})
    // simulate submit
    alert('Thanks — your message has been sent. We will contact you soon.')
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="contact-page container mt-5">
      <div className="row">
        <div className="col-md-5">
          <div className="contact-card p-4 mb-4">
            <h2>Contact Us</h2>
            <p className="muted">We'd love to hear from you. Reach out for support, partnerships, or general inquiries.</p>

            <div className="contact-item">
              <strong>Address</strong>
              <div>123 FoodKart Lane, Nashik, Maharashtra, India</div>
            </div>

            <div className="contact-item">
              <strong>Phone</strong>
              <div>+91 91124 91125</div>
            </div>

            <div className="contact-item">
              <strong>Email</strong>
              <div>support@foodkart.example</div>
            </div>

            <div className="contact-item">
              <strong>Business Hours</strong>
              <div>Mon - Sun: 9:00 AM - 9:00 PM</div>
            </div>

            <div className="contact-item mt-3">
              <strong>Vendor Support</strong>
              <div>vendors@foodkart.example</div>
            </div>
          </div>
        </div>

        <div className="col-md-7">
          <div className="contact-form-card p-4">
            <h3>Send a Message</h3>
            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input name="name" value={form.name} onChange={handleChange} className={`form-control ${errors.name ? 'is-invalid' : ''}`} />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input name="email" value={form.email} onChange={handleChange} className={`form-control ${errors.email ? 'is-invalid' : ''}`} />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Subject</label>
                <input name="subject" value={form.subject} onChange={handleChange} className="form-control" />
              </div>

              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea name="message" value={form.message} onChange={handleChange} className={`form-control ${errors.message ? 'is-invalid' : ''}`} rows={6} />
                {errors.message && <div className="invalid-feedback">{errors.message}</div>}
              </div>

              <button className="btn btn-primary" type="submit">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
