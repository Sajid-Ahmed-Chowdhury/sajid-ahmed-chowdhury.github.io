import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import brandLogo from '../../images/Gemini_Generated_Image_135rri135rri135r.jpeg'

const links = ['Home', 'About', 'Education', 'Skills', 'Projects', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const sections = links.map((link) => document.getElementById(link.toLowerCase())).filter(Boolean)
      const current = sections.reduce((activeSection, section) => {
        return section.getBoundingClientRect().top <= 150 ? section : activeSection
      }, sections[0])
      if (current) setActive(current.id)
    }
    const onKeyDown = (event) => event.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth > 760 && setOpen(false)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const navigate = (link) => {
    setOpen(false)
    setActive(link.toLowerCase())
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${open ? 'navbar--open' : ''}`}>
      <div className="nav-inner">
        <a className="brand" href="#home" aria-label="Back to home" onClick={() => navigate('Home')}>
          <img className="brand-mark" src={brandLogo} alt="" />
        </a>
        <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={open ? 'nav-links nav-links--open' : 'nav-links'} aria-label="Primary navigation">
          {links.map((link) => (
            <a key={link} className={active === link.toLowerCase() ? 'active' : ''} href={`#${link.toLowerCase()}`} onClick={() => navigate(link)}>{link}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
