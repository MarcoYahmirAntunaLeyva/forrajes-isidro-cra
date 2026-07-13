import './footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <span>© {year} Forrajes Isidro</span>
        <span className="footer-note">Alimento de confianza, de rancho a rancho.</span>
      </div>
    </footer>
  )
}
