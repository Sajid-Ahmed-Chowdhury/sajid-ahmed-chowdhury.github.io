import { Braces, Code2, Database, Wrench } from 'lucide-react'
import { skills } from '../data/skills'
import SectionHeader from './SectionHeader'

const icons = [Braces, Code2, Wrench, Database]

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <SectionHeader kicker="03 / CAPABILITIES" title="My Technical Skills" subtext="Tools and areas I'm learning and working with." />
        <div className="skills-grid">
          {skills.map((group, index) => {
            const Icon = icons[index]
            return (
              <article className="skill-card reveal" key={group.category}>
                <div className="skill-icon"><Icon size={23} /></div>
                <h3>{group.category}</h3>
                <div className="skill-list">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
