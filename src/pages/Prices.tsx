export default function Prices() {
  const plans = [
    { name: 'STARTER', price: '30K', features: ['Лендинг', 'Адаптивный', 'Базовое SEO', 'Форма'] },
    { name: 'PROFESSIONAL', price: '80K', popular: true, features: ['Многостраничный', 'CMS', 'Полное SEO', 'Анимации', 'Интеграции'] },
    { name: 'ENTERPRISE', price: '150K+', features: ['Fullstack', 'Личный кабинет', 'API', 'DevOps', 'Поддержка 3 мес.'] },
  ]

  return (
    <section className="page-section">
      <div className="page-inner">
        <div className="section-label">Прайс</div>
        <h1 className="section-title">PRICING</h1>
        <div className="gold-line"></div>

        <div className="pricing-grid">
          {plans.map((p, i) => (
            <div key={i} className={`pricing-card ${p.popular ? 'featured' : ''}`}>
              <div className="pricing-name">{p.name}</div>
              <div className="pricing-amount">{p.price} ₽</div>
              <ul className="pricing-features">
                {p.features.map(f => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a href="/contact" className={`pricing-btn ${p.popular ? 'pricing-btn-gold' : 'pricing-btn-outline'}`}>
                ЗАКАЗАТЬ
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
