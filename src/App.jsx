import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Productos from './components/Productos.jsx'
import Sobre from './components/Sobre.jsx'
import Ventajas from './components/Ventajas.jsx'
import Testimonios from './components/Testimonios.jsx'
import Ubicacion from './components/Ubicacion.jsx'
import Contacto from './components/Contacto.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Productos />
        <Sobre />
        <Ventajas />
        <Testimonios />
        <Ubicacion />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}

export default App
