import { Link } from 'react-router-dom'

const plans = [
  { name: 'STARTER', price: '30 000 ₽', features: ['Лендинг', 'Адаптивный', 'Базовое SEO', 'Форма обратной связи'] },
  { name: 'PROFESSIONAL', price: '80 000 ₽', popular: true, features: ['Многостраничный', 'CMS', 'Полное SEO', 'Анимации', 'Интеграции'] },
  { name: 'ENTERPRISE', price: '150 000+ ₽', features: ['Fullstack', 'Личный кабинет', 'API', 'DevOps', 'Поддержка 3 мес.'] },
]

export default function Prices() {
  return (
    <section className="page-section">
      <div className="page-inner">
        <span className="label label--lg" style={{ marginBottom: 24, display: 'block' }}>Прайс</span>
        <h1 className="heading-section">PRICING</h1>
        <div className="action-line" />

        <div className="hairline-grid hairline-grid-3" style={{ marginTop: 48 }}>
          {plans.map((p, i) => (
            <div key={i} className={`card ${p.popular ? 'pricing-featured' : ''}`} data-magnetic="card" style={{ textAlign: 'center', padding: '40px 32px', border: p.popular ? '2px solid var(--action)' : '1px solid var(--line)' }}>
              <span className="label label--lg" style={{ display: 'block', marginBottom: 16, color: p.popular ? 'var(--action)' : 'var(--text-3)' }}>{p.name}</span>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 42, fontWeight: 700, marginBottom: 24 }}>{p.price}</div>
              <ul style={{ listStyle: 'none', textAlign: 'left', marginBottom: 32 }}>
                {p.features.map(f => (
                  <li key={f} style={{ padding: '8px 0', fontSize: 13, color: 'var(--text-2)', borderBottom: '1px solid var(--line)', paddingLeft: 20, position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 0, color: 'var(--action)' }}>→</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className={`btn ${p.popular ? 'btn--primary' : 'btn--outline'}`} data-magnetic="btn" style={{ width: '100%' }}>
                {p.popular ? 'Заказать' : 'Подробнее'}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
