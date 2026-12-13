export default function SectionHeader({ kicker, title, subtext, align = 'left' }) {
  return (
    <div className={`section-header section-header--${align} reveal`}>
      {kicker && <p className="section-kicker">{kicker}</p>}
      <h2>{title}</h2>
      {subtext && <p className="section-subtext">{subtext}</p>}
    </div>
  )
}
