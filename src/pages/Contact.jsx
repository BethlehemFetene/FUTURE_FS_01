import { useState, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [statusMessage, setStatusMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [emailError, setEmailError] = useState('')

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init('8VqDwM_WEkGprrxcw')
  }, [])

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
    
    if (name === 'email') {
      if (value && !validateEmail(value)) {
        setEmailError('Please enter a valid email address')
      } else {
        setEmailError('')
      }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateEmail(formData.email)) {
      setEmailError('Please enter a valid email address')
      return
    }
    
    setIsLoading(true)
    
    try {
      // Send email using EmailJS with correct template variables
      const result = await emailjs.send(
        'service_hgt62yt',
        'template_jm8ktge',
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message
        },
        '8VqDwM_WEkGprrxcw'
      )
      
      console.log('Email sent successfully:', result)
      setStatusMessage('✅ Message sent successfully! Thank you for reaching out. I\'ll get back to you soon.')
      setMessageType('success')
      setFormData({ name: '', email: '', message: '' })
      setEmailError('')
      setTimeout(() => setStatusMessage(''), 5000)
      
    } catch (error) {
      console.error('EmailJS failed:', error)
      
      // Fallback to backend
      try {
        const response = await fetch('http://localhost:5000/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData)
        })
        
        if (response.ok) {
          setStatusMessage('✅ Message saved successfully!')
          setMessageType('success')
          setFormData({ name: '', email: '', message: '' })
          setEmailError('')
          setTimeout(() => setStatusMessage(''), 5000)
        }
      } catch (backendError) {
        setStatusMessage('❌ Failed to send message. Please try again.')
        setMessageType('error')
        setTimeout(() => setStatusMessage(''), 5000)
      }
    }
    
    setIsLoading(false)
  }

  return (
    <div className="contact">
      <div className="animated-bg">
        <div className="bg-shape shape-1"></div>
        <div className="bg-shape shape-2"></div>
        <div className="bg-shape shape-3"></div>
        <div className="bg-shape shape-4"></div>
        <div className="bg-shape shape-5"></div>
        <div className="bg-shape shape-6"></div>
      </div>
      <div className="container">
        <h1>Get In Touch</h1>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Let's Connect</h3>
            <p>
              I'm always excited about new opportunities, collaborations, and interesting projects. 
              Whether you want to discuss a potential role, collaborate on a project, or just chat about tech, 
              I'd love to hear from you!
            </p>
            <div className="contact-details">
              <a href="mailto:bethelehemfetene@gmail.com" className="contact-item clickable">
                <div className="contact-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24">
                    <g transform="translate(4,4) scale(0.67)">
                      <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h.273L12 12.364l10.091-8.543h.273c.904 0 1.636.732 1.636 1.636z" fill="#EA4335"/>
                      <path d="M0 5.457v13.909c0 .904.732 1.636 1.636 1.636h3.819V11.73L12 16.64V12.364L1.909 3.821H1.636A1.636 1.636 0 0 0 0 5.457z" fill="#FBBC04"/>
                      <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64V12.364l10.091-8.543h.273c.904 0 1.636.732 1.636 1.636z" fill="#34A853"/>
                    </g>
                  </svg>
                </div>
                <div>
                  <strong>Email</strong>
                  <p>bethelehemfetene@gmail.com</p>
                </div>
              </a>
              <a href="tel:+251993796677" className="contact-item clickable">
                <div className="contact-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#34A853">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                </div>
                <div>
                  <strong>Phone</strong>
                  <p>+251 99 379 6677</p>
                </div>
              </a>
              <a href="https://www.linkedin.com/in/bethelehem-mamo-9a4043353/?trk=opento_sprofile_topcard" target="_blank" rel="noopener noreferrer" className="contact-item clickable">
                <div className="contact-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#0077B5">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
                <div>
                  <strong>LinkedIn</strong>
                  <p>Connect with me</p>
                </div>
              </a>
              <a href="https://github.com/BethlehemFetene" target="_blank" rel="noopener noreferrer" className="contact-item clickable">
                <div className="contact-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#181717">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </div>
                <div>
                  <strong>GitHub</strong>
                  <p>View my repositories</p>
                </div>
              </a>
            </div>
          </div>
          
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              {emailError && <div className="error-message">{emailError}</div>}
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button 
              type="submit" 
              className={`btn btn-primary ${isLoading ? 'sending' : ''}`} 
              disabled={isLoading || emailError}
            >
              {isLoading ? 'Sending...' : 'Send Message'}
            </button>
            {statusMessage && (
              <div className={`status-message ${messageType}`}>
                {statusMessage}
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact