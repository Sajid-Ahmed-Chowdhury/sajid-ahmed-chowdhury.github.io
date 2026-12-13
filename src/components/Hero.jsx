import { ArrowDownRight, Mail, MapPin, Sparkles } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'
import heroPortrait from '../../images/Gemini_Generated_Image_rvk81nrvk81nrvk8.jpeg'

export default function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="hero-glow hero-glow--one" /><div className="hero-glow hero-glow--two" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span /><span>HELLO, I'M</span></div>
          <h1>{personalInfo.name}</h1>
          <p className="hero-role">{personalInfo.title} <span aria-hidden="true">•</span> Statistician <span aria-hidden="true">•</span> Data Analyst</p>
          <h2>Exploring the intersection of <span>Statistics</span>, <span>Technology</span> &amp; <span>Programming.</span></h2>
          <p className="hero-description">An undergraduate Statistics student at the University of Dhaka, passionate about analytical thinking, programming, technology, and building meaningful digital experiences.</p>
          <div className="hero-actions">
            <a className="button button--primary" href="#projects">Explore My Work <ArrowDownRight size={18} /></a>
            <a className="button button--ghost" href="#contact"><Mail size={18} /> Get In Touch</a>
            {personalInfo.cvUrl && <a className="button button--ghost" href={personalInfo.cvUrl} download><ArrowDownRight size={18} /> Download CV</a>}
          </div>
          <div className="hero-meta">
            <div className="availability"><i /> {personalInfo.status}</div>
            <div className="location"><MapPin size={15} /> {personalInfo.location}</div>
          </div>
        </div>
        <div className="hero-visual" aria-label="Portrait of Syed Sajid Ahmed Chowdhury">
          <div className="orbit orbit--one" /><div className="orbit orbit--two" />
          <div className="portrait-frame">
            <div className="portrait-backdrop" />
            <img src={heroPortrait} alt="Syed Sajid Ahmed Chowdhury" width="322" height="438" fetchPriority="high" />
          </div>
          {/* <div className="floating-badge"><Sparkles size={16} /><div><b>Learning</b><span>Every day</span></div></div> */}
        </div>
      </div>
    </section>
  )
}
