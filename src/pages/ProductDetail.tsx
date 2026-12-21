import Button from '../components/Button'
import Glass from '../components/Glass'
import ProductPreview from '../components/ProductPreview'
import { getProductByRoute } from '../data/products'
import { trackEvent } from '../lib/analytics'

type Props = { pathname: string }

export default function ProductDetail({ pathname }: Props) {
  const product = getProductByRoute(pathname)
  if (!product) return null

  return (
    <div className="product-detail" style={{ ['--product-accent' as string]: product.accent }}>
      <section className="phead wrap product-detail__hero">
        <div>
          <span className="pill product-detail__badge"><i />{product.statusLabel}</span>
          <p className="eyebrow">Inventral Tech product</p>
          <h1 className="metal">{product.name}</h1>
          <p className="lede">{product.description}</p>
          <div className="row product-detail__actions">
            <ProductLaunchButton url={product.launchUrl} product={product.name} source="product_detail" />
            <Button to="/products" variant="ghost">All products</Button>
          </div>
          {!product.launchUrl && <p className="product-detail__note">The application URL will appear here when this independent product is ready for access.</p>}
        </div>
        <div className="pp-stage product-detail__preview">
          {product.key === 'inventral-pos' ? (
            <figure className="product-detail__image-preview">
              <img src="/inventral-pos-dashboard.png" alt="Inventral POS sign-in workspace for retail operations, sales and inventory management" />
              <figcaption>Inventral POS — a retail operations workspace for sales, stock and business decisions.</figcaption>
            </figure>
          ) : <ProductPreview kind={product.preview} />}
          <p className="case-note">Interface preview for the {product.name} product. This preview does not connect to the application.</p>
        </div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <div className="section-head section-head--split">
          <h2 className="metal">Built for a clear job.</h2>
          <p>{product.audience}</p>
        </div>
        <div className="bento product-detail__features">
          {product.features.map((feature) => <Glass key={feature} className="b-3"><h3>{feature}</h3><p>Designed as part of one focused workflow, with room to grow as the product is tested with real users.</p></Glass>)}
        </div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Glass spot={false} className="status product-detail__status">
          <div>
            <span className="pill"><i />{product.statusLabel}</span>
            <h3>{product.launchUrl ? 'Open the independent application.' : 'Application access is not published yet.'}</h3>
            <p>{product.launchUrl ? 'This button opens the product’s separate deployment. It is not merged into the Inventral Tech company website.' : 'Inventral Tech is keeping this product page available while the independent application is being developed. We will publish its application link here when it is ready.'}</p>
          </div>
          <div className="row"><ProductLaunchButton url={product.launchUrl} product={product.name} source="product_status" /></div>
        </Glass>
      </section>
    </div>
  )
}

function ProductLaunchButton({ url, product, source }: { url: string | undefined; product: string; source: string }) {
  if (!url) return <button className="btn btn--primary" type="button" disabled title="Application URL not configured yet">Launch application</button>
  return <a className="btn btn--primary" href={url} target="_blank" rel="noreferrer" onClick={() => trackEvent('product_launch_click', { product, source })}>Launch application <span aria-hidden>↗</span></a>
}
