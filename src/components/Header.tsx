import { Link, useLocation } from 'react-router-dom'

const Header = () => {
  const location = useLocation()
  const navItems = [
    { label: 'Главная', path: '/' },
    { label: 'Услуги', path: '/services' },
    { label: 'Цены', path: '/prices' },
    { label: 'Контакты', path: '/contact' },
  ]

  return (
    <header className="site-header">
      <div className="site-header__bar">
        {/* Brand */}
        <Link to="/" className="brand">
          <span className="brand__mark" aria-hidden="true" />
          <span className="brand__word">SHABROV</span>
        </Link>

        {/* Navigation */}
        <nav className="site-nav">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className="site-nav__link"
              aria-current={location.pathname === item.path ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="site-header__actions">
          <Link to="/contact">
            <span className="btn btn--primary btn--sm" data-magnetic="btn">Связаться</span>
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header
