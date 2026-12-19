import { Link, useLocation } from 'react-router-dom'
import Button from './Button'
import Glass from './Glass'
import { trackEvent } from '../lib/analytics'

const whatsappUrl = 'https://wa.me/254754787040'

export default function Footer() {
  const { pathname } = useLocation()
  return (
    <footer className="footer">
      {pathname !== '/contact' && (
        <div className="wrap footer__cta-wrap">
          <Glass spot={false} className="cta-band">
            <div>
              <span className="pill"><i />Start a conversation</span>
              <h2 className="metal">Have a problem worth solving?</h2>
              <p className="lede">Tell us what you are trying to build or fix. We will reply with questions, not a sales pitch.</p>
            </div>
            <div className="row">
              <Button to="/contact">Tell us about your project</Button>
              <a className="btn btn--whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', { source: 'footer_cta' })}>Chat on WhatsApp</a>
            </div>
          </Glass>
        </div>
      )}

      <div className="wrap footer__top">
        <div className="footer__brand">
          <Link to="/" className="brand" aria-label="Inventral Tech, home">
            <img src="/inventral-logo-1200.png" className="footer__logo" alt="Inventral Tech" width={220} height={147} />
          </Link>
          <p className="footer__tag">Software, digital products and useful technology for Africa's future.</p>
          <div className="footer__contact">
            <a href="mailto:inventraltech@gmail.com">inventraltech@gmail.com</a>
            <a href="tel:+254754787040">0754787040</a>
            <span>Nairobi, Kenya</span>
          </div>
        </div>

        <nav className="footer__col" aria-label="Company">
          <h4>Company</h4>
          <Link to="/about">About us</Link>
          <Link to="/team">Team</Link>
          <Link to="/research">Research &amp; Innovation</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <nav className="footer__col" aria-label="What we do">
          <h4>What we do</h4>
          <Link to="/solutions">Solutions</Link>
          <Link to="/products">Products</Link>
          <Link to="/projects">Projects</Link>
        </nav>

        <nav className="footer__col" aria-label="Explore">
          <h4>Explore</h4>
          <Link to="/smart-rentals">Smart Rentals</Link>
          <Link to="/products/inventral-wifi">Inventral Wi-Fi</Link>
          <Link to="/inventral-pos">Inventral POS</Link>
        </nav>

        <div className="footer__col footer__connect">
          <h4>Connect</h4>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', { source: 'footer_link' })}>WhatsApp</a>
          <a href="https://www.tiktok.com/@inventral.tech" target="_blank" rel="noopener noreferrer">TikTok</a>
          <a href="https://www.facebook.com/inventraltech" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a className="link" href="mailto:inventraltech@gmail.com" onClick={() => trackEvent('email_click', { source: 'footer_link' })}>Send us an email</a>
        </div>
      </div>

      <div className="wrap footer__base">
        <span>© {new Date().getFullYear()} Inventral Tech</span>
        <span>Founded and led by Iarn Etyang</span>
        <a href="#main" className="footer__top-link">Back to top ↑</a>
      </div>
    </footer>
  )
}
