import './sobre.css'

export default function Sobre() {
  return (
    <section id="nosotros" className="sobre">
      <div className="container sobre-grid">
        <div className="sobre-heading">
  <p className="eyebrow">Nuestra historia</p>
  <h2>Un negocio familiar, de rancho a rancho</h2>
  <img src="/forraje.jpeg" alt="Foto del local" style={{borderRadius: '12px', marginTop: '1rem', maxWidth: '320px',width: '100%', objectFit: 'cover', boxShadow: '0 2px 12px rgba(0,0,0,0.08)'}} />
</div>

        <div className="sobre-body">
          <p>
            Forrajes Isidro nació como un negocio familiar de la región, con un local sencillo
            y la idea clara: surtir bien, a tiempo y sin complicaciones. Con el tiempo crecimos,
            pero mantuvimos la misma forma de trabajar: costal por costal y cliente por cliente.
          </p>
          <p>
            Hoy trabajamos con proveedores de confianza para mantener inventario fresco, ofrecer
            precios justos por mayoreo y menudeo, y orientar a cada productor según el tipo de animal,
            la etapa y el objetivo de producción.
          </p>
          <div className="sobre-highlights">
            <div className="highlight-card">
              <strong>Atención cercana</strong>
              <span>Te orientamos sin tecnicismos innecesarios ni ventas forzadas.</span>
            </div>
            <div className="highlight-card">
              <strong>Inventario rotado</strong>
              <span>Buscamos que cada pedido llegue fresco y bien almacenado.</span>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}
