import { useState } from 'react'
import { Link } from 'react-router-dom'
import NetworkField from '../components/NetworkField'
import CoreScene from '../components/CoreScene'
import Glass from '../components/Glass'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import { artById } from '../components/Art'
import { HmgSite } from '../components/Mockups'
import { trackEvent } from '../lib/analytics'
import { process, services, team } from '../data/content'

function Capabilities() {
  const [i, setI] = useState(0)
  const s = services[i]
  const Art = artById[s.id]
  return (
    <div className="caps">
      <div className="caps__list" role="tablist" aria-label="Areas of expertise">
        {services.map((x, n) => (
          <button key={x.id} role="tab" id={`cap-${x.id}`} aria-selected={i === n} aria-controls="cap-panel" onClick={() => setI(n)}>{x.name}</button>
        ))}
      </div>
      <Glass className="caps__panel" id="cap-panel" role="tabpanel" aria-labelledby={`cap-${s.id}`}>
        <Art />
        <h3>{s.line}</h3>
        <p>{s.body}</p>
        <ul className="tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
      </Glass>
    </div>
  )
}

function Showcase() {
  return (
    <div style={{ ['--acc' as string]: '#34d3a9' }}>
      <div className="psw">
        <div className="psw__text">
          <h3 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)' }}>Property and rental management</h3>
          <p>A platform designed to simplify property operations, tenant management, rent tracking and administration.</p>
          <ul><li>Property operations</li><li>Tenant management</li><li>Rent tracking</li><li>Administration</li></ul>
          <div className="row"><Button to="/smart-rentals">Explore Smart Rentals</Button></div>
        </div>
        <figure className="psw__preview">
          <img
            src="/smart-rentals-dashboard.png"
            alt="Smart Rentals product dashboard showing property management and rental operations"
          />
          <figcaption>Smart Rentals — property operations, tenant management and rent tracking in one workspace.</figcaption>
        </figure>
      </div>
    </div>
  )
}

function WifiShowcase() {
  return (
    <div className="wifi-home-feature" style={{ ['--acc' as string]: '#60a5fa' }}>
      <div className="wifi-home-feature__text">
        <span className="pill"><i />Live Inventral product</span>
        <h3>Inventral Wi-Fi</h3>
        <p>A multi-tenant Wi-Fi billing and network management platform for hotspot businesses, ISPs and network operators.</p>
        <ul><li>MikroTik network management</li><li>Packages, vouchers and M-Pesa access</li><li>Analytics across locations and businesses</li></ul>
        <div className="row"><Button to="/products/inventral-wifi">Explore Inventral Wi-Fi</Button><a className="btn btn--ghost" href="https://invwifi-bfytxgrn.manus.space/" target="_blank" rel="noreferrer" onClick={() => trackEvent('product_launch_click', { product: 'Inventral Wi-Fi', source: 'homepage_feature' })}>Start using Inventral Wi-Fi ↗</a></div>
      </div>
      <figure className="wifi-home-feature__preview">
        <img
          src="/inventral-wifi-dashboard.png"
          alt="Inventral Wi-Fi dashboard showing hotspot revenue, active connections, customers, vouchers and network status"
        />
        <figcaption>Inventral Wi-Fi dashboard — billing, network activity and business reporting in one view.</figcaption>
      </figure>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__net"><NetworkField /></div>
        <div className="wrap hero__grid">
          <div>
            <Reveal><span className="pill" style={{ marginBottom: 28 }}><i />Innovating Africa's Digital Future</span></Reveal>
            <h1 className="metal">We build software for businesses and products for Africa’s digital future.</h1>
            <p className="hero__intro">Inventral Tech helps organisations work better through practical software, websites and digital platforms. We also build and own products for property, connectivity and commerce.</p>
            <div className="row hero__cta">
              <Button to="/contact?intent=quote">Request a quote</Button>
              <Button to="/contact?intent=demo" variant="ghost">Book a demo</Button>
            </div>
            <div className="hero__pillars">
              <span><i />Solutions for clients</span>
              <span><i />Products we own</span>
              <span><i />Research into what is next</span>
            </div>
            <p className="hero__trust">For growing businesses, hotspot operators, property teams and organisations that need technology to work in the real world.</p>
          </div>
          <CoreScene />
        </div>
      </section>

      <section className="section wrap">
        <Reveal className="section-head">
          <h2 className="metal">Not an agency. A technology company with two sides.</h2>
          <p>We build for clients, and we build for ourselves. Each side sharpens the other.</p>
        </Reveal>
        <div className="sides">
          <Glass className="side">
            <div>
              <h3>Technology Solutions</h3>
              <p>We design and develop software, websites, digital platforms and intelligent technology for clients.</p>
            </div>
            <div className="side__art side__art--code" aria-hidden>
              <i className="hi" style={{ width: '72%' }} /><i style={{ width: '90%' }} /><i style={{ width: '54%' }} /><i className="hi" style={{ width: '38%' }} />
            </div>
            <div className="row"><Button to="/contact?intent=quote" variant="ghost">Discuss a custom system</Button></div>
          </Glass>
          <Glass className="side">
            <div>
              <h3>Technology Products</h3>
              <p>We conceptualise, develop and own digital products that address real-world problems.</p>
            </div>
            <div className="side__art side__art--tiles" aria-hidden><span /><span /><span /></div>
            <div className="row"><Button to="/products" variant="ghost">See products</Button></div>
          </Glass>
        </div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Reveal className="section-head section-head--split">
          <h2 className="metal">Seven areas of expertise, one way of working.</h2>
          <p>Most projects draw on more than one. Pick an area to see what it covers.</p>
        </Reveal>
        <Capabilities />
        <div className="row" style={{ marginTop: 36 }}><Link className="link" to="/solutions">All solutions in detail</Link></div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Reveal className="section-head section-head--split">
          <h2 className="metal">Products we build and own.</h2>
          <p>Smart Rentals and Inventral Wi-Fi are live independent applications. Our in-house portfolio also includes Inventral POS, which is still being developed.</p>
        </Reveal>
        <Showcase />
        <WifiShowcase />
        <div className="row" style={{ marginTop: 30 }}><Button to="/products" variant="ghost">View all products</Button></div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Glass className="teaser">
          <div className="teaser__text">
            <span className="pill"><i />Client project</span>
            <h2>HMG Realty</h2>
            <p>A real estate platform developed by Inventral Tech for its client, HMG Realty. This is client work, separate from the products we own.</p>
            <Button to="/projects" variant="ghost">View the project</Button>
          </div>
          <HmgSite />
        </Glass>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Reveal className="section-head section-head--split">
          <h2 className="metal">How an idea becomes something you can use.</h2>
          <p>A plain process, with working pieces you can review along the way.</p>
        </Reveal>
        <ol className="steps">
          {process.map((p) => (
            <li className="step" key={p.name}><h3>{p.name}</h3><p>{p.body}</p></li>
          ))}
        </ol>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Glass className="teaser" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <div className="teaser__text">
            <h2>The people behind it.</h2>
            <p>Inventral Tech is founded and led by Iarn Etyang, with a founding team shaping both the solutions and the products.</p>
            <Button to="/team" variant="ghost">Meet the team</Button>
          </div>
          <div className="faces" aria-hidden style={{ justifySelf: 'end', paddingLeft: 14 }}>
            {team.map((p, n) => (
              <div key={n} className="portrait portrait--sm">
                {p.photo ? <img src={p.photo} alt="" /> : <span>{p.placeholder ? '+' : p.name.split(' ').map((w) => w[0]).join('')}</span>}
              </div>
            ))}
          </div>
        </Glass>
      </section>
    </>
  )
}
