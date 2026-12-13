import { useState } from 'react'
import { Code2, Mail, MapPin, Send } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'
import SectionHeader from './SectionHeader'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [notice, setNotice] = useState('')

  const submit = (event) => {
    event.preventDefault()
    if (!form.name || !form.email || !form.subject || !form.message) {
      setNotice('Please complete every field before sending.')
      return
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setNotice('Please enter a valid email address.')
      return
    }
    setNotice('Thanks! Your form is ready for backend or email-service integration.')
  }

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value })

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHeader kicker="06 / CONTACT" title="Let's Connect" subtext="Have an interesting idea, project, or opportunity? I'd love to connect and learn something new." align="center" />
        <div className="contact-grid">
          <aside className="contact-details reveal">
            <h3>Start a conversation</h3>
            <p>I'm always open to thoughtful ideas, meaningful discussions, and learning opportunities.</p>
            <a className="contact-item" href={`mailto:${personalInfo.email}`}><span><Mail size={19} /></span><div><small>Email</small><b>{personalInfo.email}</b></div></a>
            <a className="contact-item" href={personalInfo.github} target="_blank" rel="noreferrer"><span><Code2 size={19} /></span><div><small>GitHub</small><b>{personalInfo.github}</b></div></a>
            <a className="contact-item" href={personalInfo.linkedin} target="_blank" rel="noreferrer"><span><Code2 size={19} /></span><div><small>LinkedIn</small><b>Profile placeholder</b></div></a>
            <div className="contact-item"><span><MapPin size={19} /></span><div><small>Location</small><b>{personalInfo.location}</b></div></div>
          </aside>
          <form className="contact-form reveal" onSubmit={submit} noValidate>
            <div className="form-row"><label>Name<input name="name" value={form.name} onChange={update} placeholder="Your name" autoComplete="name" /></label><label>Email<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" autoComplete="email" /></label></div>
            <label>Subject<input name="subject" value={form.subject} onChange={update} placeholder="What would you like to discuss?" /></label>
            <label>Message<textarea name="message" value={form.message} onChange={update} placeholder="Write your message here..." rows="6" /></label>
            <button className="button button--primary" type="submit">Send Message <Send size={17} /></button>
            {notice && <p className="form-notice" role="status">{notice}</p>}
          </form>
        </div>
      </div>
    </section>
  )
}
