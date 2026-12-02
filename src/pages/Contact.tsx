import { useState } from 'react'

const contacts = [
  { label: 'EMAIL', value: 'hello@shabrov.dev' },
  { label: 'GITHUB', value: 'github.com/shabrov' },
  { label: 'TELEGRAM', value: '@shabrov' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section className="page-section">
      <div className="page-inner">
        <span className="label label--lg" style={{ marginBottom: 24, display: 'block' }}>Связаться</span>
        <h1 className="heading-section">LET'S<br /><span style={{ color: 'var(--action)' }}>TALK</span></h1>
        <div className="action-line" />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', marginTop: 48 }}>
          {/* Contact info */}
          <div>
            <p className="lead" style={{ marginBottom: 40 }}>
              Готов обсудить ваш проект. Отвечаю в течение 24 часов.
            </p>

            <div className="hairline-grid" style={{ display: 'grid' }}>
              {contacts.map((c, i) => (
                <div key={i} className="card" data-magnetic="card" style={{ padding: '16px 20px', display: 'flex', gap: 16, alignItems: 'center' }}>
                  <span className="mono" style={{ color: 'var(--text-3)', fontSize: 10, letterSpacing: '.04em', minWidth: 80 }}>{c.label}</span>
                  <span style={{ fontSize: 13, color: 'var(--text-2)' }}>{c.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="card" data-magnetic="card" style={{ padding: 32 }}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '80px 0' }}>
                <span className="label" style={{ color: 'var(--success)', display: 'block', marginBottom: 16 }}>✓</span>
                <div style={{ fontSize: 18, fontWeight: 600 }}>СООБЩЕНИЕ ОТПРАВЛЕНО</div>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 3000); }}
                style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
              >
                <input className="input" type="text" placeholder="ИМЯ" required />
                <input className="input" type="email" placeholder="EMAIL" required />
                <select className="input" style={{ color: 'var(--text-3)' }}>
                  <option value="" disabled>Категория</option>
                  <option>Разработка</option>
                  <option>Дизайн</option>
                  <option>SEO</option>
                </select>
                <textarea className="input" placeholder="СООБЩЕНИЕ" required />
                <button type="submit" className="btn btn--primary btn--lg" data-magnetic="btn" style={{ width: '100%' }}>ОТПРАВИТЬ</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
