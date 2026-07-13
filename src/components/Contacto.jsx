import { useState } from 'react'
import './contacto.css'
import { categorias, productos } from '../data/products.js'

const whatsappBase = 'https://wa.me/5216183206091'

export default function Contacto() {
  const [enviado, setEnviado] = useState(false)
  const [formValues, setFormValues] = useState({
    nombre: '',
    contacto: '',
    producto: productos[0]?.id || '',
    cantidad: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormValues((prev) => ({ ...prev, [name]: value }))
  }

  const buildWhatsAppUrl = () => {
    const { nombre, contacto, producto, cantidad } = formValues
    const productoSeleccionado = productos.find((p) => p.id === producto)
    const categoriaSeleccionada = categorias.find((c) => c.id === productoSeleccionado?.cat)
    const productoLabel = productoSeleccionado?.nombre || 'producto'
    const categoriaLabel = categoriaSeleccionada?.label ? ` (${categoriaSeleccionada.label})` : ''
    const message = `Hola, soy ${nombre || 'un cliente'}. Quisiera pedir ${cantidad || 'cantidad aproximada'} bulto/s de ${productoLabel}${categoriaLabel}. Mi contacto es ${contacto || 'no proporcionado'}. ¿Me pueden confirmar disponibilidad y precio?`
    return `${whatsappBase}?text=${encodeURIComponent(message)}`
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const url = buildWhatsAppUrl()
    window.open(url, '_blank', 'noopener')
    setEnviado(true)
  }

  return (
    <section id="contacto" className="contacto">
      <div className="container contacto-grid">
        <div>
          <p className="eyebrow">Visítanos o pide a domicilio</p>
          <h2>Escríbenos y te confirmamos disponibilidad hoy</h2>

          <ul className="contacto-list">
            <li>
              <span className="contacto-tag">Dirección</span>
              Carretera a Guadalupe Victoria Km 4,<br />
              Victoria de Durango, Durango
            </li>
            <li>
              <span className="contacto-tag">Teléfono</span>
              <a href="tel:+526181112233">618 111 22 33</a>
            </li>
            <li>
              <span className="contacto-tag">WhatsApp</span>
              <a href="https://wa.me/5216183206091" target="_blank" rel="noopener noreferrer">618 320 60 91</a>
            </li>
            <li>
              <span className="contacto-tag">Correo</span>
              <a href="mailto:contacto@forrajesisidro.mx">contacto@forrajesisidro.mx</a>
            </li>
            <li>
              <span className="contacto-tag">Horario</span>
              Lunes a sábado, 8:00 a 19:00 h<br />
              Domingo, 8:00 a 14:00 h
            </li>
          </ul>
        </div>

        <form className="contacto-form" onSubmit={handleSubmit}>
          {enviado ? (
            <div className="form-success">
              <h3>¡Pedido recibido!</h3>
              <p>Nos pondremos en contacto para confirmar tu pedido y horario de entrega.</p>
            </div>
          ) : (
            <>
              <label>
                Tu nombre
                <input type="text" name="nombre" value={formValues.nombre} onChange={handleChange} required />
              </label>
              <label>
                Teléfono o correo
                <input type="text" name="contacto" value={formValues.contacto} onChange={handleChange} required />
              </label>
              <label>
                ¿Qué necesitas?
                <select name="producto" value={formValues.producto} onChange={handleChange}>
                  {categorias.map((cat) => (
                    <optgroup key={cat.id} label={cat.label}>
                      {productos
                        .filter((p) => p.cat === cat.id)
                        .map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.nombre}
                          </option>
                        ))}
                    </optgroup>
                  ))}
                </select>
              </label>
              <label>
                Cantidad aproximada
                <input type="text" name="cantidad" value={formValues.cantidad} onChange={handleChange} placeholder="Ej. 5 costales" />
              </label>
              <button type="submit" className="btn btn-primary">Solicitar pedido</button>
            </>
          )}
        </form>
      </div>
    </section>
  )
}
