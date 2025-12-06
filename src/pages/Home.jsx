import './Home.css'

function Home() {

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-photo-3d"></div>
        <div className="hero-content">
          <div className="profile-section">
            <div className="profile-image">
              <div className="profile-pic-placeholder">
                Your Photo Here
              </div>
              <div className="image-glow"></div>
            </div>
            <div className="profile-text">
              <h1>Hi, I'm <span className="highlight">Bethelehem Fetene</span></h1>
              <p className="hero-subtitle">Full Stack Developer • AI Enthusiast • CS Student</p>
              <div className="quote-section">
                <blockquote className="inspiring-quote">
                  "Code is like poetry - it should be elegant, meaningful, and solve real problems. Every line I write is a step towards building a better digital world."
                </blockquote>
                <cite>- My Philosophy</cite>
              </div>
              <div className="hero-buttons">
                <a href="#about" className="btn btn-primary">Discover My Story</a>
                <a href="/contact" className="btn btn-secondary">Let's Connect</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section id="about" className="about-preview">
        <div className="container">
          <h2>What Drives Me</h2>
          <div className="drives-grid">
            <div className="drive-card">
              <div className="drive-icon">🚀</div>
              <h3>Innovation</h3>
              <p>I believe in pushing boundaries and creating solutions that haven't been imagined yet. Every project is an opportunity to innovate.</p>
            </div>
            <div className="drive-card">
              <div className="drive-icon">💡</div>
              <h3>Problem Solving</h3>
              <p>Complex challenges excite me. I love breaking down big problems into elegant, simple solutions that make a real difference.</p>
            </div>
            <div className="drive-card">
              <div className="drive-icon">🌍</div>
              <h3>Impact</h3>
              <p>Technology should serve humanity. I'm passionate about building applications that improve lives and connect communities.</p>
            </div>
          </div>
        </div>
      </section>
      
      <section className="skills">
        <div className="container">
          <h2>My Technical Arsenal</h2>
          <div className="skills-grid">
            <div className="skill-item react">⚛️ React</div>
            <div className="skill-item js">🟨 JavaScript</div>
            <div className="skill-item python">🐍 Python</div>
            <div className="skill-item java">☕ Java</div>
            <div className="skill-item cpp">⚡ C++</div>
            <div className="skill-item node">🟢 Node.js</div>
            <div className="skill-item mongo">🍃 MongoDB</div>
            <div className="skill-item css">🎨 CSS</div>
            <div className="skill-item html">📄 HTML</div>
            <div className="skill-item git">🔧 Git</div>
          </div>
        </div>
      </section>
      
      <section className="journey">
        <div className="container">
          <h2>My Journey So Far</h2>
          <div className="journey-timeline">
            <div className="timeline-item">
              <div className="timeline-icon">🎓</div>
              <div className="timeline-content">
                <h3>Computer Science Student</h3>
                <p>3rd Year at Addis Ababa University</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-icon">💼</div>
              <div className="timeline-content">
                <h3>Software Development Intern</h3>
                <p>Currently at Future Interns</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-icon">🤖</div>
              <div className="timeline-content">
                <h3>AI Enthusiast</h3>
                <p>Exploring the future of technology</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home