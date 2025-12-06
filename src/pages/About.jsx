import './About.css'

function About() {
  return (
    <div className="about">
      <div className="floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      
      <div className="container">
        <div className="about-hero">
          <h1>Get to Know Me Better</h1>
          <p className="about-intro">Passionate developer, lifelong learner, and AI enthusiast</p>
        </div>
        
        <div className="about-grid">
          <div className="story-card">
            <div className="card-icon">🚀</div>
            <h3>My Story</h3>
            <p>
              I'm Bethelehem, a 3rd year Computer Science student at Addis Ababa University. 
              My journey in tech started with curiosity and has evolved into a passion for 
              creating solutions that matter. Currently interning at Future Interns, 
              I'm constantly learning and growing in the world of full-stack development.
            </p>
          </div>
          
          <div className="passion-card">
            <div className="card-icon">💡</div>
            <h3>What Drives Me</h3>
            <p>
              I believe technology should bridge gaps, not create them. Whether it's 
              building responsive web applications or exploring AI possibilities, 
              I'm driven by the potential to make complex problems simple and 
              accessible to everyone.
            </p>
          </div>
          
          <div className="goals-card">
            <div className="card-icon">🎯</div>
            <h3>My Goals</h3>
            <p>
              To become a full-stack developer who contributes meaningfully to the tech 
              ecosystem. I'm particularly interested in AI integration, user experience, 
              and building scalable applications that can impact lives positively.
            </p>
          </div>
        </div>
        
        <div className="fun-facts">
          <h2>Fun Facts About Me</h2>
          <div className="facts-grid">
            <div className="fact-item">
              <span className="fact-emoji">☕</span>
              <p>Coffee enthusiast - I code better with good coffee!</p>
            </div>
            <div className="fact-item">
              <span className="fact-emoji">📚</span>
              <p>Always learning - Currently exploring machine learning</p>
            </div>
            <div className="fact-item">
              <span className="fact-emoji">🌱</span>
              <p>Growth mindset - I believe every challenge is a learning opportunity</p>
            </div>
            <div className="fact-item">
              <span className="fact-emoji">🌍</span>
              <p>Dream to contribute to global tech solutions</p>
            </div>
          </div>
        </div>
        
        <div className="cta-section">
          <h2>Let's Build Something Amazing Together</h2>
          <p>Ready to collaborate on your next project?</p>
          <div className="cta-buttons">
            <a href="/contact" className="btn btn-primary">Get In Touch</a>
            <a href="/My Resume updated.pdf" className="btn btn-secondary" download>Download Resume</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About