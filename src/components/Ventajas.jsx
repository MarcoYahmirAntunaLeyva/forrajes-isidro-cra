import './ventajas.css'

const ventajas = [
  { icon: '🚚', title: 'Entrega práctica', desc: 'Llevamos pedidos al rancho o a la granja con ruta local y atención rápida para no perder tiempo.' },
  { icon: '⚖️', title: 'Mayoreo y menudeo', desc: 'Surtimos desde pocos costales hasta volumen grande, según lo que necesites cargar hoy.' },
  { icon: '🌾', title: 'Stock rotado', desc: 'Mantenemos inventario fresco y vamos reabasteciendo para que el producto llegue en buen estado.' },
  { icon: '🤝', title: 'Asesoría real', desc: 'Te orientamos con datos claros sobre qué alimento conviene según el animal, la edad y la meta.' },
]

export default function Ventajas() {
  return (
    <section id="ventajas" className="ventajas">
      <div className="container">
        <p className="eyebrow">Por qué elegirnos</p>
        <h2 className="ventajas-title">Confianza que se nota en cada entrega</h2>

        <div className="ventajas-grid">
          {ventajas.map((v) => (
            <div key={v.title} className="ventaja-card">
              <span className="ventaja-icon" aria-hidden="true">{v.icon}</span>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}
