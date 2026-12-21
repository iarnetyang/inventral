import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Glass from '../components/Glass'
import { products } from '../data/products'
import { trackEvent } from '../lib/analytics'

export default function Products() {
  return (
    <>
      <section className="phead wrap products-hero">
        <p className="eyebrow">Inventral Tech Products</p>
        <h1 className="metal">Software products we conceive, build and own.</h1>
        <p className="lede">Independent products for practical problems across property, connectivity, commerce and creative work. Each application has its own roadmap, infrastructure and deployment.</p>
        <div className="products-hero__legend" aria-label="Product status legend">
          <span><i className="status-dot status-dot--live" />Live</span>
          <span><i className="status-dot status-dot--development" />In development</span>
          <span><i className="status-dot status-dot--concept" />Concept</span>
        </div>
      </section>

      <section className="section wrap products-grid-section" style={{ paddingTop: 0 }}>
        <div className="products-grid">
          {products.map((product) => (
            <article key={product.key} className="product-card" style={{ ['--product-accent' as string]: product.accent }}>
              <div className="product-card__preview">
                <img src={product.screenshot} alt={`${product.name} product interface preview`} />
              </div>
              <div className="product-card__body">
                <span className="pill"><i />{product.statusLabel}</span>
                <h2 className="metal">{product.name}</h2>
                <p>{product.description}</p>
                <ul className="product-card__features">{product.features.slice(0, 3).map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <div className="row product-card__actions">
                  <Button to={product.route}>Explore Product</Button>
                  {product.launchUrl ? <a className="btn btn--ghost" href={product.launchUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('product_launch_click', { product: product.name, source: 'products_card' })}>Launch application ↗</a> : <button className="btn btn--ghost" type="button" disabled title="Application URL not configured yet">Launch application</button>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section wrap products-principles" style={{ paddingTop: 0 }}>
        <div className="section-head section-head--split">
          <h2 className="metal">Separate products. One standard.</h2>
          <p>These applications are not merged into the company website. They remain independent projects with their own databases, authentication, backends and deployments.</p>
        </div>
        <div className="systems systems--three">
          <Glass spot={false} className="system"><h3>Focused products</h3><p>Each product has a clear audience, workflow and roadmap instead of trying to be everything at once.</p></Glass>
          <Glass spot={false} className="system"><h3>Independent infrastructure</h3><p>Product applications can evolve, scale and deploy separately from the Inventral Tech marketing site.</p></Glass>
          <Glass spot={false} className="system"><h3>Honest status</h3><p>We label live, in-development and concept products clearly, without presenting unfinished software as available.</p></Glass>
        </div>
      </section>

      <section className="section wrap">
        <Glass spot={false} className="status" style={{ ['--acc' as string]: 'var(--p-hi)' }}>
          <div><h3>Looking for a product partnership?</h3><p>Tell us which workflow you want to improve, or ask for a walkthrough of one of our product concepts.</p></div>
          <div className="row"><Button to="/contact">Start a conversation</Button><Link className="btn btn--ghost" to="/projects">See client projects</Link></div>
        </Glass>
      </section>
    </>
  )
}
