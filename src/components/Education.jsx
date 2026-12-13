import { GraduationCap, School } from 'lucide-react'
import { education } from '../data/education'
import SectionHeader from './SectionHeader'

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <SectionHeader kicker="02 / EDUCATION" title="My Academic Journey" subtext="An education shaped by discipline, curiosity, and continuous growth." />
        <div className="timeline">
          {education.map((item, index) => (
            <article className="timeline-item reveal" key={item.institution}>
              <div className="timeline-marker">{index === 0 ? <GraduationCap size={20} /> : <School size={20} />}</div>
              <div className="timeline-card">
                <div className="timeline-top"><span>{item.level}</span><time>{item.period}</time></div>
                <h3>{item.institution}</h3>
                {item.department && <p>{item.department}</p>}
                <div className="timeline-meta"><b>{item.degree}</b><span>{item.status}</span></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
