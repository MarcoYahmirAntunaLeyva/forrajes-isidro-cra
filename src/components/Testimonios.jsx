import './testimonios.css'

const testimonios = [
  { nombre: 'Don Refugio', negocio: 'Rancho La Loma', texto: 'Llevo años comprando aquí. El alimento siempre llega fresco, a tiempo y sin complicaciones.' },
  { nombre: 'Familia Ponce', negocio: 'Granja avícola', texto: 'Nos surten por mayoreo cada semana y rara vez tenemos que pedir algo extra porque ya lo tienen listo.' },
  { nombre: 'Laura M.', negocio: 'Dueña de dos caballos', texto: 'Me explicaron cuál avena conviene según la edad de mis caballos y nunca me vendieron de más.' },
]

export default function Testimonios() {
  return (
    <section id="testimonios" className="testimonios">
      <div className="container">
        <p className="eyebrow">Nuestros clientes</p>
        <h2 className="testimonios-title">Lo que dicen quienes ya confían en Forrajes Isidro</h2>

        <div className="testimonios-grid">
          {testimonios.map((t) => (
            <blockquote key={t.nombre} className="testimonio-card">
              <p>&ldquo;{t.texto}&rdquo;</p>
              <footer>
                <strong>{t.nombre}</strong>
                <span>{t.negocio}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
