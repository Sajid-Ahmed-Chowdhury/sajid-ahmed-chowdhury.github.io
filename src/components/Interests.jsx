import { Brain, ChartNoAxesCombined, Cpu, Lightbulb, Puzzle, Terminal } from 'lucide-react'
import SectionHeader from './SectionHeader'

const interests = [
  { icon: Terminal, title: 'Programming & Software Development', text: 'Exploring how code can turn ideas into useful, practical experiences.' },
  { icon: ChartNoAxesCombined, title: 'Statistics & Data Science', text: 'Interested in finding meaning, patterns, and insight within data.' },
  { icon: Puzzle, title: 'Mathematics & Analytical Thinking', text: 'Enjoying logical structures and thoughtful approaches to complex problems.' },
  { icon: Cpu, title: 'Artificial Intelligence', text: 'Curious about intelligent systems and their potential applications.' },
  { icon: Lightbulb, title: 'Technology & Innovation', text: 'Following emerging tools and ideas that shape the digital world.' },
  { icon: Brain, title: 'Problem-Solving', text: 'Motivated by learning new ways to reason through challenges.' },
]

export default function Interests() {
  return (
    <section className="section interests" aria-labelledby="interests-heading">
      <div className="container">
        <SectionHeader kicker="05 / CURIOSITY" title="What I'm Interested In" subtext="Areas I enjoy exploring and continue to learn about." />
        <div className="interest-grid">
          {interests.map(({ icon: Icon, title, text }) => (
            <article className="interest-card reveal" key={title}><div className="interest-icon"><Icon size={22} /></div><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </div>
    </section>
  )
}
