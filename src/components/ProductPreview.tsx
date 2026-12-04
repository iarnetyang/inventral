import { SmartRentalsApp, AkanApp } from './Mockups'

type PreviewKind = 'rentals' | 'wifi' | 'pos' | 'akan'

function WifiPreview() {
  return (
    <div className="product-preview product-preview--wifi" role="img" aria-label="WiFi Billing System interface preview">
      <div className="product-preview__top"><span className="product-preview__dot" /><span className="product-preview__dot" /><span className="product-preview__dot" /><strong>WiFi Billing</strong><em>Operations</em></div>
      <div className="product-preview__body">
        <div className="product-preview__sidebar"><b>Overview</b><span>Subscribers</span><span>Plans</span><span>Payments</span></div>
        <div className="product-preview__content">
          <div className="product-preview__stats"><div><small>Active users</small><strong>248</strong></div><div><small>Today</small><strong>86%</strong></div><div><small>Revenue</small><strong>+24%</strong></div></div>
          <div className="product-preview__chart"><i style={{ height: '42%' }} /><i style={{ height: '67%' }} /><i style={{ height: '54%' }} /><i style={{ height: '81%' }} /><i style={{ height: '72%' }} /><i style={{ height: '93%' }} /></div>
          <div className="product-preview__rows"><span><b>Premium plan</b><small>Active · 124 users</small></span><span><b>Daily pass</b><small>Active · 86 users</small></span></div>
        </div>
      </div>
    </div>
  )
}

function PosPreview() {
  return (
    <div className="product-preview product-preview--pos" role="img" aria-label="Inventral POS interface preview">
      <div className="product-preview__top"><span className="product-preview__dot" /><span className="product-preview__dot" /><span className="product-preview__dot" /><strong>Inventral POS</strong><em>Sales desk</em></div>
      <div className="product-preview__body">
        <div className="product-preview__sidebar"><b>Sale</b><span>Products</span><span>Inventory</span><span>Reports</span></div>
        <div className="product-preview__content product-preview__content--pos">
          <div className="product-preview__cart"><small>Current sale</small><span><b>Household goods</b><strong>KSh 2,450</strong></span><span><b>Fresh produce</b><strong>KSh 1,180</strong></span><span><b>Stationery</b><strong>KSh 760</strong></span><button>Complete sale · KSh 4,390</button></div>
          <div className="product-preview__tiles"><i>Rice<br /><b>12 in stock</b></i><i>Soap<br /><b>28 in stock</b></i><i>Milk<br /><b>7 in stock</b></i><i>Paper<br /><b>42 in stock</b></i></div>
        </div>
      </div>
    </div>
  )
}

export default function ProductPreview({ kind }: { kind: PreviewKind }) {
  if (kind === 'rentals') return <SmartRentalsApp />
  if (kind === 'akan') return <AkanApp />
  if (kind === 'wifi') return <WifiPreview />
  return <PosPreview />
}
