import './About.css'

const stats = [
  { value: '30+', label: 'Logic Programs Solved' },
  { value: '2', label: 'Full-Stack Projects' },
  { value: '6+', label: 'Technologies Mastered' },
]

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="divider" />
        <p className="section-subtitle">
          My journey, background, and what drives me to build great software
        </p>

        <div className="about__layout">
          {/* Left — story */}
          <div className="about__story">
            <div className="about__story-card glass-card">
              <h3 className="about__story-title">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                My Story
              </h3>
              <p>
                I&apos;m <strong>Sathiya R</strong>, an aspiring Full-Stack Web Developer based in Namakkal, India.
                I bring a unique background in <strong>documentation and data handling</strong> which has sharpened
                my analytical thinking and attention to detail.
              </p>
              <p>
                Currently, I&apos;m intensively upskilling in web development with <strong>React JS</strong> and <strong>Django</strong>,
                while building on a solid foundation of <strong>Java</strong> and <strong>Python</strong> programming.
                I&apos;ve completed over 30 logic-based programs covering recursion, sorting algorithms,
                OOP principles, and data structures.
              </p>
              <p>
                My goal is to combine strong organizational experience with growing full-stack technical
                proficiency to deliver impactful software solutions. I embrace AI-assisted development tools
                like <strong>GitHub Copilot</strong>, <strong>Cursor</strong>, and <strong>Antigravity</strong> to
                ship quality code faster.
              </p>

              <div className="about__tags">
                <span className="tag">🎯 Goal-Oriented</span>
                <span className="tag">🤝 Team Player</span>
                <span className="tag">📖 Continuous Learner</span>
                <span className="tag">⚡ Fast Learner</span>
              </div>
            </div>
          </div>

          {/* Right — stats + location */}
          <div className="about__right">
            <div className="about__stats">
              {stats.map((s) => (
                <div key={s.label} className="stat-card glass-card">
                  <span className="stat-value">{s.value}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>

            <div className="about__location glass-card">
              <div className="location-header">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>Currently Based In</span>
              </div>
              <div className="location-name">Namakkal, Tamil Nadu</div>
              <div className="location-sub">India — Open to Remote Work</div>
            </div>

            <div className="about__availability glass-card">
              <div className="availability-dot" />
              <div>
                <p className="availability-status">Available for Opportunities</p>
                <p className="availability-text">Open to full-time, freelance, and internship roles</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
