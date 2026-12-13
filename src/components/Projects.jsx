import { ArrowUpRight, Code2 } from 'lucide-react'
import { projects } from '../data/projects'
import SectionHeader from './SectionHeader'

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <SectionHeader kicker="04 / WORK" title="Featured Projects" subtext="Things I've been learning, exploring, and building." align="center" />
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card reveal" key={project.name}>
              <div className={`project-image project-image--${index + 1}`}>
                <div className="project-grid-lines" />
                <span className="project-type">{project.type}</span>
                <div className="project-window"><i /><i /><i /><span /></div>
              </div>
              <div className="project-content">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tech-list">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
                <div className="project-links">
                  {project.github ? (
                    <a href={project.github} aria-label={`GitHub repository for ${project.name}`} target="_blank" rel="noopener noreferrer"><Code2 size={17} /> Repository</a>
                  ) : (
                    <span className="project-link-placeholder"><Code2 size={17} /> Repository coming soon</span>
                  )}
                  {project.live ? (
                    <a href={project.live} aria-label={`Live demo for ${project.name}`} target="_blank" rel="noopener noreferrer"><ArrowUpRight size={17} /> Live Demo</a>
                  ) : (
                    <span className="project-link-placeholder"><ArrowUpRight size={17} /> Demo coming soon</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
