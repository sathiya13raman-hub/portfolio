import { useEffect, useRef, useState } from 'react'
import './Hero.css'

const roles = [
  'Full-Stack Developer',
  'React JS Engineer',
  'Django Developer',
  'Python Programmer',
  'Problem Solver',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    const current = roles[roleIndex]
    const speed = isDeleting ? 50 : 100

    timerRef.current = setTimeout(() => {
      if (!isDeleting) {
        setDisplayed(current.slice(0, displayed.length + 1))
        if (displayed.length + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 1800)
        }
      } else {
        setDisplayed(current.slice(0, displayed.length - 1))
        if (displayed.length === 0) {
          setIsDeleting(false)
          setRoleIndex((prev) => (prev + 1) % roles.length)
        }
      }
    }, speed)

    return () => clearTimeout(timerRef.current)
  }, [displayed, isDeleting, roleIndex])

  return (
    <section id="home" className="hero">
      <div className="hero__particles">
        {[...Array(20)].map((_, i) => (
          <span key={i} className="particle" style={{
            '--delay': `${Math.random() * 5}s`,
            '--size': `${Math.random() * 6 + 2}px`,
            '--x': `${Math.random() * 100}%`,
            '--duration': `${Math.random() * 10 + 8}s`,
          }} />
        ))}
      </div>

      <div className="container hero__content">
        <div className="hero__text fade-in-up">
          <div className="hero__greeting">
            <span className="hero__wave">👋</span>
            <span>Hello, I&apos;m</span>
          </div>

          <h1 className="hero__name">Sathiya R</h1>

          <div className="hero__role">
            <span className="hero__role-prefix">Aspiring </span>
            <span className="hero__typewriter">{displayed}</span>
            <span className="cursor" aria-hidden="true" />
          </div>

          <p className="hero__bio">
            Professional with a background in documentation and data handling,
            currently upskilling in web development with <strong>React JS</strong> &amp; <strong>Django</strong>.
            Combining strong analytical skills with growing full-stack technical proficiency
            to deliver impactful software solutions.
          </p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn-primary" id="hero-view-work-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" rx="1"/>
                <rect x="14" y="3" width="7" height="7" rx="1"/>
                <rect x="3" y="14" width="7" height="7" rx="1"/>
                <rect x="14" y="14" width="7" height="7" rx="1"/>
              </svg>
              View My Work
            </a>
            <a href="#contact" className="btn btn-outline" id="hero-contact-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              Get In Touch
            </a>
          </div>

          <div className="hero__socials">
            <a href="https://github.com/sathiya13raman-hub" target="_blank" rel="noreferrer" className="social-icon" id="hero-github-link" aria-label="GitHub">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
              </svg>
            </a>
            <a href="https://linkedin.com/in/sathiya-raman-3b81603b3" target="_blank" rel="noreferrer" className="social-icon" id="hero-linkedin-link" aria-label="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="mailto:sathiya13.raman@gmail.com" className="social-icon" id="hero-email-link" aria-label="Email">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </a>
          </div>
        </div>

        <div className="hero__avatar fade-in-up" style={{ animationDelay: '0.3s' }}>
          <div className="avatar-ring">
            <div className="avatar-inner">
              <div className="avatar-initials">SR</div>
            </div>
          </div>
          <div className="avatar-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
            <span>Full-Stack Dev</span>
          </div>
          <div className="floating-tag tag-react">React JS</div>
          <div className="floating-tag tag-python">Python</div>
          <div className="floating-tag tag-django">Django</div>
        </div>
      </div>

      <div className="hero__scroll">
        <a href="#about" className="scroll-indicator" id="hero-scroll-link" aria-label="Scroll down">
          <div className="scroll-dot"></div>
        </a>
      </div>
    </section>
  )
}
