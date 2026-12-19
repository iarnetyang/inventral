import Button from '../components/Button'
import Glass from '../components/Glass'
import ProductPreview from '../components/ProductPreview'
import { getProduct } from '../data/products'
import LeadForm from '../components/LeadForm'
import { trackEvent } from '../lib/analytics'

const product = getProduct('wifi-billing')!
const platformUrl = product.launchUrl

const capabilities = [
  { title: 'MikroTik network management', body: 'Manage MikroTik routers and network operations from one product workspace.' },
  { title: 'Packages, pricing and bandwidth', body: 'Create Wi-Fi packages with the pricing and bandwidth controls your business needs.' },
  { title: 'Vouchers at scale', body: 'Generate and manage bulk vouchers for faster customer onboarding and daily sales.' },
  { title: 'M-Pesa and automated access', body: 'Connect payments to internet access so customers can get online through an automated flow.' },
  { title: 'Customers, staff and sessions', body: 'Keep customer, staff and active-session management together across the business.' },
  { title: 'Sales and business reports', body: 'Use sales analytics and business reports to understand performance and activity.' },
  { title: 'Multi-location operations', body: 'Support multiple locations and businesses from a multi-tenant platform.' },
]

const customers = ['Hotspot owners', 'Cyber cafés', 'Hostels and apartments', 'Restaurants', 'Wi-Fi resellers', 'ISPs and network operators']

export default function InventralWifi() {
  return (
    <div className="product-detail product-detail--wifi" style={{ ['--product-accent' as string]: product.accent }}>
      <section className="phead wrap product-detail__hero wifi-hero">
        <div>
          <span className="pill product-detail__badge"><i />Live Inventral product</span>
          <p className="eyebrow">Inventral Tech product</p>
          <h1 className="metal">Run Wi-Fi as a business.</h1>
          <p className="lede">Inventral Wi-Fi is a multi-tenant Wi-Fi billing and network management SaaS platform designed for hotspot businesses, ISPs and network operators.</p>
          <div className="row product-detail__actions">
            {platformUrl && <a className="btn btn--primary" href={platformUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('product_launch_click', { product: 'Inventral Wi-Fi', source: 'product_hero' })}>Start using Inventral Wi-Fi <span aria-hidden>↗</span></a>}
            <Button to="/contact?product=wifi-billing&intent=demo" variant="ghost">Get Started</Button>
          </div>
          <p className="product-detail__note">The platform opens separately from the Inventral Tech company website.</p>
        </div>
        <div className="pp-stage product-detail__preview wifi-hero__preview">
          <ProductPreview kind="wifi" />
          <p className="case-note">Dashboard preview with sample data. Visit the independent platform to use Inventral Wi-Fi.</p>
        </div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <div className="section-head section-head--split">
          <h2 className="metal">The operating layer for connected businesses.</h2>
          <p>Bring network control, paid access, customer activity and business visibility into one focused product.</p>
        </div>
        <div className="bento product-detail__features wifi-capabilities">
          {capabilities.map((capability) => (
            <Glass key={capability.title} className="b-3">
              <h3>{capability.title}</h3>
              <p>{capability.body}</p>
            </Glass>
          ))}
        </div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <div className="wifi-audience">
          <div>
            <p className="eyebrow">Made for the people running access</p>
            <h2 className="metal">From one hotspot to a network of locations.</h2>
            <p className="lede">Inventral Wi-Fi is built for operators who sell connectivity, manage network access and need a clearer view of the business behind it.</p>
          </div>
          <Glass spot={false} className="wifi-audience__list">
            <h3>Who it serves</h3>
            <ul>{customers.map((customer) => <li key={customer}>{customer}</li>)}</ul>
          </Glass>
        </div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <LeadForm product="Inventral Wi-Fi" prompt="Tell us where you want to improve your Wi-Fi business." />
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Glass spot={false} className="status product-detail__status">
          <div>
            <span className="pill"><i />Live application</span>
            <h3>Ready to explore Inventral Wi-Fi?</h3>
            <p>Open the independent platform to learn more and get started. It remains a separate application with its own deployment and product roadmap.</p>
          </div>
          <div className="row">
            {platformUrl && <a className="btn btn--primary" href={platformUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('product_launch_click', { product: 'Inventral Wi-Fi', source: 'product_status' })}>Start using Inventral Wi-Fi <span aria-hidden>↗</span></a>}
            <Button to="/contact?product=wifi-billing&intent=demo" variant="ghost">Talk to Inventral</Button>
          </div>
        </Glass>
      </section>
    </div>
  )
}
