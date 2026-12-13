import { Code2, BriefcaseBusiness, Mail } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'
import brandLogo from '../../images/Gemini_Generated_Image_135rri135rri135r.jpeg'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand"><a className="brand" href="#home" aria-label="Back to home"><img className="brand-mark" src={brandLogo} alt="" /></a><div><b>{personalInfo.name}</b><small>{personalInfo.title}</small></div></div>
        <nav className="footer-links" aria-label="Footer navigation"><a href="#about">About</a><a href="#education">Education</a><a href="#projects">Projects</a><a href="#contact">Contact</a></nav>
        <div className="footer-social"><a href={personalInfo.github} aria-label="GitHub"><Code2 size={18} /></a><a href={personalInfo.linkedin} aria-label="LinkedIn"><BriefcaseBusiness size={18} /></a><a href={`mailto:${personalInfo.email}`} aria-label="Email"><Mail size={18} /></a></div>
      </div>
      <div className="container footer-bottom"><p>© {new Date().getFullYear()} Syed Sajid Ahmed Chowdhury.</p><p>Designed and developed by Syed Sajid Ahmed Chowdhury.</p></div>
    </footer>
  )
}
