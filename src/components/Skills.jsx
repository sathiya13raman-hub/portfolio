import './Skills.css'

const skillGroups = [
  {
    category: 'Frontend',
    icon: '🎨',
    skills: ['React JS', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    skills: ['Django', 'Python', 'Java', 'REST APIs'],
  },
  {
    category: 'Databases',
    icon: '🗄️',
    skills: ['MySQL', 'MSSQL'],
  },
  {
    category: 'DevOps & Tools',
    icon: '🚀',
    skills: ['Git', 'GitHub', 'Render', 'Railway', 'Netlify'],
  },
  {
    category: 'AI Tools',
    icon: '🤖',
    skills: ['GitHub Copilot', 'Cursor', 'Antigravity'],
  },
  {
    category: 'Core Concepts',
    icon: '🧠',
    skills: ['OOP', 'Data Structures', 'Algorithms', 'File Handling', 'Recursion'],
  },
]

const techLogos = [
  { name: 'React', color: '#61dafb', level: 75 },
  { name: 'Python', color: '#3776ab', level: 80 },
  { name: 'Django', color: '#092e20', level: 70 },
  { name: 'JavaScript', color: '#f7df1e', level: 72 },
  { name: 'Java', color: '#ed8b00', level: 65 },
  { name: 'MySQL', color: '#4479a1', level: 68 },
]

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="divider" />
        <p className="section-subtitle">
          A growing toolkit of technologies I use to build full-stack solutions
        </p>

        <div className="skills__proficiency">
          {techLogos.map((tech) => (
            <div key={tech.name} className="proficiency-item glass-card">
              <div className="proficiency-header">
                <span className="proficiency-name">{tech.name}</span>
                <span className="proficiency-percent">{tech.level}%</span>
              </div>
              <div className="proficiency-bar">
                <div
                  className="proficiency-fill"
                  style={{
                    '--width': `${tech.level}%`,
                    '--color': tech.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="skills__grid">
          {skillGroups.map((group) => (
            <div key={group.category} className="skill-group glass-card">
              <div className="skill-group__header">
                <span className="skill-group__icon">{group.icon}</span>
                <h3 className="skill-group__title">{group.category}</h3>
              </div>
              <div className="skill-group__tags">
                {group.skills.map((skill) => (
                  <span key={skill} className="tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills__note glass-card">
          <div className="skills__note-icon">📘</div>
          <div>
            <h4>Currently Upskilling</h4>
            <p>Actively building real-world projects with React JS and Django, while solving 30+ logic-based programs in Java &amp; Python covering loops, recursion, sorting algorithms, and string handling.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
