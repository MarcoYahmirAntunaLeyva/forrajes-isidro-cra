import './hero.css'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Surtimos ranchos y granjas desde 1998</p>
          <h1 className="hero-title">
            Alimento para el día a día del campo,<br />
            <span className="accent">sin rodeos ni demoras.</span>
          </h1>
          <p className="hero-sub">
            En Forrajes Isidro entregamos alfalfa, maíz, concentrados y minerales a productores de la región,
            con servicio por costal, por volumen y a domicilio cuando lo necesitas.
          </p>
          <div className="hero-actions">
            {/* <a
              href="https://wa.me/5216183206091?text=Hola%2C+quiero+hacer+un+pedido+de+forrajes.+Por+favor+me+pueden+atender."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Pedir por WhatsApp
            </a> */}
            <a href="#productos" className="btn btn-ghost">Ver productos</a>
          </div>
        </div>

        <div className="hero-media">
          <div className="silo-card">
            <span className="silo-label">Surtido diario</span>
            <div className="silo-stack">
              <div className="silo-item">
                <strong>24 h</strong>
                <span>Respuesta por pedido</span>
              </div>
              <div className="silo-item">
                <strong>+20</strong>
                <span>Productos en stock</span>
              </div>
              <div className="silo-item">
                <strong>Local</strong>
                <span>Atención directa al campo</span>
              </div>
            </div>
            <p>Alfalfa, maíz, avena, concentrados y minerales con rotación diaria y carga rápida para ranchos y granjas.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
