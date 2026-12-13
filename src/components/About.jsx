import { BrainCircuit, GraduationCap, LineChart, Rocket } from 'lucide-react'
import SectionHeader from './SectionHeader'

export default function About() {
  const cards = [
    { icon: GraduationCap, title: 'Statistics Foundation', text: 'An undergraduate perspective shaped by statistical thinking and academic curiosity.' },
    { icon: BrainCircuit, title: 'Analytical Mind', text: 'Drawn to mathematics, patterns, logical reasoning, and structured problem-solving.' },
    { icon: Rocket, title: 'Learning in Practice', text: 'Developing programming skills through deliberate exploration and practical projects.' },
  ]
  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionHeader kicker="01 / ABOUT" title="About Me" subtext="A little about who I am." />
        <div className="about-grid">
          <div className="about-art reveal">
            <div className="about-orb"><LineChart size={74} strokeWidth={1.2} /></div>
            <div className="about-label"><span>Student</span><b>Developer</b></div>
          </div>
          <div className="about-copy reveal">
            <p className="lead">As an undergraduate <strong>Statistics student at the University of Dhaka</strong>, I am learning to connect analytical thinking with technology to turn questions into clear, practical solutions.</p>
            <p>My interests span mathematics, data, programming, and problem-solving. I enjoy understanding how ideas work, exploring new tools, and gradually building the technical confidence to create meaningful projects.</p>
            <div className="info-cards">
              {cards.map(({ icon: Icon, title, text }) => (
                <article className="info-card" key={title}><Icon size={21} /><div><h3>{title}</h3><p>{text}</p></div></article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
