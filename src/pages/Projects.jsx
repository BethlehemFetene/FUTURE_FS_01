import './Projects.css'

function Projects() {
  const projects = [
    {
      id: 1,
      title: "React Movie Discovery App",
      description: "A dynamic movie discovery application built with React. Features include movie search, detailed movie information, ratings display, and responsive design. Integrates with movie APIs to fetch real-time data.",
      technologies: ["React", "JavaScript", "CSS", "API Integration"],
      github: "https://github.com/BethlehemFetene/react-movie-tutorial",
      demo: "#"
    },
    {
      id: 2,
      title: "Interactive Quiz Application",
      description: "An engaging quiz application with multiple choice questions, score tracking, and instant feedback. Features include timer functionality, progress tracking, and results summary with performance analytics.",
      technologies: ["React", "JavaScript", "CSS", "Local Storage"],
      github: "https://github.com/BethlehemFetene/QuizApp",
      demo: "#"
    },
    {
      id: 3,
      title: "Real-Time Chat Application",
      description: "A dynamic chat application enabling real-time messaging between users. Features include instant message delivery, user authentication, message history, and responsive design for seamless communication.",
      technologies: ["JavaScript", "Socket.io", "HTML", "CSS"],
      github: "https://github.com/BethlehemFetene/ChatApp",
      demo: "#"
    }
  ]

  return (
    <div className="projects">
      <div className="container">
        <h1>My Projects</h1>
        <p className="projects-intro">Here are some of the projects I've worked on during my studies and internship. Each project showcases different skills and technologies.</p>
        <div className="projects-grid">
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                {project.id === 1 && (
                  <div className="project-preview">
                    <div className="preview-icon">🎬</div>
                    <div className="preview-text">Movie App</div>
                  </div>
                )}
                {project.id === 2 && (
                  <div className="project-preview">
                    <div className="preview-icon">🧠</div>
                    <div className="preview-text">Quiz Application</div>
                  </div>
                )}
                {project.id === 3 && (
                  <div className="project-preview">
                    <div className="preview-icon">💬</div>
                    <div className="preview-text">Chat Application</div>
                  </div>
                )}
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="technologies">
                  {project.technologies.map(tech => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.github} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">GitHub</a>
                  {project.demo !== "#" && (
                    <a href={project.demo} className="btn btn-primary" target="_blank" rel="noopener noreferrer">Live Demo</a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Projects