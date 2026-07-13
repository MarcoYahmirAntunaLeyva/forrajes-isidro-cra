import './ubicacion.css'

export default function Ubicacion() {
  return (
    <section id="ubicacion" className="ubicacion">
      <div className="container ubicacion-grid">
        <div className="ubicacion-copy">
          <p className="eyebrow">Ubicación del local</p>
          <h2>Ven a recoger tu pedido o revisa tu envío desde aquí</h2>
          <p>
            Nuestro local está en Carretera a Guadalupe Victoria Km 4, a 12 minutos del centro.
            También puedes coordinar tu entrega por WhatsApp para despacho rápido en la región.
          </p>
          <div className="ubicacion-details">
            <div>
              <strong>Dirección</strong>
              <span>Carretera a Guadalupe Victoria Km 4, Victoria de Durango</span>
            </div>
            <div>
              <strong>Horario</strong>
              <span>Lun-sáb 8:00 a 19:00 · Dom 8:00 a 14:00</span>
            </div>
            <div>
              <strong>Contacto</strong>
              <span>WhatsApp: 618 320 60 91</span>
            </div>
          </div>
        </div>

        <div className="ubicacion-card">
          <div className="ubicacion-map">
            <div className="map-badge">Local</div>
            <div className="map-placeholder" style={{ marginBottom: '1rem' }}>
  <iframe
    title="Mapa de ubicación"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3725.017019688799!2d-104.658!3d24.027!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x869bc9e2b6e2e2e3%3A0x7e7e7e7e7e7e7e7e!2sCarretera%20a%20Guadalupe%20Victoria%20Km%204%2C%20Victoria%20de%20Durango!5e0!3m2!1ses!2smx!4v1720870750000!5m2!1ses!2smx"
    width="100%"
    height="250"
    style={{ border: 0, borderRadius: '12px' }}
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>
             <a
              href="https://maps.app.goo.gl/s5yihHYGKw1YtD1b9"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              Abrir en Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
