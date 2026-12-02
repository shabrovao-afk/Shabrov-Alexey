import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Services from './pages/Services'
import Prices from './pages/Prices'
import Contact from './pages/Contact'

export default function App() {
  return (
    <BrowserRouter>
      <header className="site-header">
        <div className="header-logo">Shabrov Alexey</div>
        <nav className="header-nav">
          <a href="/">HOME</a>
          <a href="/services">SERVICES</a>
          <a href="/prices">PRICING</a>
          <a href="/contact">CONTACT</a>
        </nav>
      </header>

      <main className="site-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/prices" element={<Prices />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
