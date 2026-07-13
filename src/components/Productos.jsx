import { useEffect, useRef, useState } from 'react'
import './productos.css'
import { categorias, productos } from '../data/products.js'

const granel = ['Rastrojo de maíz', 'Esquilmo de milpa', 'Olote molido', 'Pollinaza', 'Zacate seco', 'Cascarilla de arroz']

function formatMXN(n) {
  return n.toLocaleString('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 2 })
}

export default function Productos() {
  const [activa, setActiva] = useState('bovinos')
  const trackRef = useRef(null)

  const lista = productos.filter((p) => p.cat === activa)

  useEffect(() => {
    if (trackRef.current) trackRef.current.scrollTo({ left: 0 })
  }, [activa])

  const scrollBy = (dir) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector('.producto-card')
    const step = card ? card.offsetWidth + 16 : 260
    track.scrollBy({ left: dir * step * 2, behavior: 'smooth' })
  }

  return (
    <section id="productos" className="productos">
      <div className="container">
        <p className="eyebrow">Nuestro surtido</p>
        <h2 className="productos-title">Lo que realmente se mueve en el rancho y en la granja</h2>
<img src="/productos.jpeg" alt="Productos en stock" style={{borderRadius: '12px', margin: '1.5rem auto', display: 'block', width: '100%', maxHeight: '420px', objectFit: 'contain', background: '#f8f6f2', boxShadow: '0 2px 12px rgba(0,0,0,0.08)'}} />
        <p className="productos-sub">
          Precios de referencia por costal cerrado y por kilo, con surtido diario y asesoría
          para elegir lo correcto según el animal, la etapa y la cantidad.
        </p>

        <div className="cat-tabs" role="tablist" aria-label="Categorías de producto">
          {categorias.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={activa === c.id}
              className={`cat-tab ${activa === c.id ? 'is-active' : ''}`}
              onClick={() => setActiva(c.id)}
            >
              <span aria-hidden="true">{c.icon}</span>
              {c.label}
            </button>
          ))}
        </div>

        <div className="carrusel">
          <button className="carrusel-nav prev" aria-label="Ver productos anteriores" onClick={() => scrollBy(-1)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 5 L8 12 L15 19" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>

          <div className="carrusel-track" ref={trackRef}>
            {lista.map((p) => (
              <article key={p.id} className="producto-card">
                {p.tag && <span className="producto-tag">{p.tag}</span>}
                <span className="producto-icon" aria-hidden="true">
                  {categorias.find((c) => c.id === p.cat)?.icon}
                </span>
                <h3>{p.nombre}</h3>
                <p className="producto-marca">{p.marca}</p>
                <p className="producto-pres">{p.pres}</p>
                <div className="producto-precios">
                  <div className="precio-bloque">
                    <span className="precio-label">Por bulto</span>
                    <strong>{formatMXN(p.bulto)}</strong>
                  </div>
                  {p.kg !== null && (
                    <div className="precio-bloque">
                      <span className="precio-label">Por kilo</span>
                      <strong>{formatMXN(p.kg)}</strong>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          <button className="carrusel-nav next" aria-label="Ver más productos" onClick={() => scrollBy(1)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 5 L16 12 L9 19" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>

        <div className="granel-strip">
          <span className="granel-label">También vendemos a granel</span>
          <div className="granel-chips">
            {granel.map((g) => (
              <span key={g} className="granel-chip">{g}</span>
            ))}
          </div>
        </div>
      </div>
  
    </section>
  )
}
