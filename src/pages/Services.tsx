const services = [
  { num: '01', title: 'Frontend', desc: 'React, Next.js, Vue — интерактивные SPA и PWA' },
  { num: '02', title: 'Backend', desc: 'Node.js, Python — надёжная серверная часть' },
  { num: '03', title: 'UI/UX', desc: 'Figma — проектирование интерфейсов' },
  { num: '04', title: 'SEO', desc: 'Аудит, продвижение, аналитика' },
  { num: '05', title: 'DevOps', desc: 'Docker, CI/CD, облачные сервисы' },
  { num: '06', title: 'Consulting', desc: 'Стратегия и технический консалтинг' },
]

export default function Services() {
  return (
    <section className="page-section">
      <div className="page-inner">
        <span className="label label--lg" style={{ marginBottom: 24, display: 'block' }}>Услуги</span>
        <h1 className="heading-section">Ключевые<br /><span style={{ color: 'var(--action)' }}>услуги</span></h1>
        <div className="action-line" />

        <div className="hairline-grid hairline-grid-3" style={{ marginTop: 48 }}>
          {services.map(s => (
            <div key={s.num} className="card" data-magnetic="card" style={{ display: 'flex', flexDirection: 'column', gap: 16, border: '1px solid rgba(255, 194, 77, .35)', boxShadow: 'inset 0 0 12px rgba(255, 194, 77, .08)' }}>
              <span className="mono" style={{ color: 'var(--action)', fontSize: 13, fontWeight: 500 }}>{s.num}</span>
              <h3 className="title-card">{s.title}</h3>
              <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.6 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
