import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          {/* Brand col */}
          <div className="site-footer__col site-footer__brand-col">
            <span className="site-footer__brand">SHABROV</span>
            <span className="site-footer__tagline">Fullstack Developer & Designer</span>
          </div>

          {/* Links col */}
          <div className="site-footer__col">
            <span className="site-footer__heading">Навигация</span>
            <Link to="/" className="site-footer__link">Главная</Link>
            <Link to="/services" className="site-footer__link">Услуги</Link>
            <Link to="/prices" className="site-footer__link">Цены</Link>
            <Link to="/contact" className="site-footer__link">Контакты</Link>
          </div>

          {/* Social col */}
          <div className="site-footer__col">
            <span className="site-footer__heading">Контакты</span>
            <a href="mailto:hello@shabrov.dev" className="site-footer__link">hello@shabrov.dev</a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="site-footer__link">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="site-footer__link">LinkedIn</a>
          </div>
        </div>

        <div className="site-footer__fineprint">
          <div>© 2024 Shabrov Alexey. Все права защищены.</div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
