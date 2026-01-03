import './App.css'
import { useEffect, useState } from 'react'

function App() {
  const [formStatus, setFormStatus] = useState('')

  // Cinematic stars + subtle lightning effect in hero background
  useEffect(() => {
    const canvas = document.getElementById('stars')
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Optimize stars for mobile
    const STAR_COUNT = window.innerWidth < 600 ? 70 : 120
    const stars = Array.from({ length: STAR_COUNT }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.4,
      a: Math.random() * 0.7 + 0.3,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
    }))

    let raf
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // rare lightning flash
      const flash = Math.random() < 0.006 ? Math.random() * 0.35 : 0
      if (flash) {
        ctx.fillStyle = `rgba(255,255,255,${flash})`
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      }

      stars.forEach((s) => {
        s.x += s.vx
        s.y += s.vy
        if (s.x < 0) s.x = canvas.width
        if (s.x > canvas.width) s.x = 0
        if (s.y < 0) s.y = canvas.height
        if (s.y > canvas.height) s.y = 0

        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(200,220,255,${s.a})`
        ctx.shadowColor = '#a9b6ff'
        ctx.shadowBlur = 12
        ctx.fill()
        ctx.shadowBlur = 0
      })

      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  // Reveal on scroll + Active nav highlighting
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.15 }
    )
    els.forEach((el) => io.observe(el))

    // Active navigation highlighting
    const navLinks = document.querySelectorAll('.nav-links a')
    const sections = ['about', 'skills', 'timeline', 'projects', 'contact'].map(id => document.getElementById(id))
    const onScroll = () => {
      const y = window.scrollY + 120
      let active = 'about'
      sections.forEach(sec => { if (sec && sec.offsetTop <= y) active = sec.id })
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${active}`))
    }
    window.addEventListener('scroll', onScroll)
    onScroll()

    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  // Custom cursor glow + click burst
  useEffect(() => {
    const cursor = document.createElement('div')
    cursor.className = 'cursor-glow'
    document.body.appendChild(cursor)
    const move = (e) => {
      cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
    }
    const click = (e) => {
      const burst = document.createElement('span')
      burst.className = 'click-burst'
      burst.style.left = e.clientX + 'px'
      burst.style.top = e.clientY + 'px'
      document.body.appendChild(burst)
      setTimeout(() => burst.remove(), 450)
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('click', click)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('click', click)
      cursor.remove()
    }
  }, [])

  // Contact form handler
  const handleFormSubmit = async (e) => {
    e.preventDefault()
    const form = e.target
    const formData = new FormData(form)

    setFormStatus('sending')

    try {
      // Formspree endpoint
      const response = await fetch('https://formspree.io/f/xnngzrwa', {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      })

      if (response.ok) {
        setFormStatus('success')
        form.reset()
        setTimeout(() => setFormStatus(''), 5000)
      } else {
        setFormStatus('error')
      }
    } catch (error) {
      setFormStatus('error')
    }
  }

  return (
    <>
      {/* Floating social panel */}
      <div className="floating-social">
        <a href="mailto:sidhusheshank@gmail.com" aria-label="Email">✉️</a>
        <a href="https://www.linkedin.com/in/sheshank-sidheshwar-b84166252/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
        <a href="https://github.com/sidhushesank" target="_blank" rel="noopener noreferrer" aria-label="GitHub">gh</a>
      </div>

      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">Sheshank&apos;s Portfolio</div>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#timeline">Journey</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <main className="hero">
        {/* FX layer: glow orbs + stars */}
        <div className="fx-layer">
          <div className="glow orb orb-1"></div>
          <div className="glow orb orb-2"></div>
          <div className="glow orb orb-3"></div>
          <canvas id="stars"></canvas>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="title-glow">Sheshank Sidheshwar</span>
          </h1>
          <p className="hero-subtitle">Full-Stack Developer &amp; Computer Science Student</p>
          <p className="hero-description">
            Building innovative web applications with Python, React, Flask, and Machine Learning
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn-primary neon-btn">View Projects</a>
            <a href="/sheshank_sidheshwar_cv's.pdf" download className="btn-secondary neon-outline">Download Resume</a>
            <a href="#contact" className="btn-secondary neon-outline">Contact Me</a>
          </div>
        </div>
      </main>

      <section id="about" className="about reveal">
        <div className="container">
          <h2>About Me</h2>
          <p>
            I&apos;m a computer science student from India passionate about web development, machine learning, and building innovative projects. I have experience with Flask, Python, JavaScript, and creating data-driven applications. Currently seeking entry-level IT positions and building impressive projects that showcase my technical skills and creativity.
          </p>
        </div>
      </section>

      <section id="skills" className="skills-section reveal">
        <div className="container">
          <h2>My Tech Stack</h2>
          <div className="skills-grid">
            <div className="skill-card">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" className="skill-icon" />
              <span>Python</span>
              <div className="skill-meter"><div className="fill" style={{width:'92%'}}></div></div>
            </div>
            <div className="skill-card">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" className="skill-icon" />
              <span>JavaScript</span>
              <div className="skill-meter"><div className="fill" style={{width:'83%'}}></div></div>
            </div>
            <div className="skill-card">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" className="skill-icon" />
              <span>React</span>
              <div className="skill-meter"><div className="fill" style={{width:'80%'}}></div></div>
            </div>
            <div className="skill-card">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg" alt="Flask" className="skill-icon" />
              <span>Flask</span>
              <div className="skill-meter"><div className="fill" style={{width:'85%'}}></div></div>
            </div>
            <div className="skill-card">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="GitHub" className="skill-icon" />
              <span>GitHub</span>
              <div className="skill-meter"><div className="fill" style={{width:'77%'}}></div></div>
            </div>
            <div className="skill-card">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" className="skill-icon" />
              <span>HTML5</span>
              <div className="skill-meter"><div className="fill" style={{width:'93%'}}></div></div>
            </div>
            <div className="skill-card">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" className="skill-icon" />
              <span>CSS3</span>
              <div className="skill-meter"><div className="fill" style={{width:'88%'}}></div></div>
            </div>
            <div className="skill-card">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="MySQL" className="skill-icon" />
              <span>MySQL</span>
              <div className="skill-meter"><div className="fill" style={{width:'70%'}}></div></div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section id="timeline" className="timeline-section reveal">
        <div className="container">
          <h2>My Journey</h2>
          <div className="timeline">
            <div className="tl-item">
              <div className="tl-dot"></div>
              <div className="tl-content">
                <h3>2025 — Stock Market Prediction App</h3>
                <p>Built a full Flask ML app with dashboards, APIs, and 100+ tickers.</p>
              </div>
            </div>
            <div className="tl-item">
              <div className="tl-dot"></div>
              <div className="tl-content">
                <h3>2025 — Anonymous Confession App</h3>
                <p>Deployed social web app with Instagram integration on Render.</p>
              </div>
            </div>
            <div className="tl-item">
              <div className="tl-dot"></div>
              <div className="tl-content">
                <h3>2025 — Credit Card Fraud Detection</h3>
                <p>ML project using LR, RF, GBM to classify fraudulent transactions.</p>
              </div>
            </div>
            <div className="tl-item">
              <div className="tl-dot"></div>
              <div className="tl-content">
                <h3>2024 — Core Skills &amp; Foundations</h3>
                <p>Strengthened Python, Flask, JS/React, SQL, GitHub, and deployment.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="projects reveal">
        <div className="container">
          <h2>Featured Projects</h2>
        <div className="project-grid">
          <div className="project-card reveal">
            <div className="project-image">
              <img src="/stock_market.png" alt="Stock Market Prediction App" />
              <div className="project-overlay">
                <div className="project-buttons">
                  <a href="https://github.com/sidhushesank/stock_prediction_using_ml" target="_blank" rel="noopener noreferrer" className="btn-github"><span>GitHub</span></a>
                  <a href="#" className="btn-live"><span>Live Demo</span></a>
                </div>
              </div>
            </div>
            <div className="project-content">
              <h3>Stock Market Prediction App</h3>
              <p>A comprehensive Flask web application with machine learning models for stock price prediction, featuring interactive dashboards, real-time data analysis, and 100+ stock symbols integration with Alpha Vantage API.</p>
              <div className="tech-stack">
                <span>Python</span><span>Flask</span><span>Machine Learning</span><span>Alpha Vantage API</span><span>Chart.js</span>
              </div>
            </div>
          </div>

          <div className="project-card reveal">
            <div className="project-image">
              <img src="/confession.png" alt="Anonymous Confession App" />
              <div className="project-overlay">
                <div className="project-buttons">
                  <a href="https://github.com/sidhushesank/confession_app" target="_blank" rel="noopener noreferrer" className="btn-github"><span>GitHub</span></a>
                  <a href="https://confession-app-blush.vercel.app/" className="btn-live"><span>Live Demo</span></a>
                </div>
              </div>
            </div>
            <div className="project-content">
              <h3>Anonymous Confession App</h3>
              <p>Social media platform for anonymous feedback collection with Instagram integration, user-friendly interface, and message storage system. Deployed on Render with GitHub integration.</p>
              <div className="tech-stack">
                <span>Flask</span><span>Python</span><span>Instagram API</span><span>Render</span>
              </div>
            </div>
          </div>

          <div className="project-card reveal">
            <div className="project-image">
              <img src="/credit-card-fraud-detection.jpg" alt="Credit Card Fraud Detection" />
              <div className="project-overlay">
                <div className="project-buttons">
                  <a href="https://github.com/sidhushesank/creditcard_fraud_detection_system" target="_blank" rel="noopener noreferrer" className="btn-github"><span>GitHub</span></a>
                  <a href="#" className="btn-live"><span>Live Demo</span></a>
                </div>
              </div>
            </div>
            <div className="project-content">
              <h3>Credit Card Fraud Detection</h3>
              <p>This project uses machine learning techniques to identify fraudulent credit card transactions. It employs models such as Logistic Regression, Random Forest, and Gradient Boosting to classify transactions as legitimate or suspicious, helping to reduce financial losses and enhance security.</p>
              <div className="tech-stack">
                <span>Python</span><span>Machine Learning</span><span>Data Science</span><span>Fraud Detection</span>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      <footer id="contact" className="contact reveal">
        <div className="container">
          <h2>Let&apos;s Connect</h2>
          <p>Ready to collaborate or have questions about my work?</p>

          <div className="contact-form-section">
            <form onSubmit={handleFormSubmit} className="contact-form">
              {/* Optional helpful hidden fields */}
              <input type="hidden" name="_subject" value="Portfolio Contact: New Message" />
              <input type="text" name="_gotcha" style={{ display: 'none' }} />

              <div className="form-row">
                <div className="form-group">
                  <input type="text" name="name" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <input type="email" name="email" placeholder="Your Email" required />
                </div>
              </div>
              <div className="form-group">
                <textarea name="message" placeholder="Your Message" rows="5" required></textarea>
              </div>
              <button type="submit" className="form-submit" disabled={formStatus === 'sending'}>
                {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
              {formStatus === 'success' && <p className="form-status success">Message sent successfully!</p>}
              {formStatus === 'error' && <p className="form-status error">Failed to send message. Please try again.</p>}
            </form>
          </div>

          <div className="contact-links">
            <a href="mailto:sidhusheshank@gmail.com">Email</a>
            <a href="https://www.linkedin.com/in/sheshank-sidheshwar-b84166252/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://github.com/sidhushesank" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="/sheshank_sidheshwar_cv's.pdf" download>Download Resume</a>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
