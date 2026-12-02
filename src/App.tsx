import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Services from './pages/Services'
import Prices from './pages/Prices'
import Contact from './pages/Contact'
import { useEffect } from 'react'

export default function App() {
  useEffect(() => {
    // Magnetic — one-time init, applies to all pages
    // @ts-ignore
    if (window.FLUX?.Magnetic) {
      // @ts-ignore
      window.FLUX.Magnetic()
    }
  }, [])

  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/prices" element={<Prices />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
