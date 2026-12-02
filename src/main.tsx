import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { initMagnetic } from './lib/magnetic'
import { FieldLineCanvas } from './lib/fieldline'

declare global {
  interface Window {
    FLUX: {
      FieldLineCanvas: new (container: HTMLElement) => { init: () => void }
      Magnetic: typeof initMagnetic
    }
  }
}
window.FLUX = { FieldLineCanvas, Magnetic: initMagnetic }

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
