export default function Services() {
  const services = [
    { num: '01', title: 'Frontend', desc: 'React, Next.js, Vue — интерактивные SPA и PWA' },
    { num: '02', title: 'Backend', desc: 'Node.js, Python — надёжная серверная часть' },
    { num: '03', title: 'UI/UX', desc: 'Figma — проектирование интерфейсов' },
    { num: '04', title: 'SEO', desc: 'Аудит, продвижение, аналитика' },
    { num: '05', title: 'DevOps', desc: 'Docker, CI/CD, облачные сервисы' },
    { num: '06', title: 'Consulting', desc: 'Стратегия и технический консалтинг' },
  ]

  return (
    <section className="page-section">
      <div className="page-inner">
        <div className="section-label">Услуги</div>
        <h1 className="section-title">
          WHAT I<br />
          <span style={{ fontStyle: 'italic', fontWeight: 400 }} className="gold">DO BEST</span>
        </h1>
        <div className="gold-line"></div>

        <div className="services-grid">
          {services.map((s) => (
            <div key={s.num} className="service-card">
              <div className="service-number">{s.num}</div>
              <h3 className="service-name">{s.title}</h3>
              <p className="service-text">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
