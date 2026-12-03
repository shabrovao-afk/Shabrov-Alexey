const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          {/* Brand col */}
          <div>
            <span className="site-footer__brand">A.SHABROV</span><br />
            <span className="site-footer__tagline">Fullstack Developer & Designer</span>
          </div>

          {/* Links col */}
          <div className="site-footer__col">
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-3)', marginBottom: 16, display: 'block' }}>
              Главная&nbsp;&nbsp;&nbsp;&nbsp;Услуги&nbsp;&nbsp;&nbsp;&nbsp;Цены&nbsp;&nbsp;&nbsp;&nbsp;Контакты
            </span>
          </div>

          {/* Contacts col */}
          <div className="site-footer__col">
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-3)', marginBottom: 12, display: 'block' }}>Контакты:</span>
            <span style={{ fontSize: 14, color: 'var(--text-2)', display: 'flex', flexDirection: 'column', gap: 4 }}>
              <a href="mailto:admin@zakaz@a-shabrov.ru" style={{ color: 'var(--text-2)', textDecoration: 'none' }}>e-mail: admin@zakaz@a-shabrov.ru</a>
              <a href="tel:+79030031529" style={{ color: 'var(--text-2)', textDecoration: 'none' }}>tel: +7 (903) 003-15-29</a>
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 56, paddingTop: 24, borderTop: '1px solid var(--line)', fontSize: 13, lineHeight: 1.6, color: 'var(--text-3)' }}>
          © 2024 Shabrov Alexey. Все права защищены.
        </div>
      </div>
    </footer>
  )
}

export default Footer
