export default function Home() {
  return (
    <section className="page-section">
      <div className="page-inner">
        <div className="home-grid">
          <div>
            <div className="section-label">Fullstack Developer</div>
            <h1 className="hero-title">
              SHABROV<br />
              <span className="gold">Alexey</span>
            </h1>
            <div className="gold-line"></div>
            <p className="hero-subtitle">
              Создаю цифровые продукты на стыке технологий и дизайна. 
              7 лет в индустрии. 50+ проектов.
            </p>
            <div className="hero-buttons">
              <a href="/services" className="btn-primary">Смотреть работы</a>
              <a href="/contact" className="btn-outline">Контакты</a>
            </div>
          </div>

          <div>
            <div className="hero-image-wrapper">
              <img
                src="/photo.webp"
                alt="Shabrov Alexey"
                className="hero-image"
              />
            </div>
            <div className="stats-grid">
              {[
                { num: '07', label: 'лет опыта' },
                { num: '50+', label: 'проектов' },
                { num: '340%', label: 'рост трафика' },
                { num: '30+', label: 'клиентов' },
              ].map((s, i) => (
                <div key={i} className="stat-card">
                  <div className="stat-number">{s.num}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="projects-block">
          <div className="projects-label">Избранные проекты</div>
          <div className="projects-grid">
            {[
              { title: 'E-Commerce', tech: 'React + Node.js' },
              { title: 'SaaS Platform', tech: 'Next.js + Postgres' },
              { title: 'Brand Identity', tech: 'Design + Code' },
            ].map((p, i) => (
              <div key={i} className="project-card">
                <div className="project-preview"></div>
                <div className="project-info">
                  <div className="project-title">{p.title}</div>
                  <div className="project-tech">{p.tech}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
