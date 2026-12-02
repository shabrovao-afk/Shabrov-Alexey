import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section className="page-section">
      <div className="page-inner">
        <div className="section-label">Связаться</div>
        <h1 className="section-title">
          LET'S<br />
          <span className="gold" style={{ fontStyle: 'italic', fontWeight: 400 }}>TALK</span>
        </h1>
        <div className="gold-line"></div>

        <div className="contact-grid">
          <div>
            <p className="hero-subtitle">Готов обсудить ваш проект. Отвечаю в течение 24 часов.</p>

            <div>
              {[
                { label: 'EMAIL', value: 'hello@shabrov.dev' },
                { label: 'GITHUB', value: 'github.com/shabrov' },
                { label: 'TELEGRAM', value: '@shabrov' },
              ].map((c, i) => (
                <div key={i} className="contact-item">
                  <span className="contact-label">{c.label}</span>
                  <span className="contact-value">{c.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            {sent ? (
              <div className="contact-form">
                <div className="section-label" style={{ textAlign: 'center' }}>✓</div>
                <div style={{ fontSize: 18, fontWeight: 600, textAlign: 'center', marginTop: 16 }}>СООБЩЕНИЕ ОТПРАВЛЕНО</div>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 3000); }} className="contact-form">
                <input type="text" placeholder="ИМЯ" required />
                <input type="email" placeholder="EMAIL" required />
                <select>
                  <option>Категория</option>
                  <option>Разработка</option>
                  <option>Дизайн</option>
                  <option>SEO</option>
                </select>
                <textarea placeholder="СООБЩЕНИЕ" required />
                <button type="submit" className="contact-submit">ОТПРАВИТЬ</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
