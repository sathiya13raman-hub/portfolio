import './Education.css'

const education = [
  {
    degree: 'Master of Science',
    field: 'Computational Science',
    institution: 'Info Institute of Engineering',
    location: 'Coimbatore',
    year: '04/2012',
    icon: '🎓',
  },
  {
    degree: 'Bachelor of Science',
    field: 'Computer Science',
    institution: 'Sri Ganesh College of Arts And Science',
    location: 'Salem',
    year: '04/2008',
    icon: '📚',
  },
]

const softSkills = [
  { skill: 'Logical Thinking', icon: '🧩' },
  { skill: 'Time Management', icon: '⏰' },
  { skill: 'Problem Solving', icon: '🔍' },
  { skill: 'Adaptability', icon: '🌱' },
]

const languages = [
  { lang: 'Tamil', level: 'First Language', pct: 100 },
  { lang: 'English', level: 'A2 Elementary', pct: 40 },
]

export default function Education() {
  return (
    <section id="education" className="education">
      <div className="container">
        <h2 className="section-title">Education & Soft Skills</h2>
        <div className="divider" />
        <p className="section-subtitle">
          Academic foundation and personal competencies
        </p>

        <div className="education__layout">
          {/* Education timeline */}
          <div className="education__timeline">
            <h3 className="edu-section-label">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                <path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
              Academic Background
            </h3>
            {education.map((edu, i) => (
              <div key={i} className="timeline-item glass-card">
                <div className="timeline-icon">{edu.icon}</div>
                <div className="timeline-body">
                  <div className="timeline-year">{edu.year}</div>
                  <h4 className="timeline-degree">{edu.degree}: <span>{edu.field}</span></h4>
                  <p className="timeline-institution">{edu.institution} — {edu.location}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Soft skills & languages */}
          <div className="education__right">
            <div className="edu-block">
              <h3 className="edu-section-label">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 00-3-3.87"/>
                  <path d="M16 3.13a4 4 0 010 7.75"/>
                </svg>
                Soft Skills
              </h3>
              <div className="softskills-grid">
                {softSkills.map((s) => (
                  <div key={s.skill} className="softskill-item glass-card">
                    <span className="softskill-icon">{s.icon}</span>
                    <span className="softskill-name">{s.skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="edu-block">
              <h3 className="edu-section-label">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="2" y1="12" x2="22" y2="12"/>
                  <path d="M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/>
                </svg>
                Languages
              </h3>
              <div className="languages-list">
                {languages.map((l) => (
                  <div key={l.lang} className="language-item glass-card">
                    <div className="language-header">
                      <span className="language-name">{l.lang}</span>
                      <span className="language-level">{l.level}</span>
                    </div>
                    <div className="proficiency-bar">
                      <div
                        className="proficiency-fill"
                        style={{ '--width': `${l.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
