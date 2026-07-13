import { useEffect, useState } from 'react'
import './header.css'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#productos', label: 'Productos' },
    { href: '#nosotros', label: 'Nosotros' },
    { href: '#ventajas', label: 'Por qué elegirnos' },
    { href: '#contacto', label: 'Contacto' },
  ]

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-row">
        <div className="brand-block">
          <a href="#top" className="brand">
            <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
              <circle cx="32" cy="32" r="30" fill="#3F4A2B"/>
              <path d="M22 18 H42 L40 46 C40 50 36 53 32 53 C28 53 24 50 24 46 Z" fill="#EFE8D8"/>
              <line x1="24.5" y1="26" x2="39.5" y2="26" stroke="#8C3B2B" strokeWidth="1.6" strokeDasharray="3 2.4"/>
              <line x1="24.5" y1="34" x2="39.5" y2="34" stroke="#8C3B2B" strokeWidth="1.6" strokeDasharray="3 2.4"/>
              <circle cx="32" cy="20" r="2.4" fill="#B8862B"/>
            </svg>
            <span>Forrajes <strong>Isidro</strong></span>
          </a>
          <span className="brand-tag">Durango y alrededores</span>
        </div>

          <nav className={`main-nav ${open ? 'open' : ''}`}>
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
            ))}
 
          </nav>

        <button className="menu-toggle" aria-label="Abrir menú" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
