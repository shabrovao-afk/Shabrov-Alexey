import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import Fullstack2 from '/Fullstack2.png'
import prevsiteconko from '/prevsiteconko.png'
import ShabrovOSite from '/ShabrovO-site.png'
import development from '/development.png'
import GE_VK1 from '/GE-VK1.png'

const projects = [
  { title: 'АНО ДО "ГениУМ"', tech: 'JS (ES6+) + JSX + CSS3 + React Router DOM v6 — Node.js/Express + PostgreSQL', link: 'https://geniym.ru/', img: prevsiteconko, overlay: development },
  { title: 'Сайт политолога, профессора МГУ', tech: 'Vanilla JS/CSS/HTML', link: 'https://shabrovao-afk.github.io/shabrov-site/index.html', img: ShabrovOSite, overlay: development },
  { title: 'Страница VK школы английского GET-Language', tech: 'Design + Build', img: GE_VK1 },
]

const stats = [
  { num: '07', label: 'лет опыта' },
  { num: '50+', label: 'проектов' },
  { num: '100%', label: 'рост трафика' },
  { num: '30+', label: 'клиентов' },
]

export default function Home() {
  const canvasRef = useRef<HTMLDivElement>(null)
  const instanceRef = useRef<unknown | null>(null)

  useEffect(() => {
    const containerEl = canvasRef.current?.parentElement
    if (!containerEl) return

    // @ts-ignore
    if (window.FLUX?.FieldLineCanvas) {
      // @ts-ignore
      instanceRef.current = new window.FLUX.FieldLineCanvas(containerEl)
      // @ts-ignore
      instanceRef.current.init()
    }

    // Cleanup on unmount (navigation away from Home)
    return () => {
      if (instanceRef.current) {
        // @ts-ignore
        instanceRef.current.destroy()
        instanceRef.current = null
      }
    }
  }, [])

  return (
    <section className="page-section" style={{ position: 'relative' }}>
      {/* Field-line canvas background */}
      <div ref={canvasRef} style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        minHeight: '100vh'
      }} />

      <div className="page-inner" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start', paddingTop: 40 }}>
          {/* Left: text */}
          <div style={{ marginTop: 10 }}>
            <span className="label label--lg" style={{ marginBottom: 24, display: 'block' }}>Fullstack Developer</span>
            <h1 className="display-1">
              SHABROV<br />
              <span style={{ color: 'var(--action)' }}>Alexey</span>
            </h1>
            <div className="action-line" />
            <p className="lead">
              Создаю цифровые продукты на стыке технологий и дизайна.
              7 лет в индустрии. 50+ проектов.
            </p>
            <div style={{ display: 'flex', gap: 16, marginTop: 40 }}>
              <Link to="/services" className="btn btn--primary btn--lg" data-magnetic="btn">Смотреть работы</Link>
              <Link to="/contact" className="btn btn--outline btn--lg" data-magnetic="btn">Контакты</Link>
            </div>
          </div>

          {/* Right: photo + stats-grid под фото */}
          <div style={{ width: '100%' }}>
            <img src={Fullstack2} alt="Shabrov Alexey" style={{ width: '100%', height: 'auto', borderRadius: 'var(--r-1)', marginBottom: 6, display: 'block', objectFit: 'cover', maxHeight: 480 }} />
            <div className="stats-grid">
              {stats.map((s, i) => (
                <div key={i} className="stat-card" data-magnetic="card">
                  <div className="stat-number">{s.num}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Projects */}
        <div style={{ marginTop: 80 }}>
          <span className="label" style={{ marginBottom: 24, display: 'block' }}>Избранные проекты</span>
          <div className="hairline-grid hairline-grid-3">
            {projects.map((p, i) => (
              <div key={i} className="card" data-magnetic="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ height: 180, borderRadius: 'var(--r-1)', border: '1px solid var(--line)', overflow: 'hidden', position: 'relative' }}>
                  <img src={p.img} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'grayscale(1) brightness(0.7)', transition: 'filter 300ms var(--ease-inertia)' }} onMouseEnter={(e) => { (e.target as HTMLImageElement).style.filter = 'none'; }} onMouseLeave={(e) => { (e.target as HTMLImageElement).style.filter = 'grayscale(1) brightness(0.7)'; }} />
                  {p.overlay && (
                    <div style={{ position: 'absolute', bottom: 0, right: 0, width: '40%', height: '40%', zIndex: 2, padding: 8, display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end' }}>
                      <img src={p.overlay} alt="В процессе разработки" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
                    </div>
                  )}
                </div>
                {p.link ? (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', textDecoration: 'none', transition: 'color var(--dur-1)' }} onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--action-text)')} onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text)')}>
                    {p.title}
                  </a>
                ) : (
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{p.title}</div>
                )}
                <div style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>{p.tech}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
