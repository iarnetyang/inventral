import Button from '../components/Button'
import Glass from '../components/Glass'
import Reveal from '../components/Reveal'
import { RentPhone, SmartRentalsApp } from '../components/Mockups'
import LeadForm from '../components/LeadForm'
import { trackEvent } from '../lib/analytics'
import { getProduct } from '../data/products'

const smartRentalsUrl = getProduct('smart-rentals')?.launchUrl

const features = [
  { cls: 'b-3', t: 'Property operations', d: 'A single picture of each property and its units, so you can see what is occupied and what needs attention.' },
  { cls: 'b-3', t: 'Tenant management', d: 'Tenant records kept against the unit they belong to, easy to find and easy to update.' },
  { cls: 'b-3', t: 'Rent tracking', d: 'A clear view of what is paid, due and overdue for the month, with the follow-up in one place.' },
  { cls: 'b-3', t: 'Administration', d: 'The documents, reminders and routine tasks that usually live in notebooks and chat threads.' },
]

export default function SmartRentals() {
  return (
    <div className="pp-rent">
      <section className="phead wrap pp-hero">
        <div>
          <span className="pill pp-badge"><i />Live Inventral product</span>
          <h1 className="metal">Every unit, every month, in view.</h1>
          <p className="lede">Smart Rentals is a property and rental management platform designed to simplify property operations, tenant management, rent tracking and administration.</p>
          <div className="row"><Button to="/contact?product=smart-rentals&intent=demo">Request a Smart Rentals demo</Button>{smartRentalsUrl && <a className="btn btn--ghost" href={smartRentalsUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('product_launch_click', { product: 'Smart Rentals', source: 'product_hero' })}>Launch application ↗</a>}<Button to="/products" variant="ghost">All products</Button></div>
        </div>
        <div className="pp-stage">
          <SmartRentalsApp />
          <p className="case-note">Interface preview with sample data. The live application opens separately through the Launch application button.</p>
        </div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Reveal className="section-head section-head--split">
          <h2 className="metal">What it is designed to bring together.</h2>
          <p>The goal is simple: spend less time chasing information and more time running your properties.</p>
        </Reveal>
        <div className="bento">
          {features.map((f) => (
            <Glass key={f.t} className={f.cls}><h3>{f.t}</h3><p>{f.d}</p></Glass>
          ))}
        </div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <div className="pp-split">
          <div>
            <h2 className="metal">Drawn for a phone as carefully as a desk.</h2>
            <p>Property work happens at the gate and in the stairwell, so the concept is designed to work on a small screen first.</p>
          </div>
          <RentPhone />
        </div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <LeadForm product="Smart Rentals" prompt="See how it could simplify your property operations." />
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Glass spot={false} className="status">
          <div>
            <h3>Where Smart Rentals stands.</h3>
            <p>Smart Rentals is live as an independent application. The interface preview on this page uses sample data and does not connect to the live application. If you manage properties and want to learn more, we would like to hear about it.</p>
          </div>
          <div className="row"><Button to="/contact?product=smart-rentals&intent=demo">Request a Smart Rentals demo</Button></div>
        </Glass>
      </section>
    </div>
  )
}
