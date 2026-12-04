import { useState } from 'react'

/* ---------- Smart Rentals: interactive concept with sample data ---------- */

type Status = 'paid' | 'due' | 'overdue'
type Unit = { id: string; tenant: string; rent: number; status: Status; property: string }

const initialUnits: Unit[] = [
  { id: 'A1', tenant: 'Tenant 01', rent: 12000, status: 'paid', property: 'Property One' },
  { id: 'A2', tenant: 'Tenant 02', rent: 12000, status: 'due', property: 'Property One' },
  { id: 'A3', tenant: 'Tenant 03', rent: 14500, status: 'paid', property: 'Property One' },
  { id: 'B1', tenant: 'Tenant 04', rent: 9500, status: 'overdue', property: 'Property Two' },
  { id: 'B2', tenant: 'Tenant 05', rent: 9500, status: 'paid', property: 'Property Two' },
  { id: 'C1', tenant: 'Tenant 06', rent: 18000, status: 'due', property: 'Property Three' },
]
const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const history = [62, 74, 70, 88, 82, 0]
const fmt = (n: number) => n.toLocaleString('en-US')
const label: Record<Status, string> = { paid: 'Paid', due: 'Due', overdue: 'Overdue' }

export function SmartRentalsApp() {
  const tabs = ['Overview', 'Properties', 'Tenants', 'Rent'] as const
  const [tab, setTab] = useState<(typeof tabs)[number]>('Overview')
  const [units, setUnits] = useState(initialUnits)
  const total = units.reduce((s, u) => s + u.rent, 0)
  const collected = units.filter((u) => u.status === 'paid').reduce((s, u) => s + u.rent, 0)
  const pct = Math.round((collected / total) * 100)
  const bars = history.map((v, i) => (i === history.length - 1 ? pct : v))
  const markPaid = (id: string) => setUnits((us) => us.map((u) => (u.id === id ? { ...u, status: 'paid' } : u)))
  const properties = ['Property One', 'Property Two', 'Property Three']

  return (
    <div className="mk mk-rent" role="group" aria-label="Smart Rentals interface concept">
      <div className="mk__bar"><i /><i /><i /><span>Smart Rentals</span><em>Sample data</em></div>
      <div className="mk__body">
        <div className="mk__side" role="tablist" aria-label="Smart Rentals sections">
          {tabs.map((t) => (
            <button key={t} id={`rent-tab-${t.toLowerCase()}`} role="tab" aria-selected={tab === t} aria-controls="rent-panel" onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
        <div className="mk__main" id="rent-panel" role="tabpanel" aria-labelledby={`rent-tab-${tab.toLowerCase()}`}>
          {tab === 'Overview' && (
            <>
              <div className="mk__stats">
                <div><small>Units</small><strong>{units.length}</strong></div>
                <div><small>Rent received</small><strong>{pct}%</strong></div>
                <div><small>Needs attention</small><strong>{units.filter((u) => u.status !== 'paid').length}</strong></div>
              </div>
              <div className="mk__chart" aria-label="Rent received by month">
                {bars.map((v, i) => (
                  <div key={months[i]} className="mk__col"><b style={{ height: `${Math.max(v, 4)}%` }} className={i === bars.length - 1 ? 'is-now' : ''} /><small>{months[i]}</small></div>
                ))}
              </div>
            </>
          )}
          {tab === 'Properties' && (
            <ul className="mk__list">
              {properties.map((p) => {
                const us = units.filter((u) => u.property === p)
                const ok = us.filter((u) => u.status === 'paid').length
                return (
                  <li key={p}><div><strong>{p}</strong><small>{us.length} units</small></div>
                    <div className="mk__meter" aria-label={`${ok} of ${us.length} paid`}><i style={{ width: `${(ok / us.length) * 100}%` }} /></div></li>
                )
              })}
            </ul>
          )}
          {tab === 'Tenants' && (
            <ul className="mk__list">
              {units.map((u) => (
                <li key={u.id}><div><strong>{u.tenant}</strong><small>Unit {u.id}, {u.property}</small></div><span className={`chip chip--${u.status}`}>{label[u.status]}</span></li>
              ))}
            </ul>
          )}
          {tab === 'Rent' && (
            <>
              <ul className="mk__list">
                {units.map((u) => (
                  <li key={u.id}>
                    <div><strong>Unit {u.id}</strong><small>{fmt(u.rent)} this month</small></div>
                    {u.status === 'paid'
                      ? <span className="chip chip--paid">Paid</span>
                      : <button className="mk__act" onClick={() => markPaid(u.id)} aria-label={`Mark unit ${u.id} as paid`}>Mark paid</button>}
                  </li>
                ))}
              </ul>
              <p className="mk__foot" aria-live="polite">Received {fmt(collected)} of {fmt(total)}</p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/* ---------- Remaining mockups ---------- */

type Kind = 'Funded task' | 'Competition' | 'Client work'
type Opp = { id: number; kind: Kind; title: string; meta: string; brief: string }
const opps: Opp[] = [
  { id: 1, kind: 'Funded task', title: 'Explainer on mobile-first learning', meta: '900 words, 12 days left', brief: 'Write a clear explainer for a general audience. The brief sets out the tone, sources to use and how the piece will be reviewed.' },
  { id: 2, kind: 'Competition', title: 'Short fiction: "The last stop"', meta: 'Up to 2,000 words, 27 days left', brief: 'An open call for short fiction on a given theme. Entries are read against the published judging notes.' },
  { id: 3, kind: 'Client work', title: 'Product descriptions for a craft shop', meta: '20 short pieces, 6 days left', brief: 'A small business needs consistent product copy. The client shares a style guide and sample items.' },
  { id: 4, kind: 'Competition', title: 'Poetry: letters to a city', meta: 'One to three poems, 41 days left', brief: 'A poetry call with a theme and a word limit per entry, and clear terms on rights and use.' },
  { id: 5, kind: 'Funded task', title: 'Feature on community gardens', meta: '1,400 words, 18 days left', brief: 'A reported feature with an agreed outline. The task states what is funded and when it is paid.' },
]
const kinds = ['All', 'Funded task', 'Competition', 'Client work'] as const

export function AkanApp() {
  const [filter, setFilter] = useState<(typeof kinds)[number]>('All')
  const [saved, setSaved] = useState<number[]>([])
  const [selected, setSelected] = useState(1)
  const [demo, setDemo] = useState(false)
  const list = opps.filter((o) => filter === 'All' || o.kind === filter)
  const current = opps.find((o) => o.id === selected) ?? opps[0]
  const toggle = (id: number) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))

  return (
    <div className="mk mk-akan" role="group" aria-label="AKAN interface concept">
      <div className="mk__bar"><i /><i /><i /><span className="mk__serif">AKAN</span><em>Sample listings</em></div>
      <div className="mk__akan">
        <div>
          <div className="mk__filters" role="group" aria-label="Filter by kind">
            {kinds.map((k) => <button key={k} aria-pressed={filter === k} onClick={() => setFilter(k)}>{k === 'All' ? 'All' : k === 'Funded task' ? 'Funded tasks' : k === 'Competition' ? 'Competitions' : 'Client work'}</button>)}
          </div>
          <ul className="mk__opps">
            {list.map((o) => (
              <li key={o.id} aria-current={selected === o.id ? 'true' : undefined}>
                <button className="mk__opp" onClick={() => { setSelected(o.id); setDemo(false) }}>
                  <strong>{o.title}</strong><small>{o.kind}. {o.meta}</small>
                </button>
                <button className="mk__save" aria-pressed={saved.includes(o.id)} onClick={() => toggle(o.id)} aria-label={`${saved.includes(o.id) ? 'Unsave' : 'Save'} ${o.title}`}>{saved.includes(o.id) ? 'Saved' : 'Save'}</button>
              </li>
            ))}
          </ul>
        </div>
        <aside className="mk__detail" aria-live="polite">
          <small>{current.kind}</small>
          <strong>{current.title}</strong>
          <p>{current.brief}</p>
          <span className="mk__meta">{current.meta}</span>
          <button className="mk__act" onClick={() => setDemo(true)}>{demo ? 'Demo only. Nothing sent.' : 'Apply'}</button>
        </aside>
      </div>
    </div>
  )
}

export function RentPhone() {
  return (
    <div className="phone mk-rent" aria-hidden>
      <div className="phone__notch" />
      <strong>This month</strong>
      {initialUnits.slice(0, 4).map((u) => (
        <div key={u.id} className="phone__row"><span>Unit {u.id}</span><span className={`chip chip--${u.status}`}>{label[u.status]}</span></div>
      ))}
    </div>
  )
}

export function HmgSite() {
  const cards = [
    { t: 'Garden apartment', k: 'Apartments', c: 'linear-gradient(135deg,#d9c9b0,#b89f7d)' },
    { t: 'Family house', k: 'Houses', c: 'linear-gradient(135deg,#b9c8d9,#7f98b3)' },
    { t: 'Retail space', k: 'Commercial', c: 'linear-gradient(135deg,#c9b8a6,#8c6f55)' },
  ]
  return (
    <div className="hmg">
      <div className="hmg__site">
        <div className="mk__bar mk__bar--light"><i /><i /><i /><span>hmg-realty (illustration)</span></div>
        <div className="hmg__nav"><strong>HMG Realty</strong><span>Buy</span><span>Rent</span><span>Sell</span><span>Contact</span></div>
        <div className="hmg__hero">
          <div className="hmg__search"><small>Find your next address</small><div><span>Location</span><span>Type</span><span>Price</span><b>Search</b></div></div>
          <svg viewBox="0 0 400 120" aria-hidden className="hmg__sky"><circle cx="330" cy="38" r="20" fill="#f6e3a8" /><path d="M0 120V80l60-34 60 34v40zM130 120V60h70v60zM210 120V74l70-26 70 26v46z" fill="#2c3e57" opacity=".9" /><g fill="#f3c46b"><rect x="40" y="82" width="16" height="16" /><rect x="68" y="82" width="16" height="16" /><rect x="146" y="72" width="12" height="12" /><rect x="170" y="72" width="12" height="12" /><rect x="146" y="94" width="12" height="12" /><rect x="170" y="94" width="12" height="12" /></g></svg>
        </div>
        <div className="hmg__grid">
          {cards.map((c) => (
            <div key={c.t}><span style={{ background: c.c }} /><strong>{c.t}</strong><small>{c.k}</small></div>
          ))}
        </div>
      </div>
      <div className="phone phone--light" aria-hidden>
        <div className="phone__notch" />
        <span className="phone__img" style={{ background: cards[1].c }} />
        <strong>Family house</strong><small>Listing detail</small>
        <b className="phone__btn">Enquire</b>
      </div>
    </div>
  )
}
